from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import uuid
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime, timezone

from emergentintegrations.llm.chat import LlmChat, UserMessage

import career_data
import boards_data

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY', '')

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# --------------------------------------------------------------------------
# Career chart endpoints (all data served from career_data.py)
# --------------------------------------------------------------------------
@api_router.get("/")
async def root():
    return {"message": "Vazhikatti API", "courses": career_data.total_course_count()}


@api_router.get("/meta")
async def get_meta():
    """Groups, eligibility key, disclaimer and totals for onboarding / info screens."""
    return {
        "groups": career_data.GROUPS,
        "eligibility_key": career_data.ELIGIBILITY_KEY,
        "disclaimer_en": career_data.DISCLAIMER_EN,
        "disclaimer_ta": career_data.DISCLAIMER_TA,
        "route_glossary": career_data.ROUTE_GLOSSARY,
        "total_courses": career_data.total_course_count(),
        "total_categories": len(career_data.CATEGORIES),
    }


@api_router.get("/categories")
async def get_categories(group: Optional[str] = None):
    """All 22 categories, optionally filtered by +2 group (PCM/PCB/CS/COM/ARTS)."""
    return {"categories": career_data.build_categories(group)}


@api_router.get("/categories/{code}")
async def get_category(code: str, group: Optional[str] = None):
    cats = {c["code"]: c for c in career_data.build_categories(group)}
    cat = cats.get(code.upper())
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found")
    return cat


@api_router.get("/boards")
async def get_boards():
    """The two +2 boards (Tamil Nadu State Board, CBSE) plus the board comparison."""
    return {"boards": boards_data.board_summaries(), "comparison": boards_data.COMPARISON}


@api_router.get("/boards/{code}")
async def get_board(code: str):
    board = boards_data.get_board(code)
    if not board:
        raise HTTPException(status_code=404, detail="Board not found")
    return board


@api_router.get("/search")
async def search_courses(q: str = ""):
    """Instant name search across all 345 courses (also matches category names)."""
    qn = q.strip().lower()
    if len(qn) < 2:
        return {"results": []}
    results = []
    for cat in career_data.CATEGORIES:
        for idx, c in enumerate(cat["courses"]):
            if qn in c["name"].lower() or qn in cat["title_en"].lower():
                results.append({
                    "id": f"{cat['code']}-{idx}",
                    "name": c["name"],
                    "bg": c["bg"],
                    "route": c["route"],
                    "groups": career_data.course_groups(c["bg"]),
                    "cat_code": cat["code"],
                    "cat_title_en": cat["title_en"],
                    "cat_title_ta": cat["title_ta"],
                    "cat_icon": cat["icon"],
                })
                if len(results) >= 60:
                    return {"results": results}
    return {"results": results}


@api_router.get("/courses/{course_id}")
async def get_course(course_id: str):
    """One course with its eligible +2 groups and category context."""
    for cat in career_data.CATEGORIES:
        for idx, c in enumerate(cat["courses"]):
            if f"{cat['code']}-{idx}" == course_id:
                return {
                    "id": course_id,
                    "name": c["name"],
                    "bg": c["bg"],
                    "route": c["route"],
                    "groups": career_data.course_groups(c["bg"]),
                    "cat_code": cat["code"],
                    "cat_title_en": cat["title_en"],
                    "cat_title_ta": cat["title_ta"],
                    "cat_icon": cat["icon"],
                }
    raise HTTPException(status_code=404, detail="Course not found")


# --------------------------------------------------------------------------
# AI Career Counselor (Emergent LLM key, multi-turn, persisted in Mongo)
# --------------------------------------------------------------------------
def _catalog_summary() -> str:
    lines = []
    for c in career_data.CATEGORIES:
        names = ", ".join(x["name"] for x in c["courses"][:6])
        lines.append(f"{c['code']}. {c['title_en']} ({c['course_count'] if 'course_count' in c else len(c['courses'])} courses): {names} ...")
    return "\n".join(lines)


COUNSELOR_SYSTEM = (
    "You are 'Vazhi', a warm and encouraging career counselor for students who have just "
    "finished +2 (Class 12) in Tamil Nadu, India, planning for the 2026-27 academic year. "
    "You base your guidance ONLY on the Tamil Nadu +2 Career Decision Chart summarised below. "
    "Reply in a friendly, simple, motivating tone. When the student writes in Tamil, reply in Tamil; "
    "otherwise reply in English but you may add short Tamil phrases for warmth. "
    "Keep answers concise (under 180 words), use short bullet points, suggest concrete degree names "
    "and their admission routes (TNEA, NEET, TNGASA, CLAT, NATA, ICAI etc.), and always remind students "
    "to verify the official prospectus. Never invent courses that are not in the chart.\n\n"
    "CHART SUMMARY:\n" + _catalog_summary() + "\n\n"
    "+2 BOARDS: Tamil Nadu State Board (HSC, TNDGE) uses fixed group codes - Science Maths-based 101-106 "
    "(Physics, Chemistry, Maths + Biology/CS/Statistics/Biochemistry/Home Science/Communicative English), "
    "Science Biology-based 201-209 (Physics, Chemistry, Biology or Botany & Zoology + CS/Microbiology/Nursing/"
    "Nutrition/Home Science/Agriculture), Commerce & Humanities 301-308 & 401-406, Vocational 421-462 & 701-799. "
    "CBSE is flexible: PCM, PCB, PCMB, Commerce (Accountancy, Business Studies, Economics), Humanities, "
    "plus skill electives (AI, Web Application, Marketing, Taxation, Tourism). State Board aligns with TNEA; "
    "CBSE is structured for JEE, NEET, CUET.\n\n"
    "Eligibility key: PCM=Physics+Chemistry+Maths, PCB=Physics+Chemistry+Biology, CS=Computer Science, "
    "COM=Commerce, ALL=open to multiple streams."
)


class ChatRequest(BaseModel):
    session_id: Optional[str] = None
    message: str


class ChatMessage(BaseModel):
    role: str
    content: str
    ts: str


@api_router.post("/counselor/chat")
async def counselor_chat(req: ChatRequest):
    if not req.message.strip():
        raise HTTPException(status_code=400, detail="Empty message")
    session_id = req.session_id or str(uuid.uuid4())

    # Load prior history for this session and replay it so the model has context.
    doc = await db.counselor_sessions.find_one({"session_id": session_id})
    history = doc["messages"] if doc else []

    now = datetime.now(timezone.utc).isoformat()
    user_msg = {"role": "user", "content": req.message, "ts": now}

    try:
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=session_id,
            system_message=COUNSELOR_SYSTEM,
        ).with_model("openai", "gpt-5.4")

        reply = await chat.send_message(UserMessage(text=_build_contextual_prompt(history, req.message)))
    except Exception as e:
        logger.exception("Counselor chat failed")
        raise HTTPException(status_code=500, detail="Counselor is unavailable right now. Please try again.")

    assistant_msg = {"role": "assistant", "content": reply, "ts": datetime.now(timezone.utc).isoformat()}
    new_messages = history + [user_msg, assistant_msg]
    await db.counselor_sessions.update_one(
        {"session_id": session_id},
        {"$set": {"session_id": session_id, "messages": new_messages, "updated_at": now}},
        upsert=True,
    )
    return {"session_id": session_id, "reply": reply}


def _build_contextual_prompt(history, message: str) -> str:
    """Fold recent history into the prompt so single-instance chat stays coherent."""
    if not history:
        return message
    recent = history[-8:]
    convo = "\n".join(f"{'Student' if m['role']=='user' else 'Vazhi'}: {m['content']}" for m in recent)
    return f"Conversation so far:\n{convo}\n\nStudent: {message}\nVazhi:"


@api_router.get("/counselor/history/{session_id}")
async def counselor_history(session_id: str):
    doc = await db.counselor_sessions.find_one({"session_id": session_id})
    if not doc:
        return {"session_id": session_id, "messages": []}
    return {"session_id": session_id, "messages": doc.get("messages", [])}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

"""Backend API tests for Vazhikatti +2 career decision app."""
import os
import pytest
import requests

BASE = os.environ.get("EXPO_PUBLIC_BACKEND_URL") or "https://stream-selector-19.preview.emergentagent.com"
BASE = BASE.rstrip("/")
API = f"{BASE}/api"


# --- meta ---
class TestMeta:
    def test_meta_ok(self):
        r = requests.get(f"{API}/meta", timeout=30)
        assert r.status_code == 200
        d = r.json()
        assert d["total_courses"] == 345
        assert d["total_categories"] == 22
        codes = [g["code"] for g in d["groups"]]
        assert codes == ["PCM", "PCB", "CS", "COM", "ARTS"]
        assert len(d["eligibility_key"]) >= 5
        assert d["disclaimer_en"] and d["disclaimer_ta"]


# --- categories ---
class TestCategories:
    def test_all_categories(self):
        r = requests.get(f"{API}/categories", timeout=30)
        assert r.status_code == 200
        cats = r.json()["categories"]
        assert len(cats) == 22
        total = sum(c["course_count"] for c in cats)
        assert total == 345
        # all letters A..V
        assert [c["code"] for c in cats] == list("ABCDEFGHIJKLMNOPQRSTUV")
        # spot check bilingual titles
        a = cats[0]
        assert a["title_en"] and a["title_ta"]
        assert a["courses"][0]["id"].startswith("A-")
        # ensure no _id leak
        assert "_id" not in cats[0]

    @pytest.mark.parametrize("group", ["PCM", "PCB", "CS", "COM", "ARTS"])
    def test_group_filter(self, group):
        r = requests.get(f"{API}/categories", params={"group": group}, timeout=30)
        assert r.status_code == 200
        cats = r.json()["categories"]
        assert len(cats) >= 1
        # every returned category has at least one course
        for c in cats:
            assert c["course_count"] >= 1
            assert len(c["courses"]) == c["course_count"]

    def test_pcb_does_not_include_pure_pcm_courses(self):
        r = requests.get(f"{API}/categories", params={"group": "PCB"}, timeout=30)
        assert r.status_code == 200
        cats = {c["code"]: c for c in r.json()["categories"]}
        # Category A should exist and contain PCB/PCM biotech but not e.g. VLSI Design (PCM only)
        if "A" in cats:
            names = [c["name"] for c in cats["A"]["courses"]]
            assert "B.Tech VLSI Design" not in names
            assert any("Biotechnology" in n for n in names)

    def test_arts_excludes_pcm_only(self):
        r = requests.get(f"{API}/categories", params={"group": "ARTS"}, timeout=30)
        assert r.status_code == 200
        cats = r.json()["categories"]
        # MBBS (PCB) shouldn't appear anywhere
        for c in cats:
            for co in c["courses"]:
                assert co["name"] != "MBBS"

    def test_pcb_total_less_than_full(self):
        full = requests.get(f"{API}/categories", timeout=30).json()["categories"]
        pcb = requests.get(f"{API}/categories?group=PCB", timeout=30).json()["categories"]
        full_total = sum(c["course_count"] for c in full)
        pcb_total = sum(c["course_count"] for c in pcb)
        assert pcb_total < full_total


class TestCategoryDetail:
    def test_get_category_A(self):
        r = requests.get(f"{API}/categories/A", timeout=30)
        assert r.status_code == 200
        d = r.json()
        assert d["code"] == "A"
        assert d["course_count"] == 42
        assert len(d["courses"]) == 42

    def test_get_category_lowercase(self):
        r = requests.get(f"{API}/categories/v", timeout=30)
        assert r.status_code == 200
        assert r.json()["code"] == "V"

    def test_invalid_code_404(self):
        r = requests.get(f"{API}/categories/ZZ", timeout=30)
        assert r.status_code == 404

    def test_category_with_group(self):
        r = requests.get(f"{API}/categories/D?group=PCB", timeout=30)
        assert r.status_code == 200
        names = [c["name"] for c in r.json()["courses"]]
        assert "MBBS" in names


# --- counselor ---
class TestCounselor:
    def test_empty_message_400(self):
        r = requests.post(f"{API}/counselor/chat", json={"message": "   "}, timeout=30)
        assert r.status_code == 400

    def test_chat_and_context(self):
        r = requests.post(
            f"{API}/counselor/chat",
            json={"message": "I finished +2 with PCM. Suggest one field in one short sentence."},
            timeout=90,
        )
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["reply"] and d["session_id"]
        sid = d["session_id"]

        # follow up (context)
        r2 = requests.post(
            f"{API}/counselor/chat",
            json={"session_id": sid, "message": "Any admission route for that?"},
            timeout=90,
        )
        assert r2.status_code == 200
        assert r2.json()["session_id"] == sid
        assert r2.json()["reply"]

        # history
        h = requests.get(f"{API}/counselor/history/{sid}", timeout=30)
        assert h.status_code == 200
        msgs = h.json()["messages"]
        assert len(msgs) >= 4
        assert msgs[0]["role"] == "user"

    def test_history_unknown_session(self):
        r = requests.get(f"{API}/counselor/history/does-not-exist", timeout=30)
        assert r.status_code == 200
        assert r.json()["messages"] == []

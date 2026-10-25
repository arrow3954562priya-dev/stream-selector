"""Boards (TN State Board / CBSE) + multi-group category filter + light regression."""
import os
from pathlib import Path

import pytest
import requests


def _base_url():
    url = os.environ.get("EXPO_PUBLIC_BACKEND_URL") or os.environ.get("EXPO_BACKEND_URL")
    if not url:
        env = Path("/app/frontend/.env").read_text()
        for line in env.splitlines():
            if line.startswith("EXPO_PUBLIC_BACKEND_URL="):
                url = line.split("=", 1)[1].strip().strip('"')
    return url.rstrip("/")


BASE_URL = _base_url()


@pytest.fixture(scope="module")
def s():
    return requests.Session()


def _course_ids(cats):
    return {c["id"] for cat in cats for c in cat["courses"]}


# --- Boards list ---
class TestBoardsList:
    def test_boards_list(self, s):
        r = s.get(f"{BASE_URL}/api/boards")
        assert r.status_code == 200
        d = r.json()
        codes = [b["code"] for b in d["boards"]]
        assert codes == ["TN", "CBSE"]
        counts = {b["code"]: b["stream_count"] for b in d["boards"]}
        assert counts == {"TN": 4, "CBSE": 5}
        for b in d["boards"]:
            for k in ("icon", "name_en", "name_ta", "short_en", "short_ta"):
                assert b[k]

    def test_comparison(self, s):
        d = s.get(f"{BASE_URL}/api/boards").json()
        assert len(d["comparison"]) == 3
        for row in d["comparison"]:
            for k in ("feature_en", "feature_ta", "TN_en", "TN_ta", "CBSE_en", "CBSE_ta"):
                assert isinstance(row[k], str) and row[k]


# --- Board detail ---
class TestBoardDetail:
    @pytest.mark.parametrize("code,expected", [
        ("TN", ["TN-SCI-MATHS", "TN-SCI-BIO", "TN-COM-HUM", "TN-VOC"]),
        ("CBSE", ["CBSE-PCM", "CBSE-PCB", "CBSE-PCMB", "CBSE-COM", "CBSE-HUM"]),
    ])
    def test_board_streams(self, s, code, expected):
        r = s.get(f"{BASE_URL}/api/boards/{code}")
        assert r.status_code == 200
        b = r.json()
        assert b["code"] == code
        assert [st["code"] for st in b["streams"]] == expected
        for st in b["streams"]:
            assert st["core_en"] and len(st["core_en"]) == len(st["core_ta"])
            assert st["groups"]
            for o in st["options"]:
                assert o["label_en"] and o["label_ta"] and o["groups"]
                assert set(o["groups"]) <= {"PCM", "PCB", "CS", "COM", "ARTS"}

    def test_board_lowercase(self, s):
        assert s.get(f"{BASE_URL}/api/boards/cbse").status_code == 200

    def test_cbse_note(self, s):
        b = s.get(f"{BASE_URL}/api/boards/CBSE").json()
        assert "Artificial Intelligence" in b["note_en"]
        assert b["note_ta"]

    def test_board_404(self, s):
        r = s.get(f"{BASE_URL}/api/boards/XYZ")
        assert r.status_code == 404
        assert r.json()["detail"] == "Board not found"


# --- Multi-group categories filter ---
class TestMultiGroup:
    def test_union_pcm_cs(self, s):
        pcm = _course_ids(s.get(f"{BASE_URL}/api/categories", params={"group": "PCM"}).json()["categories"])
        cs = _course_ids(s.get(f"{BASE_URL}/api/categories", params={"group": "CS"}).json()["categories"])
        both = _course_ids(s.get(f"{BASE_URL}/api/categories", params={"group": "PCM,CS"}).json()["categories"])
        assert both == pcm | cs
        assert len(both) >= len(pcm)

    def test_union_strictly_larger(self, s):
        com = _course_ids(s.get(f"{BASE_URL}/api/categories", params={"group": "COM"}).json()["categories"])
        both = _course_ids(s.get(f"{BASE_URL}/api/categories", params={"group": "COM,CS"}).json()["categories"])
        assert len(both) > len(com)

    def test_single_group_and_all(self, s):
        all_c = s.get(f"{BASE_URL}/api/categories").json()["categories"]
        assert len(all_c) == 22
        pcb = s.get(f"{BASE_URL}/api/categories", params={"group": "PCB"}).json()["categories"]
        assert 0 < sum(c["course_count"] for c in pcb) < sum(c["course_count"] for c in all_c)

    def test_category_detail_multi_group(self, s):
        r = s.get(f"{BASE_URL}/api/categories/A", params={"group": "PCM,CS"})
        assert r.status_code == 200
        assert r.json()["course_count"] > 0


# --- Regression ---
class TestRegression:
    def test_meta(self, s):
        d = s.get(f"{BASE_URL}/api/meta").json()
        assert d["total_categories"] == 22 and d["total_courses"] > 300

    def test_search(self, s):
        d = s.get(f"{BASE_URL}/api/search", params={"q": "nursing"}).json()
        assert len(d["results"]) > 0

    def test_course(self, s):
        d = s.get(f"{BASE_URL}/api/courses/A-0").json()
        assert d["id"] == "A-0" and d["cat_code"] == "A"

"""Tests for NEW features: global search endpoint and 'how to reach this course' data.

Covers:
- GET /api/search (name + category-title matching, min-length rule)
- GET /api/courses/{id} (groups array, 404)
- GET /api/meta route_glossary (bilingual keys)
- GET /api/categories courses include groups array
"""
import os
import pytest
import requests

BASE_URL = os.environ["EXPO_PUBLIC_BACKEND_URL"].rstrip("/")


@pytest.fixture
def api_client():
    session = requests.Session()
    session.headers.update({"Content-Type": "application/json"})
    return session


class TestSearchEndpoint:
    """GET /api/search — instant course search across name + category titles."""

    def test_search_law_returns_law_courses(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/search", params={"q": "law"})
        assert r.status_code == 200
        results = r.json()["results"]
        assert len(results) > 0, "expected law courses"
        names = [x["name"] for x in results]
        assert any("LL.B." in n or "Law" in n for n in names), names
        # required fields present on every result
        for x in results:
            for field in ("id", "name", "bg", "route", "groups", "cat_code", "cat_title_en"):
                assert field in x, f"missing field {field} in {x}"

    def test_search_short_query_returns_empty(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/search", params={"q": "a"})
        assert r.status_code == 200
        assert r.json()["results"] == []

    def test_search_empty_query_returns_empty(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/search", params={"q": ""})
        assert r.status_code == 200
        assert r.json()["results"] == []

    def test_search_matches_category_titles(self, api_client):
        # q=design matches the "Architecture, Planning & Design" category title,
        # so B.Des courses should be returned.
        r = api_client.get(f"{BASE_URL}/api/search", params={"q": "design"})
        assert r.status_code == 200
        names = [x["name"] for x in r.json()["results"]]
        assert any(n.startswith("B.Des") for n in names), names

    def test_search_result_groups_field_is_list(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/search", params={"q": "mbbs"})
        assert r.status_code == 200
        results = r.json()["results"]
        assert len(results) == 1
        assert results[0]["id"] == "D-0"
        assert results[0]["groups"] == ["PCB"]


class TestCourseDetailEndpoint:
    """GET /api/courses/{id} — single course with eligible +2 groups."""

    def test_mbbs_course_D_0(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/courses/D-0")
        assert r.status_code == 200
        d = r.json()
        assert d["name"] == "MBBS"
        assert d["bg"] == "PCB"
        assert d["route"] == "NEET"
        assert d["groups"] == ["PCB"]
        assert d["cat_code"] == "D"
        assert d["cat_title_en"] == "Medicine"

    def test_unknown_course_returns_404(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/courses/Z-99")
        assert r.status_code == 404

    def test_bad_index_returns_404(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/courses/D-999")
        assert r.status_code == 404


class TestMetaRouteGlossary:
    """GET /api/meta — bilingual route_glossary for admission path explanations."""

    def test_meta_includes_route_glossary(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/meta")
        assert r.status_code == 200
        gloss = r.json().get("route_glossary")
        assert isinstance(gloss, dict) and gloss, "route_glossary missing/empty"
        for key in ("TNEA", "NEET", "UNI", "CLAT"):
            assert key in gloss, f"{key} missing from route_glossary"
            entry = gloss[key]
            assert entry["en"].strip() and entry["ta"].strip(), f"{key} not bilingual"


class TestCategoriesGroupsField:
    """GET /api/categories — courses now include a groups array."""

    def test_courses_have_groups_array(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/categories")
        assert r.status_code == 200
        cats = r.json()["categories"]
        assert len(cats) == 22
        total = 0
        for cat in cats:
            for c in cat["courses"]:
                total += 1
                assert isinstance(c["groups"], list) and c["groups"], \
                    f"course {c['id']} missing groups"
        assert total == 345

    def test_groups_correct_for_sample_courses(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/categories")
        cats = r.json()["categories"]
        by_code = {c["code"]: c for c in cats}
        # MBBS (D-0) reachable only by PCB
        assert by_code["D"]["courses"][0]["groups"] == ["PCB"]
        # BBA (J-0, bg ALL) open to every group
        assert by_code["J"]["courses"][0]["groups"] == ["PCM", "PCB", "CS", "COM", "ARTS"]

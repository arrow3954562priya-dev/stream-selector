import { useMutation, useQuery } from "@tanstack/react-query";

const BASE = process.env.EXPO_PUBLIC_BACKEND_URL;

async function getJSON(path: string) {
  const res = await fetch(`${BASE}/api${path}`);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

async function postJSON(path: string, body: any) {
  const res = await fetch(`${BASE}/api${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export type Course = { id: string; name: string; bg: string; route: string; groups?: string[] };
export type SearchResult = {
  id: string;
  name: string;
  bg: string;
  route: string;
  groups: string[];
  cat_code: string;
  cat_title_en: string;
  cat_title_ta: string;
  cat_icon: string;
};
export type Category = {
  code: string;
  icon: string;
  title_en: string;
  title_ta: string;
  desc_en: string;
  desc_ta: string;
  course_count: number;
  courses: Course[];
};
export type Group = {
  code: string;
  name_en: string;
  name_ta: string;
  desc_en: string;
  desc_ta: string;
  icon: string;
  map_en: string;
  map_ta: string;
};
export type Meta = {
  groups: Group[];
  eligibility_key: { key: string; en: string; ta: string }[];
  disclaimer_en: string;
  disclaimer_ta: string;
  route_glossary: Record<string, { en: string; ta: string }>;
  total_courses: number;
  total_categories: number;
};

type Bi = { label_en: string; label_ta: string };
export type StreamOption = Bi & { groups: string[] };
export type Stream = {
  code: string;
  section_en: string;
  section_ta: string;
  name_en: string;
  name_ta: string;
  group_codes: string;
  icon: string;
  core_en: string[];
  core_ta: string[];
  options_title_en: string;
  options_title_ta: string;
  options: StreamOption[];
  groups: string[];
};
export type BoardSummary = {
  code: string;
  icon: string;
  name_en: string;
  name_ta: string;
  short_en: string;
  short_ta: string;
  stream_count: number;
};
export type Board = BoardSummary & {
  authority_en: string;
  authority_ta: string;
  website: string;
  structure_en: string;
  structure_ta: string;
  note_en: string;
  note_ta: string;
  streams: Stream[];
};
export type ComparisonRow = Record<string, string>;

export function useBoards() {
  return useQuery<{ boards: BoardSummary[]; comparison: ComparisonRow[] }>({
    queryKey: ["boards"],
    queryFn: () => getJSON("/boards"),
  });
}

export function useBoard(code: string) {
  return useQuery<Board>({
    queryKey: ["board", code],
    queryFn: () => getJSON(`/boards/${code}`),
    enabled: !!code,
  });
}

export function useMeta() {
  return useQuery<Meta>({ queryKey: ["meta"], queryFn: () => getJSON("/meta") });
}

export function useCategories(group?: string) {
  return useQuery<{ categories: Category[] }>({
    queryKey: ["categories", group ?? "all"],
    queryFn: () => getJSON(group ? `/categories?group=${encodeURIComponent(group)}` : "/categories"),
  });
}

export function useCategory(code: string, group?: string) {
  return useQuery<Category>({
    queryKey: ["category", code, group ?? "all"],
    queryFn: () =>
      getJSON(group ? `/categories/${code}?group=${encodeURIComponent(group)}` : `/categories/${code}`),
    enabled: !!code,
  });
}

export function useCounselor() {
  return useMutation<{ session_id: string; reply: string }, Error, { session_id?: string; message: string }>({
    mutationFn: (body) => postJSON("/counselor/chat", body),
  });
}

export function useSearch(query: string) {
  return useQuery<{ results: SearchResult[] }>({
    queryKey: ["search", query],
    queryFn: () => getJSON(`/search?q=${encodeURIComponent(query)}`),
    enabled: query.trim().length >= 2,
  });
}

export function useCourse(id: string) {
  return useQuery<SearchResult>({
    queryKey: ["course", id],
    queryFn: () => getJSON(`/courses/${id}`),
    enabled: !!id,
  });
}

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

export type Course = { id: string; name: string; bg: string; route: string };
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
  total_courses: number;
  total_categories: number;
};

export function useMeta() {
  return useQuery<Meta>({ queryKey: ["meta"], queryFn: () => getJSON("/meta") });
}

export function useCategories(group?: string) {
  return useQuery<{ categories: Category[] }>({
    queryKey: ["categories", group ?? "all"],
    queryFn: () => getJSON(group ? `/categories?group=${group}` : "/categories"),
  });
}

export function useCategory(code: string, group?: string) {
  return useQuery<Category>({
    queryKey: ["category", code, group ?? "all"],
    queryFn: () => getJSON(group ? `/categories/${code}?group=${group}` : `/categories/${code}`),
    enabled: !!code,
  });
}

export function useCounselor() {
  return useMutation<{ session_id: string; reply: string }, Error, { session_id?: string; message: string }>({
    mutationFn: (body) => postJSON("/counselor/chat", body),
  });
}

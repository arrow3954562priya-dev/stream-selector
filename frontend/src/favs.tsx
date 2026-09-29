import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

import { storage } from "@/src/utils/storage";

export type SavedCourse = {
  id: string;
  name: string;
  bg: string;
  route: string;
  cat: string;
};

const KEY = "saved.courses";

type FavsValue = {
  saved: SavedCourse[];
  isSaved: (id: string) => boolean;
  toggle: (c: SavedCourse) => void;
  ready: boolean;
};

const FavsContext = createContext<FavsValue | null>(null);

export function FavsProvider({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = useState<SavedCourse[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      // Stored as a JSON string (storage auto-serialises only primitives).
      const raw = await storage.getItem<string>(KEY, "");
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setSaved(parsed);
        } catch {}
      }
      setReady(true);
    })();
  }, []);

  const value = useMemo<FavsValue>(
    () => ({
      saved,
      ready,
      isSaved: (id) => saved.some((s) => s.id === id),
      toggle: (c) => {
        setSaved((prev) => {
          const next = prev.some((s) => s.id === c.id)
            ? prev.filter((s) => s.id !== c.id)
            : [...prev, c];
          storage.setItem(KEY, JSON.stringify(next));
          return next;
        });
      },
    }),
    [saved, ready],
  );

  return <FavsContext.Provider value={value}>{children}</FavsContext.Provider>;
}

export function useFavs(): FavsValue {
  const ctx = useContext(FavsContext);
  if (!ctx) throw new Error("useFavs must be used within FavsProvider");
  return ctx;
}

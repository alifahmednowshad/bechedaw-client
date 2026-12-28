"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export function useApiData<T>(path: string) {
  const [reloadCount, setReloadCount] = useState(0);
  const key = `${path}#${reloadCount}`;
  const [result, setResult] = useState<{
    key: string;
    data: T | null;
    error: boolean;
  } | null>(null);

  useEffect(() => {
    let active = true;
    api
      .get<T>(path)
      .then((d) => active && setResult({ key, data: d, error: false }))
      .catch(() => active && setResult({ key, data: null, error: true }));
    return () => {
      active = false;
    };
  }, [path, key]);

  const current = result?.key === key ? result : null;
  return {
    data: current?.data ?? null,
    loading: current === null,
    error: current?.error ?? false,
    reload: () => setReloadCount((n) => n + 1),
  };
}

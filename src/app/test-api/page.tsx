"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export default function TestApi() {
  const [out, setOut] = useState("");

  const call = async (path: string, withToken = true) => {
    const headers: Record<string, string> = {};
    if (withToken) {
      const { data } = await authClient.token();
      if (data?.token) headers.Authorization = `Bearer ${data.token}`;
    }
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
      headers,
    });
    setOut(
      `${path} -> ${res.status}\n` + JSON.stringify(await res.json(), null, 2),
    );
  };

  return (
    <main className="space-y-3 p-10">
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => call("/api/me")}>/me</Button>
        <Button onClick={() => call("/api/me", false)}>/me (no token)</Button>
        <Button onClick={() => call("/api/admin/ping")}>/admin/ping</Button>
        <Button onClick={() => call("/api/seller/ping")}>/seller/ping</Button>
      </div>
      <pre className="rounded bg-muted p-4 text-sm">{out}</pre>
    </main>
  );
}

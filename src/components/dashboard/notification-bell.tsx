"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Notification = {
  _id: string;
  title: string;
  message: string;
  link?: string;
  isRead: boolean;
};

type Result = { data: Notification[]; unread: number };

export function NotificationBell() {
  const [items, setItems] = useState<Notification[]>([]);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchNotifications = async () => {
      try {
        const r = await api.get<Result>("/api/notifications");
        if (!active) return;
        setItems(r.data);
        setUnread(r.unread);
      } catch {
        /* ignore */
      }
    };

    fetchNotifications();
    const timer = setInterval(fetchNotifications, 60000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const refresh = async () => {
    try {
      const r = await api.get<Result>("/api/notifications");
      setItems(r.data);
      setUnread(r.unread);
    } catch {
      /* ignore */
    }
  };

  const markAll = async () => {
    await api.patch("/api/notifications/read-all");
    refresh();
  };

  return (
    <DropdownMenu onOpenChange={(open) => open && refresh()}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative"
          aria-label="Notifications"
        >
          <Bell className="size-4" />
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-cta text-[11px] font-bold text-cta-foreground">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-96 w-80 overflow-auto">
        <div className="flex items-center justify-between pr-2">
          <DropdownMenuLabel>Notifications</DropdownMenuLabel>
          {unread > 0 && (
            <button
              onClick={markAll}
              className="text-xs font-medium text-primary hover:underline"
            >
              Mark all read
            </button>
          )}
        </div>
        <DropdownMenuSeparator />
        {items.length === 0 ? (
          <p className="p-4 text-center text-sm text-muted-foreground">
            No notifications yet
          </p>
        ) : (
          items.map((n) => {
            const body = (
              <div className={`px-3 py-2 text-sm ${n.isRead ? "" : "bg-soft"}`}>
                <p className="font-medium">{n.title}</p>
                <p className="text-muted-foreground">{n.message}</p>
              </div>
            );
            return n.link ? (
              <Link key={n._id} href={n.link} className="block hover:bg-muted">
                {body}
              </Link>
            ) : (
              <div key={n._id}>{body}</div>
            );
          })
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

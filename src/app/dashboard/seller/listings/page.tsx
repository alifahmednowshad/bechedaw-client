"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PackageOpen, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Row = {
  _id: string;
  title: string;
  price: number;
  status: string;
  views: number;
  createdAt: string;
};

const statusStyle: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900",
  approved: "bg-green-100 text-green-900",
  active: "bg-green-100 text-green-900",
  rejected: "bg-red-100 text-red-900",
  sold: "bg-slate-200 text-slate-900",
};

export default function MyListingsPage() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState(false);
  const [toDelete, setToDelete] = useState<Row | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .get<{ data: Row[] }>("/api/seller/listings")
      .then((r) => active && setRows(r.data))
      .catch(() => {
        if (active) {
          setError(true);
          setRows([]);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const confirmDelete = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await api.del(`/api/seller/listings/${toDelete._id}`);
      setRows((prev) => prev?.filter((r) => r._id !== toDelete._id) ?? null);
      toast.success("Listing deleted");
      setToDelete(null);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not delete listing");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">My Listings</h1>
        <Button asChild>
          <Link href="/dashboard/seller/listings/create">
            <Plus className="size-4" />
            Create listing
          </Link>
        </Button>
      </div>

      {rows === null ? (
        <div className="h-64 animate-pulse rounded-xl bg-muted" />
      ) : rows.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed bg-card py-16 text-center">
          <PackageOpen className="size-10 text-muted-foreground" />
          <p className="font-medium">
            {error
              ? "Could not load your listings."
              : "You have not created any listings yet."}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Views</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r._id}>
                  <TableCell className="max-w-56 truncate font-medium">
                    {r.title}
                  </TableCell>
                  <TableCell>৳ {r.price.toLocaleString("en-US")}</TableCell>
                  <TableCell>
                    <Badge
                      className={`capitalize ${statusStyle[r.status] ?? ""}`}
                      variant="secondary"
                    >
                      {r.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{r.views}</TableCell>
                  <TableCell>
                    {new Date(r.createdAt).toLocaleDateString("en-GB")}
                  </TableCell>
                  <TableCell className="space-x-2 text-right">
                    {r.status !== "sold" && (
                      <>
                        <Button
                          size="icon"
                          variant="outline"
                          asChild
                          aria-label="Edit"
                        >
                          <Link
                            href={`/dashboard/seller/listings/${r._id}/edit`}
                          >
                            <Pencil className="size-4" />
                          </Link>
                        </Button>
                        <Button
                          size="icon"
                          variant="outline"
                          aria-label="Delete"
                          onClick={() => setToDelete(r)}
                        >
                          <Trash2 className="size-4 text-destructive" />
                        </Button>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this listing?</DialogTitle>
            <DialogDescription>
              &quot;{toDelete?.title}&quot; will be removed permanently. This
              cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setToDelete(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

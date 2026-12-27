"use client";

import { ShoppingBag } from "lucide-react";
import { useApiData } from "@/hooks/use-api-data";
import { StatusBadge } from "@/components/status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Order = {
  _id: string;
  listingTitle: string;
  amount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
};

export function OrdersTable({
  title,
  emptyText,
}: {
  title: string;
  emptyText: string;
}) {
  const { data, loading, error } = useApiData<{ data: Order[] }>(
    "/api/orders/mine",
  );
  const rows = data?.data ?? [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{title}</h1>

      {loading ? (
        <div className="h-64 animate-pulse rounded-xl bg-muted" />
      ) : rows.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed bg-card py-16 text-center">
          <ShoppingBag className="size-10 text-muted-foreground" />
          <p className="font-medium">
            {error ? "Could not load your orders." : emptyText}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Listing</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((o) => (
                <TableRow key={o._id}>
                  <TableCell className="font-mono text-xs">
                    #{o._id.slice(-6).toUpperCase()}
                  </TableCell>
                  <TableCell className="max-w-56 truncate font-medium">
                    {o.listingTitle}
                  </TableCell>
                  <TableCell>৳ {o.amount.toLocaleString("en-US")}</TableCell>
                  <TableCell>
                    <StatusBadge status={o.paymentStatus} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={o.status} />
                  </TableCell>
                  <TableCell>
                    {new Date(o.createdAt).toLocaleDateString("en-GB")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

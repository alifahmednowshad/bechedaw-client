import { Badge } from "@/components/ui/badge";

const styles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900",
  unpaid: "bg-amber-100 text-amber-900",
  approved: "bg-green-100 text-green-900",
  active: "bg-green-100 text-green-900",
  confirmed: "bg-blue-100 text-blue-900",
  shipped: "bg-indigo-100 text-indigo-900",
  delivered: "bg-green-100 text-green-900",
  paid: "bg-green-100 text-green-900",
  rejected: "bg-red-100 text-red-900",
  failed: "bg-red-100 text-red-900",
  cancelled: "bg-red-100 text-red-900",
  refunded: "bg-slate-200 text-slate-900",
  sold: "bg-slate-200 text-slate-900",
};

export function StatusBadge({ status }: { status?: string }) {
  const s = status ?? "unknown";
  return (
    <Badge variant="secondary" className={`capitalize ${styles[s] ?? ""}`}>
      {s}
    </Badge>
  );
}

import { OrdersTable } from "@/components/dashboard/orders-table";

export default function UserOrdersPage() {
  return (
    <OrdersTable
      title="My Orders"
      emptyText="You have not placed any orders yet."
    />
  );
}

import { OrdersTable } from "@/components/dashboard/orders-table";

export default function SellerPurchasesPage() {
  return (
    <OrdersTable
      title="My Purchases"
      emptyText="You have not bought anything yet."
    />
  );
}

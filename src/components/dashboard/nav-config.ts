import {
  LayoutDashboard,
  ShoppingBag,
  Star,
  Heart,
  Store,
  UserCircle,
  Package,
  PlusCircle,
  TrendingUp,
  ShoppingCart,
  Users,
  Tags,
  ListChecks,
  Receipt,
  CreditCard,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";

export type Role = "user" | "seller" | "admin";
export type NavItem = { href: string; label: string; icon: LucideIcon };

export const NAV: Record<Role, NavItem[]> = {
  user: [
    { href: "/dashboard/user", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/user/orders", label: "My Orders", icon: ShoppingBag },
    { href: "/dashboard/user/reviews", label: "My Reviews", icon: Star },
    { href: "/dashboard/user/wishlist", label: "Wishlist", icon: Heart },
    {
      href: "/dashboard/user/become-seller",
      label: "Become a Seller",
      icon: Store,
    },
    { href: "/dashboard/user/profile", label: "Profile", icon: UserCircle },
  ],
  seller: [
    { href: "/dashboard/seller", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/seller/listings", label: "My Listings", icon: Package },
    {
      href: "/dashboard/seller/listings/create",
      label: "Create Listing",
      icon: PlusCircle,
    },
    { href: "/dashboard/seller/sales", label: "My Sales", icon: TrendingUp },
    {
      href: "/dashboard/seller/purchases",
      label: "My Purchases",
      icon: ShoppingCart,
    },
    { href: "/dashboard/seller/profile", label: "Profile", icon: UserCircle },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/users", label: "Users", icon: Users },
    { href: "/dashboard/admin/sellers", label: "Sellers", icon: Store },
    { href: "/dashboard/admin/listings", label: "Listings", icon: ListChecks },
    { href: "/dashboard/admin/categories", label: "Categories", icon: Tags },
    { href: "/dashboard/admin/orders", label: "Orders", icon: Receipt },
    {
      href: "/dashboard/admin/transactions",
      label: "Transactions",
      icon: CreditCard,
    },
    { href: "/dashboard/admin/reviews", label: "Reviews", icon: MessageSquare },
  ],
};

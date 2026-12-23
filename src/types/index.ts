export type Category = { _id: string; name: string; image?: string };

export type Listing = {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  condition: "new" | "like-new" | "used" | "refurbished";
  location: string;
  status?: string;
  views?: number;
  categoryId?: { _id: string; name: string };
  sellerId?: {
    _id: string;
    name: string;
    profileImage?: string;
    businessName?: string;
    businessDescription?: string;
  };
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

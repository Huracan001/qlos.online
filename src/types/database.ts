export type Availability = "available" | "busy" | "unavailable";
export type QuoteStatus = "new" | "contacted" | "closed";
export type QuoteDays =
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "more_than_7";

export interface City {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  city_id: string;
  age: number;
  height: string;
  languages: string[];
  price: number;
  availability: Availability;
  featured: boolean;
  cover_image: string | null;
  gallery: string[];
  created_at: string;
  updated_at: string;
  city?: City;
}

export interface QuoteRequest {
  id: string;
  product_id: string | null;
  product_name: string;
  city: string;
  days: QuoteDays;
  customer_name: string;
  whatsapp: string;
  comments: string | null;
  status: QuoteStatus;
  created_at: string;
}

export interface AdminUser {
  id: string;
  email: string;
  created_at: string;
}

export type ProductWithCity = Product & { city: City };

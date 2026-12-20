export type Product = {
  id: number; slug: string; category: "ranks" | "sectors" | "services";
  name: string; name_en: string; price: string | number;
  short_desc: string; short_desc_en: string; description: string; description_en: string;
  features: string[]; perks: string[]; access_level: string; duration: string; delivery: string;
  terms: string[]; payment_url: string; image_url: string; icon: string; accent: string;
  status: "active" | "soldout" | "hidden"; limited: boolean; limited_note: string; featured: boolean; sort: number;
};
export type Sector = {
  id: number; slug: string; code: string; name: string; name_en: string;
  description: string; description_en: string; icon: string; accent: string;
  status: "available" | "sold"; sort: number;
};
export type NewsItem = { id: number; title: string; title_en: string; body: string; body_en: string; tag: string; published: boolean; created_at: string };
export type StaffMember = { id: number; name: string; role: string; role_en: string; specialty: string; specialty_en: string; bio: string; bio_en: string; image_url: string; sort: number };
export type Rule = { id: number; category: string; title: string; title_en: string; body: string; body_en: string; sort: number };

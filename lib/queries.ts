import { readJson } from "./store";
import type { NewsItem, Product, Rule, Sector, StaffMember } from "./types";

export const getProducts = async (): Promise<Product[]> =>
  readJson<Product[]>("products", []).filter((p) => p.status !== "hidden").sort((a, b) => a.sort - b.sort);
export const getProduct = async (slug: string) => (await getProducts()).find((p) => p.slug === slug) ?? null;
export const getSectors = async (): Promise<Sector[]> => readJson<Sector[]>("sectors", []).sort((a, b) => a.sort - b.sort);
export const getNews = async (limit = 20): Promise<NewsItem[]> =>
  readJson<NewsItem[]>("news", []).filter((n) => n.published).sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at)).slice(0, limit);
export const getStaff = async (): Promise<StaffMember[]> => readJson<StaffMember[]>("staff", []).sort((a, b) => a.sort - b.sort);
export const getRules = async (): Promise<Rule[]> => readJson<Rule[]>("rules", []).sort((a, b) => a.sort - b.sort);

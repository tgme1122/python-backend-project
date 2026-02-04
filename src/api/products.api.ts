import { plainHttp } from "./http";

export type ProductOut = {
  id: string;
  name: string;
  description?: string | null;
  price: number | string;
  category_id: number;
  weight?: string | null;
  image?: string | null;
  rating: number;
  created_at: string;
};

export type ProductOutTS = Omit<ProductOut, "price"> & { price: number };

export async function apiListProducts(): Promise<ProductOutTS[]> {
  const { data } = await plainHttp.get<ProductOutTS[]>("/products/");
  return data;
}

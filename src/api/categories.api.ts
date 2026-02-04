import { plainHttp } from "./http";

export type CategoryOut = {
  id: number;
  name: string;
  created_at: string;
};

export async function apiListCategories(): Promise<CategoryOut[]> {
  const { data } = await plainHttp.get<CategoryOut[]>("/categories/");
  return data;
}

import { plainHttp } from "./http";

export type CarouselOut = {
  id: string;
  title1: string;
  title2: string;
  description?: string | null;
  img: string;
  created_at: string; // ISO
};

export async function apiListCarousels(): Promise<CarouselOut[]> {
  const { data } = await plainHttp.get<CarouselOut[]>("/carousels/");
  return data;
}

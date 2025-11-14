import { Header } from "zmp-ui";
import { wp_goi_cuoc, wp_posts } from "../models";
import { headerState } from "../state";
import { normalizeTienIch } from "../utils/normalizeTienIch";

const api_host = "https://merriest-kathie-overcourteously.ngrok-free.dev";

export async function fetchGoiCuoc(): Promise<wp_goi_cuoc[]> {
  const res = await fetch(`${api_host}/api/wp_goi_cuoc`, {
    headers: {
      "ngrok-skip-browser-warning": "true",
    },
  });
  const json = await res.json();
  if (!json.success) return [];

  return json.data.map((item: any) => ({
    ...item,
    ap_dung_cho: normalizeTienIch(item.ap_dung_cho),
  }));
}

export async function fetchDetailGoiCuocBypost_id(
  post_id: number
): Promise<wp_posts | null> {
  const res = await fetch(`${api_host}/api/wp_posts/${post_id}`, {
    headers: {
      "ngrok-skip-browser-warning": "true",
    },
  });
  const json = await res.json();
  if (!json.success) return null;

  return {
    ...json.data,
    ap_dung_cho: normalizeTienIch(json.data.ap_dung_cho),
  };
}

import { NextResponse, type NextRequest } from "next/server";
import { getPostByLegacyId } from "@/lib/cms";

/** Old article links (/blog-details?id=…) → the article's new address, by each post's legacy ID. */
export async function GET(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get("id"));
  const post = Number.isFinite(id) ? await getPostByLegacyId(id) : undefined;
  return NextResponse.redirect(new URL(post ? `/insights/${post.slug}` : "/insights", req.nextUrl), 308);
}

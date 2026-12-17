import { revalidateTag } from "next/cache";
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { SANITY_TAG } from "@/sanity/content";

// Called by a Sanity webhook whenever content is published, changed or deleted. It expires the
// cached Sanity content, so the next visit to any page fetches fresh data.
// Set SANITY_REVALIDATE_SECRET to the same secret as the webhook in sanity.io/manage.
export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return new Response("SANITY_REVALIDATE_SECRET is not set", { status: 500 });

  const signature = request.headers.get(SIGNATURE_HEADER_NAME);
  const body = await request.text();
  if (!signature || !(await isValidSignature(body, signature, secret))) {
    return new Response("Invalid signature", { status: 401 });
  }

  // Expire immediately rather than serving stale content once, so editors see their change on
  // the first reload.
  revalidateTag(SANITY_TAG, { expire: 0 });
  return Response.json({ revalidated: true, now: Date.now() });
}

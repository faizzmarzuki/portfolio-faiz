import { getLastPlayed } from "@/lib/spotify";

// Vercel shares each answer for 20 seconds, to stay inside Spotify's request limit.
export async function GET(request: Request) {
  // Every query string would be cached apart, and so reach Spotify again.
  if (new URL(request.url).search) return new Response(null, { status: 400 });
  return Response.json(await getLastPlayed(), { headers: { "Cache-Control": "public, max-age=0, s-maxage=20" } });
}

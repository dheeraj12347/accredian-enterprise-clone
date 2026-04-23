import { platformHighlights } from "@/lib/site-data";

export async function GET() {
  return Response.json({
    generatedAt: new Date().toISOString(),
    stats: platformHighlights,
  });
}

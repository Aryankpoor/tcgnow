import { asc, eq, ilike, and } from "drizzle-orm";
import { db, schema } from "@/lib/db";

export async function GET(request: Request) {
  if (!db) return Response.json({ error: "Database is not configured." }, { status: 503 });
  const params = new URL(request.url).searchParams;
  const q = params.get("q")?.trim();
  const sport = params.get("sport");
  const rows = await db.select({ id:schema.collections.id, slug:schema.collections.slug, name:schema.collections.name, yearStart:schema.collections.yearStart, yearEnd:schema.collections.yearEnd, kind:schema.collections.kind, archived:schema.collections.archived, sport:schema.sports.name, publisher:schema.publishers.name })
    .from(schema.collections).innerJoin(schema.sports,eq(schema.collections.sportId,schema.sports.id)).innerJoin(schema.publishers,eq(schema.collections.publisherId,schema.publishers.id))
    .where(and(q ? ilike(schema.collections.name,`%${q}%`) : undefined,sport ? eq(schema.sports.slug,sport) : undefined))
    .orderBy(asc(schema.collections.yearStart),asc(schema.collections.name));
  return Response.json({ data: rows });
}

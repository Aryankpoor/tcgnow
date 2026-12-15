import { asc, eq, ilike, and } from "drizzle-orm";
import { db, schema } from "@/lib/db";

export async function GET(request: Request) {
  if (!db) return Response.json({ error: "Database is not configured." }, { status: 503 });
  const p = new URL(request.url).searchParams;
  const collection = p.get("collection"); const edition = p.get("edition"); const q = p.get("q")?.trim();
  const page = Math.max(1,Number(p.get("page")||1)); const limit = Math.min(100,Math.max(1,Number(p.get("limit")||50)));
  if (!collection) return Response.json({error:"collection slug is required."},{status:400});
  const conditions = [eq(schema.collections.slug,collection),q ? ilike(schema.cards.name,`%${q}%`) : undefined];
  const base = db.select({id:schema.cards.id,serialNumber:schema.cards.serialNumber,name:schema.cards.name,cardType:schema.cards.cardType,rarity:schema.cards.rarity,physicalFormat:schema.cards.physicalFormat,frontImage:schema.cards.frontImage,backImage:schema.cards.backImage,attributes:schema.cards.attributes,player:schema.players.name,playerSlug:schema.players.slug,team:schema.teams.name,subcollection:schema.subcollections.name})
    .from(schema.cards).innerJoin(schema.collections,eq(schema.cards.collectionId,schema.collections.id)).leftJoin(schema.players,eq(schema.cards.playerId,schema.players.id)).leftJoin(schema.teams,eq(schema.cards.teamId,schema.teams.id)).leftJoin(schema.subcollections,eq(schema.cards.subcollectionId,schema.subcollections.id));
  let rows;
  if (edition) {
    rows = await base.innerJoin(schema.editionCards,eq(schema.editionCards.cardId,schema.cards.id)).innerJoin(schema.editions,eq(schema.editionCards.editionId,schema.editions.id)).where(and(...conditions,eq(schema.editions.slug,edition),eq(schema.editionCards.included,true))).orderBy(asc(schema.cards.serialNumber)).limit(limit).offset((page-1)*limit);
  } else {
    rows = await base.where(and(...conditions)).orderBy(asc(schema.cards.serialNumber)).limit(limit).offset((page-1)*limit);
  }
  return Response.json({data:rows,page,limit});
}

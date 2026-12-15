import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { sql } from "drizzle-orm";
import { db, schema } from "@/lib/db";

type SourceCard = Record<string, unknown> & { collection?: string; card?: string; sno?: string | number; subcollection?: string };
const root = join(process.cwd(), "public", "data");
const slug = (value:string) => value.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
async function jsonFiles(dir:string):Promise<string[]>{const entries=await readdir(dir,{withFileTypes:true});const nested=await Promise.all(entries.map(e=>e.isDirectory()?jsonFiles(join(dir,e.name)):e.isFile()&&e.name.toLowerCase().endsWith(".json")&&e.name.toLowerCase()!=="dataset.json"?[join(dir,e.name)]:[]));return nested.flat()}
function yearLabel(code:string){const n=code.match(/(20\d{2}|\d{4})/);if(!n)return "";const y=Number(n[1]);if(y<1000)return String(y);if(/MA\d{4}/i.test(code)&&!/^MA20/.test(code)){const suffix=code.match(/MA(\d{2})(\d{2})/i);if(suffix)return `20${suffix[1]}/${suffix[2]}`}return String(y)}
async function main(){
  if(!db)throw new Error("Set NEON_DATABASE_URL in .env.local before importing the catalogue.");
  const grouped=new Map<string,SourceCard[]>();
  for(const file of await jsonFiles(root)){const parsed=JSON.parse(await readFile(file,"utf8")) as SourceCard[];if(!Array.isArray(parsed))continue;const fallback=file.slice(root.length+1).split(/[\\/]/)[0].toUpperCase();for(const row of parsed){const code=String(row.collection||fallback).toUpperCase();if(!grouped.has(code))grouped.set(code,[]);grouped.get(code)!.push(row)}}
  await db.insert(schema.sports).values([{id:"cricket",name:"Cricket",slug:"cricket"},{id:"football",name:"Football",slug:"football"},{id:"wwe",name:"WWE",slug:"wwe"}]).onConflictDoNothing();
  await db.insert(schema.publishers).values({id:"topps",name:"Topps",slug:"topps"}).onConflictDoNothing();
  let cardCount=0;
  for(const [code,records] of grouped){const sportId=code.startsWith("CA")?"cricket":code.startsWith("SA")?"wwe":"football";const prefix=code.startsWith("CA")?"Cricket Attax":code.startsWith("SA")?"Slam Attax":"Match Attax";const year=yearLabel(code);const collectionId=slug(code);const collectionName=`${prefix}${year?` ${year}`:""}${/E$/i.test(code)?" Extra":""}`;
    await db.insert(schema.collections).values({id:collectionId,slug:collectionId,name:collectionName,sportId,publisherId:"topps",yearStart:year?Number(year.slice(0,4)):null,yearEnd:null,kind:"standard",description:`Imported from ${code} source checklist.`}).onConflictDoUpdate({target:schema.collections.id,set:{name:collectionName,sportId,yearStart:year?Number(year.slice(0,4)):null}});
    const editionId=`${collectionId}-default`;
    await db.insert(schema.editions).values({id:editionId,collectionId,slug:"default",isDefault:true,notes:"Source edition; region not identified in source JSON."}).onConflictDoUpdate({target:[schema.editions.collectionId,schema.editions.slug],set:{isDefault:true}});
    const subs=new Map<string,string>();for(const r of records){const name=String(r.subcollection??"General set");subs.set(slug(name)||"general",name)}
    for(const [subSlug,name] of subs)await db.insert(schema.subcollections).values({id:`${collectionId}-sub-${subSlug}`,collectionId,name,slug:subSlug}).onConflictDoUpdate({target:[schema.subcollections.collectionId,schema.subcollections.slug],set:{name}});
    const cardRows=records.map((r,i)=>{const serial=Number.parseInt(String(r.sno??""),10);const name=String(r.card??"Unnamed card");const subSlug=slug(String(r.subcollection??"General set"))||"general";const attrs={...r};for(const k of ["sno","card","collection","subcollection","type","rarity","image"])delete attrs[k];return{id:`${collectionId}-card-${Number.isFinite(serial)?serial:i+1}`,collectionId,serialNumber:Number.isFinite(serial)?serial:null,name,subcollectionId:`${collectionId}-sub-${subSlug}`,cardType:r.type?String(r.type):null,rarity:r.rarity?String(r.rarity):null,physicalFormat:null,frontImage:null,backImage:null,attributes:{...attrs,...(r.image?{sourceImageUrl:r.image}:{})}}});
    for(let start=0;start<cardRows.length;start+=200){const batch=cardRows.slice(start,start+200);await db.insert(schema.cards).values(batch).onConflictDoUpdate({target:schema.cards.id,set:{name:sql`excluded.name`,serialNumber:sql`excluded.serial_number`,subcollectionId:sql`excluded.subcollection_id`,cardType:sql`excluded.card_type`,rarity:sql`excluded.rarity`,attributes:sql`excluded.attributes`}});await db.insert(schema.editionCards).values(batch.map(c=>({editionId,cardId:c.id,included:true,overrides:{}}))).onConflictDoNothing();}
    cardCount+=records.length;console.log(`${collectionName}: ${records.length} cards`);
  }
  console.log(`Imported ${grouped.size} collections and ${cardCount} cards.`);
}
main().catch(error=>{console.error(error);process.exitCode=1});

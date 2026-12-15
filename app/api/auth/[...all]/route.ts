import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";
export const GET = auth ? toNextJsHandler(auth).GET : async () => Response.json({error:"Authentication is not configured."},{status:503});
export const POST = auth ? toNextJsHandler(auth).POST : async () => Response.json({error:"Authentication is not configured."},{status:503});

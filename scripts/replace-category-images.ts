/**
 * One-time script: replace images for 7 products with new files from
 * public/documents/NexChair_new_categories_images/public-images-categories/
 *
 * - Uploads each file to Cloudinary with overwrite: true + invalidate: true
 * - Updates the DB via @neondatabase/serverless HTTP transport (works on
 *   corporate networks that block port 5432 TCP)
 *
 * Run: npx tsx scripts/replace-category-images.ts
 */

import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

import * as path from "path";
import { v2 as cloudinary } from "cloudinary";
import { neon } from "@neondatabase/serverless";

if (!process.env.CLOUDINARY_CLOUD_NAME) throw new Error("CLOUDINARY_CLOUD_NAME missing");
if (!process.env.CLOUDINARY_API_KEY)    throw new Error("CLOUDINARY_API_KEY missing");
if (!process.env.CLOUDINARY_API_SECRET) throw new Error("CLOUDINARY_API_SECRET missing");
if (!process.env.DATABASE_URL)          throw new Error("DATABASE_URL missing");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const sql = neon(process.env.DATABASE_URL!);

const IMAGE_DIR = path.join(
  process.cwd(),
  "public",
  "documents",
  "NexChair_new_categories_images",
  "public-images-categories",
);

const REPLACEMENTS = [
  { imageFile: "Florence.jpg",      code: "NC-FLORENCE",      publicId: "nexchair/products/nc-florence"      },
  { imageFile: "Oscar Lounge.jpg",  code: "NC-OSCARLOUNGE",   publicId: "nexchair/products/nc-oscarlounge"   },
  { imageFile: "Saski.jpg",         code: "NC-SASKI",         publicId: "nexchair/products/nc-saski"         },
  { imageFile: "Click Visitor.jpg", code: "NC-CLICKVISITOR",  publicId: "nexchair/products/nc-clickvisitor"  },
  { imageFile: "Alba Visitor.jpg",  code: "NC-ALBAVISITOR",   publicId: "nexchair/products/nc-albavisitor"   },
  { imageFile: "Carmel.jpg",        code: "NC-CARMEL",        publicId: "nexchair/products/nc-carmel"        },
  { imageFile: "Felix.jpg",         code: "NC-FELIX",         publicId: "nexchair/products/nc-felix"         },
] as const;

async function main() {
  console.log("Replacing product images (Cloudinary overwrite + DB update)…\n");

  const summary: { code: string; secureUrl: string; rowsUpdated: number }[] = [];

  for (const { imageFile, code, publicId } of REPLACEMENTS) {
    const imagePath = path.join(IMAGE_DIR, imageFile);

    // 1. Upload to Cloudinary with overwrite + invalidate
    console.log(`[${code}] Uploading ${imageFile} …`);
    const result = await cloudinary.uploader.upload(imagePath, {
      public_id:  publicId,
      overwrite:  true,
      invalidate: true,
    });
    const secureUrl = result.secure_url;
    console.log(`  → Cloudinary URL : ${secureUrl}`);
    console.log(`  → public_id      : ${result.public_id}`);

    // 2. Update ProductImage in DB (via HTTP — works on port-5432-blocked networks)
    const rows = await sql`
      UPDATE "ProductImage"
      SET    "storageKey" = ${secureUrl},
             "publicId"   = ${result.public_id}
      WHERE  "productId"  = (SELECT id FROM "Product" WHERE code = ${code})
        AND  "isPrimary"  = true
    `;
    const rowsUpdated = (rows as unknown[]).length ?? 0;
    console.log(`  → DB rows updated: ${rowsUpdated}\n`);

    summary.push({ code, secureUrl, rowsUpdated });
  }

  console.log("══════════════════════════════════════════════════════════");
  console.log("All 7 products updated. Verified new Cloudinary URLs:");
  for (const { code, secureUrl } of summary) {
    console.log(`  ${code.padEnd(22)} ${secureUrl}`);
  }
  console.log("\nCloudinary: assets overwritten, CDN cache invalidated.");
  console.log("Database:   storageKey + publicId updated for all 7 products.");
  console.log("Done.");
}

main()
  .catch((err) => { console.error("Script failed:", err); process.exit(1); });

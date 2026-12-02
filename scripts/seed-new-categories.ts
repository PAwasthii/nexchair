import dotenv from "dotenv";
dotenv.config({ path: [".env.local", ".env"] });

import path from "path";
import { v2 as cloudinary } from "cloudinary";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not defined in .env.local");
if (!process.env.CLOUDINARY_CLOUD_NAME) throw new Error("CLOUDINARY_CLOUD_NAME is not defined");
if (!process.env.CLOUDINARY_API_KEY) throw new Error("CLOUDINARY_API_KEY is not defined");
if (!process.env.CLOUDINARY_API_SECRET) throw new Error("CLOUDINARY_API_SECRET is not defined");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

const IMAGE_DIR = path.join(
  process.cwd(),
  "public",
  "documents",
  "NexChair_new_categories_images",
  "public-images-categories",
);

interface NewProduct {
  name: string;
  imageFile: string;
  code: string;
  category: "Lounge Chair" | "Visitor Chair" | "Canteen Chair";
  back: string;
  armrests: string | null;
  colour: string | null;
  warranty: string;
  description: string;
}

const PRODUCTS: NewProduct[] = [
  {
    name: "Florence",
    imageFile: "Florence.jpg",
    code: "NC-FLORENCE",
    category: "Lounge Chair",
    back: "Fabric",
    armrests: null,
    colour: "Grey",
    warranty: "3 years",
    description:
      "A high-back lounge chair in soft grey textured fabric with a cushioned headrest and matching ottoman, on black powder-coated metal legs.",
  },
  {
    name: "Oscar Lounge",
    imageFile: "Oscar Lounge.jpg",
    code: "NC-OSCARLOUNGE",
    category: "Lounge Chair",
    back: "Leatherette",
    armrests: null,
    colour: "Beige",
    warranty: "3 years",
    description:
      "A plush 360° swivel lounge chair in soft beige leatherette on a black powder-coated metal base.",
  },
  {
    name: "Saski",
    imageFile: "Saski.jpg",
    code: "NC-SASKI",
    category: "Lounge Chair",
    back: "Leatherette",
    armrests: null,
    colour: "Tan",
    warranty: "3 years",
    description:
      "A deep-cushioned 360° swivel lounge chair in tan leatherette with a matching ottoman and black metal legs.",
  },
  {
    name: "Click Visitor",
    imageFile: "Click Visitor.jpg",
    code: "NC-CLICKVISITOR",
    category: "Visitor Chair",
    back: "Fabric",
    armrests: "Adjustable",
    colour: null,
    warranty: "As per manufacturer",
    description:
      "A chrome cantilever visitor chair with a fabric-upholstered mid-back and seat and adjustable armrests.",
  },
  {
    name: "Alba Visitor",
    imageFile: "Alba Visitor.jpg",
    code: "NC-ALBAVISITOR",
    category: "Visitor Chair",
    back: "Mesh",
    armrests: "Fixed",
    colour: "Black",
    warranty: "As per manufacturer",
    description:
      "A black cantilever visitor chair with a breathable mesh mid-back and PU-foam seat on a metal cantilever frame, with fixed armrests.",
  },
  {
    name: "Carmel",
    imageFile: "Carmel.jpg",
    code: "NC-CARMEL",
    category: "Canteen Chair",
    back: "Leatherette",
    armrests: null,
    colour: "Tan",
    warranty: "1 year",
    description:
      "A tan leatherette cafe/dining tub chair with a curved back and swivel action on a black powder-coated metal base.",
  },
  {
    name: "Felix",
    imageFile: "Felix.jpg",
    code: "NC-FELIX",
    category: "Canteen Chair",
    back: "Leatherette",
    armrests: null,
    colour: null,
    warranty: "1 year",
    description:
      "A two-tone leatherette tub-style cafe/dining chair with a channel-stitched back and tapered metal legs.",
  },
];

const CATEGORY_DEFS = [
  { name: "Lounge Chair" as const,  slug: "lounge-chair",  sortOrder: 4 },
  { name: "Visitor Chair" as const, slug: "visitor-chair", sortOrder: 3 },
  { name: "Canteen Chair" as const, slug: "canteen-chair", sortOrder: 5 },
];

async function main() {
  // Step 1: Ensure all three categories exist
  const categoryMap = new Map<string, string>();
  for (const cat of CATEGORY_DEFS) {
    const c = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, isActive: true },
      create: { name: cat.name, slug: cat.slug, isActive: true, sortOrder: cat.sortOrder },
    });
    categoryMap.set(cat.name, c.id);
    console.log(`Category ready: ${cat.name} (${c.id})`);
  }

  let created = 0;
  let updated = 0;
  let uploaded = 0;
  let skipped = 0;

  // Step 2: Process each product
  for (const product of PRODUCTS) {
    const slug = product.code.toLowerCase();
    const publicId = `nexchair/products/${product.code.toLowerCase()}`;
    const imagePath = path.join(IMAGE_DIR, product.imageFile);
    const categoryId = categoryMap.get(product.category)!;

    // Upload to Cloudinary (skip if already there)
    let storageKey: string | null = null;
    let uploadedPublicId: string | null = null;

    try {
      const res = await (
        cloudinary.api.resource(publicId) as unknown as Promise<{
          secure_url: string;
          public_id: string;
        }>
      );
      storageKey = res.secure_url;
      uploadedPublicId = res.public_id;
      console.log(`  SKIP_ON_CLOUDINARY | ${product.code}`);
      skipped++;
    } catch {
      // Not found — upload now
      const result = await cloudinary.uploader.upload(imagePath, {
        public_id: publicId,
        overwrite: false,
      });
      storageKey = result.secure_url;
      uploadedPublicId = result.public_id;
      console.log(`  UPLOADED           | ${product.code} → ${storageKey}`);
      uploaded++;
    }

    const specs: Record<string, string> = {};
    if (product.back) specs.back = product.back;

    // Check whether product already exists
    const existing = await prisma.product.findUnique({
      where: { code: product.code },
      include: { images: { where: { isPrimary: true }, take: 1 } },
    });

    if (existing) {
      await prisma.product.update({
        where: { code: product.code },
        data: {
          name: product.name,
          slug,
          description: product.description,
          categoryId,
          colour: product.colour,
          armrests: product.armrests,
          warranty: product.warranty,
          specs,
          isActive: true,
        },
      });
      updated++;

      // Add image only if product has none yet
      if (existing.images.length === 0 && storageKey && uploadedPublicId) {
        await prisma.productImage.create({
          data: {
            productId: existing.id,
            storageKey,
            publicId: uploadedPublicId,
            altText: product.name,
            isPrimary: true,
            sortOrder: 0,
          },
        });
        console.log(`  IMG_ADDED          | ${product.code}`);
      }
    } else {
      const p = await prisma.product.create({
        data: {
          name: product.name,
          slug,
          code: product.code,
          description: product.description,
          price: "Price on request",
          categoryId,
          colour: product.colour,
          armrests: product.armrests,
          warranty: product.warranty,
          specs,
          isActive: true,
          isBestseller: false,
          features: [],
        },
        select: { id: true },
      });
      created++;

      if (storageKey && uploadedPublicId) {
        await prisma.productImage.create({
          data: {
            productId: p.id,
            storageKey,
            publicId: uploadedPublicId,
            altText: product.name,
            isPrimary: true,
            sortOrder: 0,
          },
        });
        console.log(`  IMG_ADDED          | ${product.code}`);
      }
    }

    console.log(`  DONE | ${product.code.padEnd(20)} | ${product.name}`);
  }

  console.log(
    `\n✓ Products created: ${created}  updated: ${updated}`,
  );
  console.log(
    `✓ Images uploaded: ${uploaded}  already on Cloudinary: ${skipped}`,
  );
  console.log('\nSeed complete. Run "npm run build" to verify.');
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });

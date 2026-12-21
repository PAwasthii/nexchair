import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

/**
 * QA fix #7 — move both "Comfy HB" products into the Ergonomic Chair category.
 *
 * Run from the repo root with DATABASE_URL set:
 *   npx tsx scripts/fix-comfy-hb-category.ts
 *
 * Safe to run more than once. It only reassigns the category of products
 * whose name contains "Comfy HB"; it changes nothing else.
 */

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  // Find the Ergonomic Chair category (slug is stable; fall back to name).
  const ergonomic =
    (await prisma.category.findFirst({ where: { slug: "ergonomic-chair" } })) ??
    (await prisma.category.findFirst({
      where: { name: { contains: "Ergonomic", mode: "insensitive" } },
    }));

  if (!ergonomic) {
    throw new Error(
      'Could not find the "Ergonomic Chair" category. Check the categories table.',
    );
  }

  // Find the Comfy HB products (there are two entries).
  const comfyProducts = await prisma.product.findMany({
    where: { name: { contains: "Comfy HB", mode: "insensitive" } },
    include: { category: true },
  });

  if (comfyProducts.length === 0) {
    console.log('No products matching "Comfy HB" were found — nothing to do.');
    return;
  }

  console.log(`Found ${comfyProducts.length} Comfy HB product(s):`);
  for (const p of comfyProducts) {
    console.log(
      `  - ${p.name} (code ${p.code ?? "—"}) currently in "${p.category?.name ?? "—"}"`,
    );
  }

  const result = await prisma.product.updateMany({
    where: { name: { contains: "Comfy HB", mode: "insensitive" } },
    data: { categoryId: ergonomic.id },
  });

  console.log(
    `\nUpdated ${result.count} product(s) to category "${ergonomic.name}" (id ${ergonomic.id}).`,
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });

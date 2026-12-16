/**
 * ONE-TIME route: sync the 7 new product images into the DB.
 *
 * All 7 images were already uploaded to Cloudinary (overwrite + invalidate).
 * This route just writes the new storageKey / publicId values to the DB.
 *
 * Usage (while logged into the admin panel):
 *   GET /api/admin/sync-images
 *
 * DELETE THIS FILE after the route reports success.
 */

import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/admin";
import { prisma } from "@/lib/prisma";

const UPDATES = [
  {
    code: "NC-FLORENCE",
    storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797415291/nexchair/products/nc-florence.jpg",
    publicId: "nexchair/products/nc-florence",
  },
  {
    code: "NC-OSCARLOUNGE",
    storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1796216261/nexchair/products/nc-oscarlounge.jpg",
    publicId: "nexchair/products/nc-oscarlounge",
  },
  {
    code: "NC-SASKI",
    storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1796216264/nexchair/products/nc-saski.jpg",
    publicId: "nexchair/products/nc-saski",
  },
  {
    code: "NC-CLICKVISITOR",
    storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1796216266/nexchair/products/nc-clickvisitor.jpg",
    publicId: "nexchair/products/nc-clickvisitor",
  },
  {
    code: "NC-ALBAVISITOR",
    storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1796216268/nexchair/products/nc-albavisitor.jpg",
    publicId: "nexchair/products/nc-albavisitor",
  },
  {
    code: "NC-CARMEL",
    storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797415558/nexchair/products/nc-carmel.jpg",
    publicId: "nexchair/products/nc-carmel",
  },
  {
    code: "NC-FELIX",
    storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797415559/nexchair/products/nc-felix.jpg",
    publicId: "nexchair/products/nc-felix",
  },
] as const;

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const results: { code: string; updated: boolean; storageKey: string }[] = [];

  for (const { code, storageKey, publicId } of UPDATES) {
    const product = await prisma.product.findUnique({
      where: { code },
      include: { images: { where: { isPrimary: true }, take: 1 } },
    });

    if (!product) {
      results.push({ code, updated: false, storageKey: "product not found" });
      continue;
    }

    const img = product.images[0];
    if (!img) {
      results.push({ code, updated: false, storageKey: "no primary image record" });
      continue;
    }

    await prisma.productImage.update({
      where: { id: img.id },
      data: { storageKey, publicId },
    });

    results.push({ code, updated: true, storageKey });
  }

  return NextResponse.json({
    message: "Done — delete app/api/admin/sync-images/route.ts now",
    results,
  });
}

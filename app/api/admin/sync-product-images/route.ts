/**
 * ONE-TIME route: sync 39 new product images into the DB.
 *
 * All assets were already uploaded to Cloudinary (overwrite + invalidate).
 * This route replaces each product's ProductImage record(s) with the new URL.
 *
 * Usage (while logged into the admin panel):
 *   GET /api/admin/sync-product-images
 *
 * DELETE THIS FILE after the route reports success.
 */

import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/admin";
import { prisma } from "@/lib/prisma";

const UPDATES = [
  // ── Lounge / Visitor / Canteen ────────────────────────────────────────────
  { code: "NC-ALBAVISITOR",   publicId: "nexchair/products/nc-albavisitor",   storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440535/nexchair/products/nc-albavisitor.jpg" },
  { code: "NC-CARMEL",        publicId: "nexchair/products/nc-carmel",        storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440539/nexchair/products/nc-carmel.png" },
  { code: "NC-CLICKVISITOR",  publicId: "nexchair/products/nc-clickvisitor",  storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440542/nexchair/products/nc-clickvisitor.png" },
  { code: "NC-FELIX",         publicId: "nexchair/products/nc-felix",         storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440544/nexchair/products/nc-felix.png" },
  { code: "NC-FLORENCE",      publicId: "nexchair/products/nc-florence",      storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440546/nexchair/products/nc-florence.png" },
  { code: "NC-OSCARLOUNGE",   publicId: "nexchair/products/nc-oscarlounge",   storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440548/nexchair/products/nc-oscarlounge.png" },
  { code: "NC-SASKI",         publicId: "nexchair/products/nc-saski",         storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440550/nexchair/products/nc-saski.png" },

  // ── Archive imports ───────────────────────────────────────────────────────
  { code: "NC-AMAZE-HB",      publicId: "nexchair/products/nc-amaze-hb",      storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440552/nexchair/products/nc-amaze-hb.png" },
  { code: "NC-BOSS",          publicId: "nexchair/products/nc-boss",          storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440554/nexchair/products/nc-boss.png" },
  { code: "NC-BUTTERFLY-HB",  publicId: "nexchair/products/nc-butterfly-hb",  storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440555/nexchair/products/nc-butterfly-hb.png" },
  { code: "NC-BUTTERFLY-MB",  publicId: "nexchair/products/nc-butterfly-mb",  storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440557/nexchair/products/nc-butterfly-mb.png" },
  { code: "NC-BUTTERFLY-NEW", publicId: "nexchair/products/nc-butterfly-new", storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440559/nexchair/products/nc-butterfly-new.png" },
  { code: "NC-COMFY-HB",      publicId: "nexchair/products/nc-comfy-hb",      storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440561/nexchair/products/nc-comfy-hb.png" },
  { code: "NC-COMFYHB",       publicId: "nexchair/products/comfy-hb",         storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440563/nexchair/products/comfy-hb.png" },
  { code: "NC-ELANZO",        publicId: "nexchair/products/nc-elanzo",        storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440565/nexchair/products/nc-elanzo.png" },
  { code: "NC-ELEGANZA",      publicId: "nexchair/products/nc-eleganza",      storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440568/nexchair/products/nc-eleganza.png" },
  { code: "NC-ERGOMAX",       publicId: "nexchair/products/nc-ergomax",       storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440570/nexchair/products/nc-ergomax.png" },
  { code: "NC-FEDO-MB",       publicId: "nexchair/products/nc-fedo-mb",       storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440572/nexchair/products/nc-fedo-mb.png" },
  { code: "NC-HONDA",         publicId: "nexchair/products/nc-honda",         storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440573/nexchair/products/nc-honda.png" },
  { code: "NC-HWACK-HB",      publicId: "nexchair/products/nc-hwack-hb",      storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440575/nexchair/products/nc-hwack-hb.png" },
  { code: "NC-HWACK-MB",      publicId: "nexchair/products/nc-hwack-mb",      storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440577/nexchair/products/nc-hwack-mb.png" },
  { code: "NC-KABIL",         publicId: "nexchair/products/nc-kabil",         storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440578/nexchair/products/nc-kabil.png" },
  { code: "NC-LUKANO-HB",     publicId: "nexchair/products/nc-lukano-hb",     storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440580/nexchair/products/nc-lukano-hb.png" },
  { code: "NC-LUKANO-MB",     publicId: "nexchair/products/nc-lukano-mb",     storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440582/nexchair/products/nc-lukano-mb.png" },
  { code: "NC-MATRIXO",       publicId: "nexchair/products/nc-matrixo",       storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440583/nexchair/products/nc-matrixo.png" },
  { code: "NC-MATTEO",        publicId: "nexchair/products/nc-matteo",        storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440586/nexchair/products/nc-matteo.png" },
  { code: "NC-MONARCH",       publicId: "nexchair/products/nc-monarch",       storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440588/nexchair/products/nc-monarch.png" },
  { code: "NC-POSH-MB",       publicId: "nexchair/products/nc-posh-mb",       storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440590/nexchair/products/nc-posh-mb.png" },
  { code: "NC-PRESIDIO",      publicId: "nexchair/products/nc-presidio",      storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440592/nexchair/products/nc-presidio.png" },
  { code: "NC-QUEEN",         publicId: "nexchair/products/nc-queen",         storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440593/nexchair/products/nc-queen.png" },
  { code: "NC-SCORPIO-HB",    publicId: "nexchair/products/nc-scorpio-hb",    storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440595/nexchair/products/nc-scorpio-hb.png" },
  { code: "NC-SCORPIO-MB",    publicId: "nexchair/products/nc-scorpio-mb",    storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440597/nexchair/products/nc-scorpio-mb.png" },
  { code: "NC-TITAN",         publicId: "nexchair/products/nc-titan",         storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440599/nexchair/products/nc-titan.png" },
  { code: "NC-TWISTER",       publicId: "nexchair/products/nc-twister",       storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440601/nexchair/products/nc-twister.png" },

  // ── upload-new-product-images / polo-moon / rio-oscar ────────────────────
  { code: "NC-FEDOHB",        publicId: "nexchair/products/fedo-hb",          storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440603/nexchair/products/fedo-hb.png" },
  { code: "NC-MOONPU",        publicId: "nexchair/products/moon-pu",          storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440605/nexchair/products/moon-pu.png" },
  { code: "NC-POLOHB",        publicId: "nexchair/products/polo-hb",          storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440607/nexchair/products/polo-hb.png" },
  { code: "NC-OSCARMB",       publicId: "nexchair/products/oscar-mb",         storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440608/nexchair/products/oscar-mb.png" },

  // ── NX Pro Mesh (may have no existing image — will create) ────────────────
  { code: "NX-P2",            publicId: "nexchair/products/nx-p2",            storageKey: "https://res.cloudinary.com/r0chityr/image/upload/v1797440610/nexchair/products/nx-p2.png" },
] as const;

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const results: { code: string; action: string; storageKey: string }[] = [];

  for (const { code, publicId, storageKey } of UPDATES) {
    const product = await prisma.product.findUnique({
      where: { code },
      select: { id: true, name: true },
    });

    if (!product) {
      results.push({ code, action: "SKIP — product not found", storageKey: "" });
      continue;
    }

    // Replace all existing images with the single new one (same as update-images.ts)
    await prisma.$transaction(async (tx) => {
      await tx.productImage.deleteMany({ where: { productId: product.id } });
      await tx.productImage.create({
        data: {
          productId: product.id,
          storageKey,
          publicId,
          altText: product.name,
          isPrimary: true,
          sortOrder: 0,
        },
      });
    });

    results.push({ code, action: "UPDATED", storageKey });
  }

  const updated = results.filter((r) => r.action === "UPDATED").length;
  const skipped = results.filter((r) => r.action !== "UPDATED").length;

  return NextResponse.json({
    message: `Done — ${updated} updated, ${skipped} skipped. Delete app/api/admin/sync-product-images/route.ts now.`,
    results,
  });
}

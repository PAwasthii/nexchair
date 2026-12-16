/**
 * One-time script: upload 39 replacement product images to Cloudinary
 * (overwrite + invalidate) and emit an API route for the DB sync.
 *
 * Run: npx tsx scripts/replace-product-images.ts
 */

import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

import * as path from "path";
import { v2 as cloudinary } from "cloudinary";

if (!process.env.CLOUDINARY_CLOUD_NAME) throw new Error("CLOUDINARY_CLOUD_NAME missing");
if (!process.env.CLOUDINARY_API_KEY)    throw new Error("CLOUDINARY_API_KEY missing");
if (!process.env.CLOUDINARY_API_SECRET) throw new Error("CLOUDINARY_API_SECRET missing");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const IMAGE_DIR = path.join(
  process.cwd(),
  "public",
  "documents",
  "Nex Chair Product images",
);

// public_id conventions:
//   archive products       → nexchair/products/${code.toLowerCase()}  e.g. nc-amaze-hb
//   add-polo-moon/rio      → nexchair/products/<slug>                 e.g. polo-hb, oscar-mb
//   add-comfy-hb           → nexchair/products/comfy-hb
//   upload-new-product-images (posh/fedo hb) → nexchair/products/<slug>
//   seed-new-categories    → nexchair/products/${code.toLowerCase()}  e.g. nc-florence

const REPLACEMENTS = [
  // ── Lounge / Visitor / Canteen (seed-new-categories) ───────────────────────
  { file: "alba visitor.jpg",    code: "NC-ALBAVISITOR",   publicId: "nexchair/products/nc-albavisitor"   },
  { file: "Carmel.png",          code: "NC-CARMEL",        publicId: "nexchair/products/nc-carmel"        },
  { file: "Click Visitor.png",   code: "NC-CLICKVISITOR",  publicId: "nexchair/products/nc-clickvisitor"  },
  { file: "Felix.png",           code: "NC-FELIX",         publicId: "nexchair/products/nc-felix"         },
  { file: "Florence.png",        code: "NC-FLORENCE",      publicId: "nexchair/products/nc-florence"      },
  { file: "Oscar Lounge.png",    code: "NC-OSCARLOUNGE",   publicId: "nexchair/products/nc-oscarlounge"   },
  { file: "Saski.png",           code: "NC-SASKI",         publicId: "nexchair/products/nc-saski"         },

  // ── Archive imports (import-archive convention) ─────────────────────────────
  { file: "Amaze HB.png",        code: "NC-AMAZE-HB",      publicId: "nexchair/products/nc-amaze-hb"      },
  { file: "boss chair.png",      code: "NC-BOSS",          publicId: "nexchair/products/nc-boss"          },
  { file: "Butterfly HB.png",    code: "NC-BUTTERFLY-HB",  publicId: "nexchair/products/nc-butterfly-hb"  },
  { file: "Butterfly MB.png",    code: "NC-BUTTERFLY-MB",  publicId: "nexchair/products/nc-butterfly-mb"  },
  { file: "Butterfly new.png",   code: "NC-BUTTERFLY-NEW", publicId: "nexchair/products/nc-butterfly-new" },
  { file: "Comfy HB.png",        code: "NC-COMFY-HB",      publicId: "nexchair/products/nc-comfy-hb"      },
  { file: "Comfy HB (2).png",    code: "NC-COMFYHB",       publicId: "nexchair/products/comfy-hb"         },
  { file: "Elanzo.png",          code: "NC-ELANZO",        publicId: "nexchair/products/nc-elanzo"        },
  { file: "Eleganza.png",        code: "NC-ELEGANZA",      publicId: "nexchair/products/nc-eleganza"      },
  { file: "Ergomax.png",         code: "NC-ERGOMAX",       publicId: "nexchair/products/nc-ergomax"       },
  { file: "Fedo MB.png",         code: "NC-FEDO-MB",       publicId: "nexchair/products/nc-fedo-mb"       },
  { file: "Honda.png",           code: "NC-HONDA",         publicId: "nexchair/products/nc-honda"         },
  { file: "Hwack HB.png",        code: "NC-HWACK-HB",      publicId: "nexchair/products/nc-hwack-hb"      },
  { file: "Hwack MB.png",        code: "NC-HWACK-MB",      publicId: "nexchair/products/nc-hwack-mb"      },
  { file: "Kabil.png",           code: "NC-KABIL",         publicId: "nexchair/products/nc-kabil"         },
  { file: "Lukano HB.png",       code: "NC-LUKANO-HB",     publicId: "nexchair/products/nc-lukano-hb"     },
  { file: "Lukano MB.png",       code: "NC-LUKANO-MB",     publicId: "nexchair/products/nc-lukano-mb"     },
  { file: "Matrixo.png",         code: "NC-MATRIXO",       publicId: "nexchair/products/nc-matrixo"       },
  { file: "Matteo.png",          code: "NC-MATTEO",        publicId: "nexchair/products/nc-matteo"        },
  { file: "monarch.png",         code: "NC-MONARCH",       publicId: "nexchair/products/nc-monarch"       },
  { file: "Posh MB.png",         code: "NC-POSH-MB",       publicId: "nexchair/products/nc-posh-mb"       },
  { file: "Presidio.png",        code: "NC-PRESIDIO",      publicId: "nexchair/products/nc-presidio"      },
  { file: "Queen.png",           code: "NC-QUEEN",         publicId: "nexchair/products/nc-queen"         },
  { file: "Scorpio HB.png",      code: "NC-SCORPIO-HB",    publicId: "nexchair/products/nc-scorpio-hb"    },
  { file: "Scorpio MB.png",      code: "NC-SCORPIO-MB",    publicId: "nexchair/products/nc-scorpio-mb"    },
  { file: "Titan.png",           code: "NC-TITAN",         publicId: "nexchair/products/nc-titan"         },
  { file: "Twister.png",         code: "NC-TWISTER",       publicId: "nexchair/products/nc-twister"       },

  // ── upload-new-product-images (posh-hb / fedo-hb slugs) ────────────────────
  { file: "Fedo HB.png",         code: "NC-FEDOHB",        publicId: "nexchair/products/fedo-hb"          },

  // ── add-polo-moon-products (polo-hb / moon-pu slugs) ───────────────────────
  { file: "Moon PU.png",         code: "NC-MOONPU",        publicId: "nexchair/products/moon-pu"          },
  { file: "Polo HB.png",         code: "NC-POLOHB",        publicId: "nexchair/products/polo-hb"          },

  // ── add-rio-oscar-products (oscar-mb slug) ──────────────────────────────────
  { file: "Oscar MB.png",        code: "NC-OSCARMB",       publicId: "nexchair/products/oscar-mb"         },

  // ── NX placeholder (still active, no existing image) ───────────────────────
  { file: "NX Pro Mesh.png",     code: "NX-P2",            publicId: "nexchair/products/nx-p2"            },
] as const;

async function main() {
  const IMAGE_DIR_PATH = IMAGE_DIR;
  console.log(`Image dir : ${IMAGE_DIR_PATH}`);
  console.log(`Products  : ${REPLACEMENTS.length}\n`);
  console.log("Uploading to Cloudinary (overwrite + invalidate)…\n");

  const results: { code: string; publicId: string; secureUrl: string }[] = [];

  for (const { file, code, publicId } of REPLACEMENTS) {
    const imagePath = path.join(IMAGE_DIR_PATH, file);
    process.stdout.write(`  [${code.padEnd(22)}] ${file} … `);
    const result = await cloudinary.uploader.upload(imagePath, {
      public_id:  publicId,
      overwrite:  true,
      invalidate: true,
    });
    console.log(`OK  ${result.secure_url}`);
    results.push({ code, publicId: result.public_id, secureUrl: result.secure_url });
  }

  console.log(`\n✓ ${results.length} images uploaded to Cloudinary.\n`);
  console.log("══════════════════════════════════════════════════════════════");
  console.log("Verified new Cloudinary URLs:");
  for (const { code, secureUrl } of results) {
    console.log(`  ${code.padEnd(22)} ${secureUrl}`);
  }

  console.log("\n══════════════════════════════════════════════════════════════");
  console.log("Next step: deploy to Vercel, log into /admin/login, then visit");
  console.log("/api/admin/sync-product-images to push the new URLs into the DB.");
  console.log("Delete that route after it reports success.");
}

main()
  .catch((err) => { console.error("Script failed:", err); process.exit(1); });


import { v2 as cloudinary } from "cloudinary";
import fs from "node:fs/promises";
import path from "node:path";
import dotenv from "dotenv";

// ============================================
// CONFIGURAÇÕES
// ============================================

dotenv.config({ path: ".env.local" });
dotenv.config();

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");

const MAP_FILE = path.join(
  ROOT,
  "cloudinary-migration-map.json"
);

const CLOUDINARY_FOLDER =
  process.env.CLOUDINARY_FOLDER || "jtours";

const DRY_RUN = process.argv.includes("--dry-run");

// ============================================
// EXTENSÕES SUPORTADAS
// ============================================

const IMAGE_EXTENSIONS = new Set([
  ".jpg", ".jpeg", ".png", ".webp",
  ".avif", ".gif", ".svg", ".tif",
  ".tiff", ".bmp", ".ico",
]);

const VIDEO_EXTENSIONS = new Set([
  ".mp4", ".webm", ".mov", ".avi",
  ".mkv", ".mpeg", ".mpg", ".m4v",
  ".3gp", ".ogv",
]);

const SOURCE_EXTENSIONS = new Set([
  ".js", ".jsx", ".ts", ".tsx",
  ".mjs", ".cjs", ".css", ".scss",
  ".sass", ".json", ".md", ".mdx",
  ".html",
]);

const SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  ".vercel",
  ".turbo",
  "dist",
  "build",
  "coverage",
  ".output",
]);

// ============================================
// CLOUDINARY
// ============================================

function configureCloudinary() {
  const required = [
    "CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET",
  ];

  const missing = required.filter(
    (key) => !process.env[key]
  );

  if (missing.length) {
    throw new Error(
      `Credenciais em falta: ${missing.join(", ")}`
    );
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  console.log("✓ Cloudinary configurado.");
}

// ============================================
// PERCORRER PASTAS
// ============================================

async function walk(directory, predicate, results = []) {
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) {
        await walk(fullPath, predicate, results);
      }
    } else if (
      entry.isFile() &&
      predicate(fullPath)
    ) {
      results.push(fullPath);
    }
  }

  return results;
}

// ============================================
// IDENTIFICAR TIPO
// ============================================

function getResourceType(filePath) {
  const extension = path.extname(filePath).toLowerCase();

  if (IMAGE_EXTENSIONS.has(extension)) return "image";
  if (VIDEO_EXTENSIONS.has(extension)) return "video";

  return null;
}

// ============================================
// CAMINHOS
// ============================================

function getRelativePath(filePath) {
  return path
    .relative(PUBLIC_DIR, filePath)
    .split(path.sep)
    .join("/");
}

function getPublicId(relativePath) {
  return `${CLOUDINARY_FOLDER}/${relativePath.replace(/\.[^.]+$/, "")}`;
}

function getAssetFolder(relativePath) {
  const directory = path.posix.dirname(relativePath);

  return directory === "."
    ? CLOUDINARY_FOLDER
    : `${CLOUDINARY_FOLDER}/${directory}`;
}

// ============================================
// MAPA JSON
// ============================================

async function readMap() {
  try {
    const content = await fs.readFile(MAP_FILE, "utf8");
    return JSON.parse(content);
  } catch (error) {
    if (error.code === "ENOENT") return {};
    throw error;
  }
}

async function saveMap(map) {
  if (DRY_RUN) return;

  await fs.writeFile(
    MAP_FILE,
    JSON.stringify(map, null, 2),
    "utf8"
  );
}

// ============================================
// UPLOAD
// ============================================

async function uploadMedia(filePath) {
  const relativePath = getRelativePath(filePath);
  const resourceType = getResourceType(filePath);

  const publicId = getPublicId(relativePath);
  const assetFolder = getAssetFolder(relativePath);

  console.log(`\n→ ${relativePath}`);
  console.log(`  Pasta: ${assetFolder}`);

  if (DRY_RUN) {
    console.log("  [SIMULAÇÃO] Upload não executado.");
    return null;
  }

  const result = await cloudinary.uploader.upload(
    filePath,
    {
      public_id: publicId,

      // Pasta visual no Cloudinary
      asset_folder: assetFolder,

      // Compatibilidade com contas em modo
      // de pastas fixas, quando aplicável
      resource_type: resourceType,

      overwrite: true,
      invalidate: true,

      use_filename: false,
      unique_filename: false,

      tags: [
        "website-migration",
        "jtours",
      ],
    }
  );

  if (!result.secure_url) {
    throw new Error("Cloudinary não devolveu secure_url.");
  }

  console.log("  ✓ Upload concluído.");

  return result;
}

// ============================================
// SUBSTITUIR REFERÊNCIAS
// ============================================

function buildReplacementPairs(map) {
  const pairs = [];

  for (const [originalPath, item] of Object.entries(map)) {
    if (!item?.url || !item?.uploaded) continue;

    const normalized = originalPath.replace(/\\/g, "/");

    const variants = new Set([
      `/${normalized}`,
      `public/${normalized}`,
      `/${encodeURI(normalized)}`,
      `public/${encodeURI(normalized)}`,
    ]);

    for (const variant of variants) {
      pairs.push([variant, item.url]);
    }
  }

  return pairs.sort(
    (a, b) => b[0].length - a[0].length
  );
}

async function replaceReferences(map) {
  const files = await walk(
    ROOT,
    (file) =>
      SOURCE_EXTENSIONS.has(
        path.extname(file).toLowerCase()
      )
  );

  const replacements = buildReplacementPairs(map);

  let changedFiles = 0;
  let totalReplacements = 0;

  for (const filePath of files) {
    const relativeFile = path
      .relative(ROOT, filePath)
      .split(path.sep)
      .join("/");

    if (
      relativeFile === "cloudinary-migration-map.json" ||
      relativeFile.startsWith("scripts/") ||
      relativeFile.startsWith("public/") ||
      relativeFile === ".env.local" ||
      relativeFile === ".env"
    ) {
      continue;
    }

    let original;

    try {
      original = await fs.readFile(filePath, "utf8");
    } catch {
      continue;
    }

    let updated = original;
    let count = 0;

    for (const [localPath, cloudUrl] of replacements) {
      const escaped = localPath.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const regex = new RegExp(
        `(?<![A-Za-z0-9_./-])${escaped}(?![A-Za-z0-9_.-])`,
        "g"
      );

      const matches = updated.match(regex);

      if (matches?.length) {
        count += matches.length;
        updated = updated.replace(regex, cloudUrl);
      }
    }

    if (updated !== original) {
      changedFiles++;
      totalReplacements += count;

      console.log(
        `✓ ${relativeFile}: ${count} referências`
      );

      if (!DRY_RUN) {
        await fs.writeFile(filePath, updated, "utf8");
      }
    }
  }

  return { changedFiles, totalReplacements };
}

// ============================================
// EXECUÇÃO PRINCIPAL
// ============================================

async function main() {
  console.log("\n====================================");
  console.log("       JTours Cloudinary Migrator");
  console.log("====================================\n");

  console.log(`Pasta de destino: ${CLOUDINARY_FOLDER}`);

  if (DRY_RUN) {
    console.log("MODO SIMULAÇÃO ATIVADO.\n");
  }

  await fs.access(PUBLIC_DIR);

  configureCloudinary();

  const files = await walk(
    PUBLIC_DIR,
    (file) => getResourceType(file) !== null
  );

  if (!files.length) {
    console.log("Nenhuma imagem ou vídeo encontrado.");
    return;
  }

  const images = files.filter(
    (file) => getResourceType(file) === "image"
  );

  const videos = files.filter(
    (file) => getResourceType(file) === "video"
  );

  console.log(`\nImagens: ${images.length}`);
  console.log(`Vídeos: ${videos.length}`);
  console.log(`Total: ${files.length}\n`);

  const map = await readMap();

  let uploaded = 0;
  let failed = 0;

  for (const filePath of files) {
    const relativePath = getRelativePath(filePath);

    try {
      // Faz upload novamente para garantir que o
      // Cloudinary contém efetivamente o ficheiro.
      const result = await uploadMedia(filePath);

      if (!result) continue;

      map[relativePath] = {
        url: result.secure_url,
        publicId: result.public_id,
        assetFolder: result.asset_folder,
        resourceType: result.resource_type,
        uploaded: true,
        migratedAt: new Date().toISOString(),
      };

      uploaded++;

      // Guardar progressivamente para não perder
      // o resultado dos uploads anteriores.
      await saveMap(map);

    } catch (error) {
      failed++;

      console.error(
        `✗ Erro em ${relativePath}:`,
        error.message
      );
    }
  }

  await saveMap(map);

  let changedFiles = 0;
  let totalReplacements = 0;

  if (!DRY_RUN) {
    const result = await replaceReferences(map);

    changedFiles = result.changedFiles;
    totalReplacements = result.totalReplacements;
  }

  console.log("\n====================================");
  console.log("          RELATÓRIO FINAL");
  console.log("====================================");

  console.log(`Imagens encontradas: ${images.length}`);
  console.log(`Vídeos encontrados: ${videos.length}`);
  console.log(`Uploads concluídos: ${uploaded}`);
  console.log(`Uploads falhados: ${failed}`);
  console.log(`Ficheiros alterados: ${changedFiles}`);
  console.log(`Referências substituídas: ${totalReplacements}`);

  if (DRY_RUN) {
    console.log("\nSimulação terminada. Nenhuma alteração realizada.");
  } else {
    console.log("\nMigração concluída.");
    console.log(`Mapa guardado: ${MAP_FILE}`);
  }

  console.log("====================================\n");

  if (failed > 0) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error("\nErro fatal:", error.message);
  process.exitCode = 1;
});

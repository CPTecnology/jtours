
/**
 * CLOUDINARY MEDIA MIGRATOR
 *
 * Migra automaticamente imagens e vídeos da pasta public/
 * para o Cloudinary e substitui as referências locais
 * pelos URLs correspondentes no projeto.
 *
 * EXECUTAR:
 * node scripts/migrate-images-to-cloudinary.mjs
 *
 * SIMULAR:
 * node scripts/migrate-images-to-cloudinary.mjs --dry-run
 *
 * FORÇAR NOVOS UPLOADS:
 * node scripts/migrate-images-to-cloudinary.mjs --force
 *
 * NOTAS:
 * - Percorre todas as subpastas de public/.
 * - Preserva a estrutura dos diretórios no Cloudinary.
 * - Não apaga os ficheiros originais.
 * - Não cria backups .bak.
 * - Guarda os URLs num ficheiro JSON.
 */

import { v2 as cloudinary } from "cloudinary";
import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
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

// Nome da pasta principal no Cloudinary
const CLOUDINARY_FOLDER =
  process.env.CLOUDINARY_FOLDER || "site-assets";

const DRY_RUN = process.argv.includes("--dry-run");
const FORCE = process.argv.includes("--force");

// ============================================
// EXTENSÕES SUPORTADAS
// ============================================

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".gif",
  ".svg",
  ".tif",
  ".tiff",
  ".bmp",
  ".ico",
]);

const VIDEO_EXTENSIONS = new Set([
  ".mp4",
  ".webm",
  ".mov",
  ".avi",
  ".mkv",
  ".mpeg",
  ".mpg",
  ".m4v",
  ".3gp",
  ".ogv",
]);

const SOURCE_EXTENSIONS = new Set([
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".mjs",
  ".cjs",
  ".css",
  ".scss",
  ".sass",
  ".json",
  ".md",
  ".mdx",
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
// LOGS
// ============================================

function log(message) {
  console.log(`[Cloudinary] ${message}`);
}

function warn(message) {
  console.warn(`[AVISO] ${message}`);
}

function error(message) {
  console.error(`[ERRO] ${message}`);
}

// ============================================
// VALIDAR CREDENCIAIS
// ============================================

function validateConfig() {
  const required = [
    "CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET",
  ];

  const missing = required.filter(
    (key) => !process.env[key]
  );

  if (missing.length > 0) {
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

  log("Credenciais Cloudinary validadas.");
}

// ============================================
// PERCORRER DIRETÓRIOS RECURSIVAMENTE
// ============================================

async function walk(dir, predicate, results = []) {
  const entries = await fs.readdir(dir, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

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
// IDENTIFICAR TIPO DE FICHEIRO
// ============================================

function getMediaType(filePath) {
  const extension = path.extname(filePath).toLowerCase();

  if (IMAGE_EXTENSIONS.has(extension)) {
    return "image";
  }

  if (VIDEO_EXTENSIONS.has(extension)) {
    return "video";
  }

  return null;
}

// ============================================
// CAMINHOS E PUBLIC IDs
// ============================================

function getRelativeMediaPath(filePath) {
  return path
    .relative(PUBLIC_DIR, filePath)
    .split(path.sep)
    .join("/");
}

function getPublicId(relativePath) {
  return relativePath.replace(/\.[^.]+$/, "");
}

function getCloudinaryPublicId(relativePath) {
  return `${CLOUDINARY_FOLDER}/${getPublicId(relativePath)}`;
}

// ============================================
// UPLOAD PARA CLOUDINARY
// ============================================

async function uploadMedia(filePath) {
  const relativePath = getRelativeMediaPath(filePath);

  const resourceType = getMediaType(filePath);

  const publicId = getCloudinaryPublicId(relativePath);

  log(
    `Upload ${resourceType === "video" ? "VÍDEO" : "IMAGEM"}: ${relativePath}`
  );

  // Modo de simulação
  if (DRY_RUN) {
    return {
      secure_url: `https://res.cloudinary.com/DRY_RUN/${resourceType}/upload/${publicId}`,
      public_id: publicId,
      resource_type: resourceType,
    };
  }

  const result = await cloudinary.uploader.upload(
    filePath,
    {
      public_id: publicId,
      resource_type: resourceType,
      overwrite: true,
      invalidate: true,
      use_filename: false,
      unique_filename: false,
      tags: ["website-migration"],
    }
  );

  return result;
}

// ============================================
// LER MAPA DE MIGRAÇÃO
// ============================================

async function readMap() {
  try {
    const content = await fs.readFile(
      MAP_FILE,
      "utf8"
    );

    const map = JSON.parse(content);

    if (
      !map ||
      typeof map !== "object" ||
      Array.isArray(map)
    ) {
      throw new Error("Formato inválido do mapa.");
    }

    return map;
  } catch (err) {
    if (err.code === "ENOENT") {
      return {};
    }

    throw new Error(
      `Não foi possível ler o mapa: ${err.message}`
    );
  }
}

// ============================================
// GUARDAR MAPA DE MIGRAÇÃO
// ============================================

async function saveMap(map) {
  if (DRY_RUN) return;

  await fs.writeFile(
    MAP_FILE,
    JSON.stringify(map, null, 2),
    "utf8"
  );

  log("Mapa de migração atualizado.");
}

// ============================================
// CONSTRUIR SUBSTITUIÇÕES
// ============================================

function buildReplacementPairs(map) {
  const pairs = [];

  for (const [localPath, info] of Object.entries(map)) {
    if (!info?.url) continue;

    const normalizedPath = localPath.replace(/\\/g, "/");

    const variants = new Set([
      `/${normalizedPath}`,
      `public/${normalizedPath}`,
      normalizedPath,
      `/${encodeURI(normalizedPath)}`,
    ]);

    for (const variant of variants) {
      pairs.push([variant, info.url]);
    }
  }

  // Substituir primeiro os caminhos mais longos
  return pairs.sort(
    (a, b) => b[0].length - a[0].length
  );
}

// ============================================
// SUBSTITUIR REFERÊNCIAS NO PROJETO
// ============================================

async function replaceReferences(map) {
  const sourceFiles = await walk(
    ROOT,
    (file) =>
      SOURCE_EXTENSIONS.has(
        path.extname(file).toLowerCase()
      )
  );

  const replacements = buildReplacementPairs(map);

  let changedFiles = 0;
  let totalReplacements = 0;

  for (const filePath of sourceFiles) {
    const relativeFile = path
      .relative(ROOT, filePath)
      .split(path.sep)
      .join("/");

    // Não alterar ficheiros públicos nem ficheiros internos
    if (
      relativeFile === "cloudinary-migration-map.json" ||
      relativeFile.startsWith("scripts/") ||
      relativeFile.startsWith("public/") ||
      relativeFile === ".env.local" ||
      relativeFile.endsWith(".bak")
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

      log(
        `${relativeFile}: ${count} referências substituídas`
      );

      if (!DRY_RUN) {
        await fs.writeFile(
          filePath,
          updated,
          "utf8"
        );
      }
    }
  }

  return {
    changedFiles,
    totalReplacements,
  };
}

// ============================================
// EXECUÇÃO PRINCIPAL
// ============================================

async function main() {
  console.log("\n");
  console.log("========================================");
  console.log("      CLOUDINARY MEDIA MIGRATOR");
  console.log("========================================\n");

  log(`Projeto: ${ROOT}`);
  log(`Pasta Cloudinary: ${CLOUDINARY_FOLDER}`);

  if (DRY_RUN) {
    warn("MODO SIMULAÇÃO ATIVADO.");
  }

  if (FORCE) {
    warn("MODO FORCE ATIVADO.");
  }

  // Verificar pasta public
  await fs.access(PUBLIC_DIR).catch(() => {
    throw new Error("Pasta public/ não encontrada.");
  });

  // Validar credenciais
  validateConfig();

  // Encontrar imagens e vídeos
  const mediaFiles = await walk(
    PUBLIC_DIR,
    (file) => getMediaType(file) !== null
  );

  if (mediaFiles.length === 0) {
    log("Nenhuma imagem ou vídeo encontrado.");
    return;
  }

  const imageCount = mediaFiles.filter(
    (file) => getMediaType(file) === "image"
  ).length;

  const videoCount = mediaFiles.filter(
    (file) => getMediaType(file) === "video"
  ).length;

  console.log("\n----------------------------------------");
  log(`Total de ficheiros: ${mediaFiles.length}`);
  log(`Imagens: ${imageCount}`);
  log(`Vídeos: ${videoCount}`);
  console.log("----------------------------------------\n");

  const map = await readMap();

  let uploaded = 0;
  let skipped = 0;
  let failed = 0;

  // Processar cada ficheiro
  for (const filePath of mediaFiles) {
    const relativePath = getRelativeMediaPath(filePath);

    try {
      // Evitar uploads repetidos
      if (
        map[relativePath]?.url &&
        !FORCE
      ) {
        log(`Já migrado: ${relativePath}`);
        skipped++;
        continue;
      }

      const result = await uploadMedia(filePath);

      map[relativePath] = {
        url: result.secure_url,
        publicId: result.public_id,
        resourceType: result.resource_type,
        migratedAt: new Date().toISOString(),
      };

      uploaded++;

      log(`Concluído: ${relativePath}`);
    } catch (err) {
      failed++;

      error(
        `Falha ao enviar ${relativePath}: ${err.message}`
      );
    }
  }

  // Guardar URLs
  await saveMap(map);

  // Substituir referências locais
  const {
    changedFiles,
    totalReplacements,
  } = await replaceReferences(map);

  // Relatório final
  console.log("\n");
  console.log("========================================");
  console.log("         RESULTADO DA MIGRAÇÃO");
  console.log("========================================");

  console.log(`Ficheiros encontrados: ${mediaFiles.length}`);
  console.log(`Imagens: ${imageCount}`);
  console.log(`Vídeos: ${videoCount}`);

  console.log("----------------------------------------");

  console.log(`Uploads realizados: ${uploaded}`);
  console.log(`Ficheiros já migrados: ${skipped}`);
  console.log(`Uploads falhados: ${failed}`);

  console.log("----------------------------------------");

  console.log(`Ficheiros alterados: ${changedFiles}`);
  console.log(`Referências substituídas: ${totalReplacements}`);

  console.log("----------------------------------------");

  if (DRY_RUN) {
    console.log("SIMULAÇÃO CONCLUÍDA.");
    console.log("Nenhum upload ou ficheiro foi alterado.");
  } else {
    console.log("MIGRAÇÃO CONCLUÍDA.");
    console.log(`Mapa: ${MAP_FILE}`);
    console.log("Ficheiros originais preservados.");
    console.log("Nenhum backup .bak foi criado.");
  }

  console.log("========================================\n");

  if (failed > 0) {
    process.exitCode = 1;
  }
}

// ============================================
// INICIAR
// ============================================

main().catch((err) => {
  console.error("\nErro inesperado:", err.message);
  process.exitCode = 1;
});

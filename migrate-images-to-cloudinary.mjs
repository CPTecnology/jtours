
/**
 * CLOUDINARY MEDIA MIGRATOR
 *
 * Upload automático de imagens e vídeos da pasta public/
 * para o Cloudinary.
 *
 * Também substitui referências locais pelos URLs do Cloudinary
 * nos ficheiros do projeto.
 *
 * EXECUTAR:
 * node scripts/migrate-images-to-cloudinary.mjs
 *
 * SIMULAR SEM ALTERAR FICHEIROS:
 * node scripts/migrate-images-to-cloudinary.mjs --dry-run
 *
 * FORÇAR NOVOS UPLOADS:
 * node scripts/migrate-images-to-cloudinary.mjs --force
 *
 * IMPORTANTE:
 * - Os ficheiros originais não são apagados.
 * - Os ficheiros alterados recebem backups .bak.
 * - As credenciais ficam no .env.local.
 */

import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";

import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

// ============================================
// CONFIGURAÇÃO GERAL
// ============================================

const ROOT = process.cwd();

const PUBLIC_DIR = path.join(ROOT, "public");

const MAP_FILE = path.join(
  ROOT,
  "cloudinary-migration-map.json"
);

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
  "dist",
  "build",
  "coverage",
  ".turbo",
  ".vercel",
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

function fail(message) {
  console.error(`\nERRO: ${message}\n`);
  process.exit(1);
}

// ============================================
// CONFIGURAÇÃO CLOUDINARY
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
    fail(
      `Variáveis em falta no .env.local: ${missing.join(", ")}`
    );
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  log("Configuração Cloudinary validada.");
}

// ============================================
// PERCORRER DIRETÓRIOS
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
  const withoutExtension = relativePath.replace(
    /\.[^.]+$/,
    ""
  );

  return `site-assets/${withoutExtension}`;
}

// ============================================
// UPLOAD PARA CLOUDINARY
// ============================================

async function uploadMedia(filePath) {
  const relativePath = getRelativeMediaPath(filePath);

  const resourceType = getMediaType(filePath);

  const publicId = getPublicId(relativePath);

  if (!resourceType) {
    throw new Error("Tipo de ficheiro não suportado.");
  }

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

    return JSON.parse(content);
  } catch {
    return {};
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
}

// ============================================
// CONSTRUIR SUBSTITUIÇÕES
// ============================================

function buildReplacementPairs(map) {
  const pairs = [];

  for (const [localPath, info] of Object.entries(map)) {
    if (!info?.url) continue;

    const variants = [
      `/${localPath}`,
      `public/${localPath}`,
      localPath,
    ];

    for (const variant of variants) {
      pairs.push([variant, info.url]);
    }
  }

  return pairs.sort(
    (a, b) => b[0].length - a[0].length
  );
}

// ============================================
// SUBSTITUIR REFERÊNCIAS NOS FICHEIROS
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

    // Ignorar scripts, mapas e backups
    if (
      relativeFile.startsWith("scripts/") ||
      relativeFile === ".env.local" ||
      relativeFile === "cloudinary-migration-map.json" ||
      relativeFile.endsWith(".bak")
    ) {
      continue;
    }

    let original;

    try {
      original = await fs.readFile(
        filePath,
        "utf8"
      );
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

        updated = updated.replace(
          regex,
          cloudUrl
        );
      }
    }

    if (updated !== original) {
      changedFiles++;
      totalReplacements += count;

      log(
        `${relativeFile}: ${count} referências substituídas`
      );

      if (!DRY_RUN) {
        const backupPath = `${filePath}.bak`;

        // Criar backup apenas se ainda não existir
        try {
          await fs.access(backupPath);
        } catch {
          await fs.copyFile(
            filePath,
            backupPath
          );
        }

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
  log(`Projeto: ${ROOT}`);

  if (DRY_RUN) {
    warn("MODO SIMULAÇÃO ATIVADO.");
  }

  if (FORCE) {
    warn("MODO FORCE ATIVADO: novos uploads serão realizados.");
  }

  // Verificar pasta public
  try {
    await fs.access(PUBLIC_DIR);
  } catch {
    fail("Pasta public/ não encontrada.");
  }

  // Carregar variáveis de ambiente
  dotenv.config({
    path: path.join(ROOT, ".env.local"),
  });

  dotenv.config();

  validateConfig();

  // Encontrar imagens e vídeos
  const mediaFiles = await walk(
    PUBLIC_DIR,
    (file) => getMediaType(file) !== null
  );

  if (mediaFiles.length === 0) {
    fail("Nenhuma imagem ou vídeo encontrado em public/.");
  }

  const imageCount = mediaFiles.filter(
    (file) => getMediaType(file) === "image"
  ).length;

  const videoCount = mediaFiles.filter(
    (file) => getMediaType(file) === "video"
  ).length;

  log("------------------------------------");
  log(`Total de ficheiros: ${mediaFiles.length}`);
  log(`Imagens: ${imageCount}`);
  log(`Vídeos: ${videoCount}`);
  log("------------------------------------");

  const map = await readMap();

  let uploaded = 0;
  let skipped = 0;
  let failed = 0;

  // ==========================================
  // PROCESSAR FICHEIROS
  // ==========================================

  for (const filePath of mediaFiles) {
    const relativePath = getRelativeMediaPath(filePath);

    try {
      // Evitar uploads desnecessários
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

    } catch (error) {
      failed++;

      console.error(
        `Falha no ficheiro ${relativePath}:`,
        error?.message || error
      );
    }
  }

  // Guardar mapa
  await saveMap(map);

  // ==========================================
  // SUBSTITUIR REFERÊNCIAS
  // ==========================================

  const {
    changedFiles,
    totalReplacements,
  } = await replaceReferences(map);

  // ==========================================
  // RELATÓRIO FINAL
  // ==========================================

  console.log("\n");
  console.log("========================================");
  console.log("       RESULTADO DA MIGRAÇÃO");
  console.log("========================================");

  console.log(`Ficheiros encontrados: ${mediaFiles.length}`);
  console.log(`Imagens encontradas: ${imageCount}`);
  console.log(`Vídeos encontrados: ${videoCount}`);

  console.log(`Uploads realizados: ${uploaded}`);
  console.log(`Ficheiros já migrados: ${skipped}`);
  console.log(`Uploads falhados: ${failed}`);

  console.log(`Ficheiros alterados: ${changedFiles}`);
  console.log(`Referências substituídas: ${totalReplacements}`);

  console.log("----------------------------------------");

  if (DRY_RUN) {
    console.log("SIMULAÇÃO CONCLUÍDA.");
    console.log("Nenhum upload ou ficheiro foi alterado.");
  } else {
    console.log("MIGRAÇÃO CONCLUÍDA.");

    console.log(`Mapa de migração: ${MAP_FILE}`);

    console.log(
      "Backups: ficheiros com extensão .bak"
    );

    console.log(
      "Os ficheiros originais foram preservados."
    );
  }

  console.log("========================================\n");

  if (failed > 0) {
    process.exitCode = 2;
  }
}

// ============================================
// INICIAR
// ============================================

main().catch((error) => {
  console.error(
    "\nErro inesperado:",
    error
  );

  process.exit(1);
});

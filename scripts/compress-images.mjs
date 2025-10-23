import { promises as fs } from "fs";
import path from "path";
import sharp from "sharp";

const projectImagesDir = path.resolve("public/project-images");
const TARGET_WIDTH = 1600;
const QUALITY = 80;

async function isDirectory(p) {
  try {
    const stats = await fs.stat(p);
    return stats.isDirectory();
  } catch {
    return false;
  }
}

const SUPPORTED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".svg"]);

async function collectImageFiles(rootDir) {
  const entries = await fs.readdir(rootDir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectImageFiles(entryPath)));
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (SUPPORTED_EXTENSIONS.has(ext)) {
      files.push(entryPath);
    }
  }

  return files;
}

async function compressImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const isSvg = ext === ".svg";
  const targetPath = isSvg ? filePath.replace(/\.svg$/i, ".jpeg") : filePath;
  const tempPath = `${targetPath}.tmp`;
  const originalStats = await fs.stat(filePath);
  const relativePath = path.relative(projectImagesDir, targetPath);

  const image = sharp(filePath);
  const metadata = await image.metadata();

  const pipeline = image
    .resize({
      width: TARGET_WIDTH,
      withoutEnlargement: true,
    })
    .jpeg({
      quality: QUALITY,
      mozjpeg: true,
  });

  await pipeline.toFile(tempPath);
  await fs.rename(tempPath, targetPath);

  if (isSvg) {
    await fs.unlink(filePath);
  }

  return {
    path: relativePath,
    width: metadata.width ?? null,
    height: metadata.height ?? null,
    sizeBefore: originalStats.size,
    sizeAfter: (await fs.stat(targetPath)).size,
  };
}

async function main() {
  if (!(await isDirectory(projectImagesDir))) {
    console.error(`Directory not found: ${projectImagesDir}`);
    process.exit(1);
  }

  const files = await collectImageFiles(projectImagesDir);

  if (files.length === 0) {
    console.log("No images found to compress.");
    return;
  }

  console.log(`Compressing ${files.length} image(s)...`);
  for (const file of files) {
    const result = await compressImage(file);
    console.log(
      `✓ ${result.path} (${Math.round(result.sizeBefore / 1024)} kB → ${Math.round(result.sizeAfter / 1024)} kB)`
    );
  }

  console.log("Done.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

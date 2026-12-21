/**
 * One-time copy of the website's files into Cloudflare R2 (Dec 2026, Supabase storage blocked).
 * Uploads public/media-files/* as media/<name> and the brochure PDFs as documents/<name>, the same keys
 * Payload's S3 storage uses, so old /api/media/file links keep working. Files already in R2 are skipped.
 *
 *   R2_ENDPOINT=… R2_ACCESS_KEY_ID=… R2_SECRET_ACCESS_KEY=… node src/scripts/copy-to-r2.mjs [documents folder]
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";

const { R2_ENDPOINT, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET = "asktek" } = process.env;
if (!R2_ENDPOINT || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) throw new Error("Set R2_ENDPOINT, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY.");

const s3 = new S3Client({
  endpoint: R2_ENDPOINT,
  region: "auto",
  forcePathStyle: true,
  credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
});

const TYPES = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".gif": "image/gif", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".pdf": "application/pdf" };

async function exists(Key) {
  try {
    await s3.send(new HeadObjectCommand({ Bucket: R2_BUCKET, Key }));
    return true;
  } catch {
    return false;
  }
}

async function copyFolder(dir, prefix) {
  let sent = 0, skipped = 0;
  for (const name of (await readdir(dir)).filter((n) => !n.startsWith("."))) {
    const Key = `${prefix}/${name}`;
    if (await exists(Key)) { skipped++; continue; }
    const ContentType = TYPES[path.extname(name).toLowerCase()] || "application/octet-stream";
    await s3.send(new PutObjectCommand({ Bucket: R2_BUCKET, Key, Body: await readFile(path.join(dir, name)), ContentType }));
    sent++;
  }
  console.log(`${prefix}: ${sent} uploaded, ${skipped} already there`);
}

await copyFolder("public/media-files", "media");
if (process.argv[2]) await copyFolder(process.argv[2], "documents");

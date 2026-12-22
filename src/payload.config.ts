import path from "path";
import { fileURLToPath } from "url";
import { buildConfig, type CollectionConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { FixedToolbarFeature, TextStateFeature, lexicalEditor } from "@payloadcms/richtext-lexical";
import { TEXT_STATE } from "./lib/textStyles";
import { withLineBreaks } from "./cms/lineBreaks";
import { s3Storage } from "@payloadcms/storage-s3";
import { resendAdapter } from "@payloadcms/email-resend";
import sharp from "sharp";
import siteMedia from "./cms/siteMedia.json";

import { Users } from "./cms/collections/Users";
import { Media, Resumes } from "./cms/collections/Media";
import {
  Products, Solutions, Industries, Countries, Cities, CaseStudies, Clients, Categories, Posts, Glossary, Jobs, Legal, Redirects, Testimonials, Documents,
} from "./cms/collections/content";
import { Leads, Bookings, JobApplications } from "./cms/collections/leads";
import { HomePage, AboutPage, AIPage, CareersPage, PartnerPage, ContactPage, DemoPage, SiteSettings, Navigation } from "./cms/globals";
import { pathFor, globalPaths } from "./cms/paths";

/**
 * Images copied into public/media-files (Dec 2026, while Supabase storage was blocked) are served from there:
 * fast, and no storage downloads. Every other image (new uploads) is served from storage through /api/media/file.
 */
const siteMediaFiles = new Set<string>(siteMedia);
const mediaFileURL = ({ filename, prefix }: { filename: string; prefix?: string }) =>
  siteMediaFiles.has(filename)
    ? `/media-files/${encodeURIComponent(filename)}`
    : `/api/media/file/${encodeURIComponent(filename)}${prefix ? `?prefix=${encodeURIComponent(prefix)}` : ""}`;

/**
 * Self-hosted server (no S3 storage): uploads are saved on the server's disk under UPLOADS_DIR/<collection>,
 * outside the code folder, so code updates never touch them. Without UPLOADS_DIR they go to ./<collection>.
 */
const uploadsDir = process.env.UPLOADS_DIR;
const onDisk = (c: CollectionConfig): CollectionConfig =>
  uploadsDir && !process.env.S3_BUCKET && c.upload
    ? { ...c, upload: { ...(c.upload === true ? {} : c.upload), staticDir: path.join(uploadsDir, c.slug) } }
    : c;

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const envURL = (process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000").replace(/\/$/, "");
// On the live deployment, never point the CMS at localhost or a *.vercel.app address by mistake.
const serverURL =
  (process.env.VERCEL_ENV === "production" || process.env.CONTEXT === "production") && /localhost|127\.0\.0\.1|\.vercel\.app|\.netlify\.app/.test(envURL) ? "https://asktek.net" : envURL;
/** Addresses the CMS accepts signed-in requests from. Includes Vercel's own preview and production URLs, so editors can save from any of them. */
const vercelHosts = [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL].filter(Boolean).map((h) => `https://${h}`)
  // Netlify gives full URLs for the site, this deploy and its branch/preview.
  .concat([process.env.URL, process.env.DEPLOY_URL, process.env.DEPLOY_PRIME_URL].filter((u): u is string => !!u && u.startsWith("https://")));
const origins = Array.from(
  new Set([serverURL, serverURL.replace("://www.", "://"), "https://www.asktek.net", "https://asktek.net", ...vercelHosts, "http://localhost:3000"]),
);
/**
 * Every Netlify deploy has its own address (https://<deploy-id>--<site>.netlify.app), and Netlify does not always
 * pass it to the server at runtime. Accept this Netlify site's own addresses so editors can save from any deploy link.
 * Only this Netlify site can serve these addresses.
 */
const netlifySite = (process.env.SITE_NAME || "asktek").toLowerCase();
const netlifyOrigin = new RegExp(`^https://([a-z0-9-]+--)?${netlifySite.replace(/[^a-z0-9-]/g, "")}\\.netlify\\.app$`);
const csrf = Object.assign([...origins], {
  includes(this: string[], origin: string) {
    return Array.prototype.includes.call(this, origin) || netlifyOrigin.test(origin);
  },
});

if (process.env.NODE_ENV === "production" && !process.env.PAYLOAD_SECRET) {
  throw new Error("PAYLOAD_SECRET is not set. Add it in Vercel → Settings → Environment Variables.");
}

const previewSecret = process.env.PREVIEW_SECRET || "";
/**
 * Live preview opens on the same address the editor is using (the Netlify preview, localhost or the live
 * domain). The site only allows itself in a frame, and before go-live serverURL can point at the old website.
 */
const originOf = (req?: { headers?: Headers }) => {
  const h = req?.headers;
  const host = h?.get("x-forwarded-host")?.split(",")[0].trim() || h?.get("host");
  if (!host || !/^[a-z0-9.-]+(:\d+)?$/i.test(host)) return serverURL;
  const proto = h?.get("x-forwarded-proto")?.split(",")[0].trim() || (/^(localhost|127\.0\.0\.1)(:|$)/.test(host) ? "http" : "https");
  return `${proto}://${host}`;
};
const previewUrl = (p: string | null, req?: { headers?: Headers }) =>
  `${originOf(req)}/next/preview?path=${encodeURIComponent(p || "/")}&secret=${encodeURIComponent(previewSecret)}`;

const draftCollections = ["testimonials", "products", "solutions", "industries", "countries", "cities", "case-studies", "posts", "glossary", "jobs", "legal"];

export default buildConfig({
  serverURL,
  secret: process.env.PAYLOAD_SECRET || "dev-only-secret-change-me",
  telemetry: false,
  graphQL: { disable: true },
  cors: origins,
  csrf,
  admin: {
    user: Users.slug,
    theme: "light",
    avatar: "default",
    meta: {
      titleSuffix: " · ASK Technology CMS",
      robots: "noindex, nofollow",
      icons: [{ rel: "icon", type: "image/svg+xml", url: "/icon.svg" }],
    },
    importMap: { baseDir: path.resolve(dirname) },
    components: {
      graphics: { Logo: "/cms/admin/Logo#Logo", Icon: "/cms/admin/Logo#Icon" },
      beforeLogin: ["/cms/admin/LoginExtras#BeforeLogin"],
      afterLogin: ["/cms/admin/LoginExtras#AfterLogin"],
      views: { dashboard: { Component: "/cms/admin/Dashboard#Dashboard" } },
      beforeNavLinks: ["/cms/admin/NavExtras#NavHeader"],
      providers: ["/cms/admin/PoweredBy#PoweredBy", "/cms/admin/Help#Help", "/cms/admin/SavingIndicator#SavingIndicator"],
      logout: { Button: "/cms/admin/NavExtras#SignOut" },
    },
    livePreview: {
      url: ({ data, collectionConfig, globalConfig, req }) =>
        previewUrl(collectionConfig ? pathFor(collectionConfig.slug, data as Record<string, unknown>) : globalConfig ? globalPaths[globalConfig.slug] ?? "/" : "/", req),
      collections: draftCollections,
      globals: Object.keys(globalPaths),
      breakpoints: [
        { label: "Phone", name: "phone", width: 390, height: 844 },
        { label: "Tablet", name: "tablet", width: 820, height: 1180 },
        { label: "Laptop", name: "laptop", width: 1440, height: 900 },
      ],
    },
  },
  collections: [
    // Website content
    ...[Products, Solutions, Industries, Countries, Cities, CaseStudies, Clients, Testimonials, Posts, Categories, Glossary, Jobs, Legal].map(withLineBreaks),
    // Leads (private)
    Leads, Bookings, JobApplications, onDisk(Resumes),
    // Settings
    onDisk(Media), onDisk(Documents), Redirects, Users,
  ],
  globals: [HomePage, AboutPage, AIPage, CareersPage, PartnerPage, ContactPage, DemoPage, SiteSettings, Navigation].map(withLineBreaks),
  // Rich text (Articles, Legal pages) edits like Word: a toolbar always on top with bold, italic, underline,
  // headings, lists, links, alignment (left, centre, right, justify), and text size, font and colour.
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [...defaultFeatures, FixedToolbarFeature(), TextStateFeature({ state: TEXT_STATE as never })],
  }),
  // Scheduled publishing (Articles, Customer stories). The schedule is kept in the database; netlify/functions/run-scheduled.mts
  // calls /api/payload-jobs/run every 5 minutes with CRON_SECRET, and a signed-in editor may also run it.
  jobs: {
    access: {
      run: ({ req }) => {
        const secret = process.env.CRON_SECRET;
        if (secret && req.headers.get("authorization") === `Bearer ${secret}`) return true;
        return Boolean(req.user);
      },
    },
  },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI || "", max: Number(process.env.DATABASE_POOL_MAX || 5) },
    // Schema changes only through reviewed migrations (npm run migrate:create, npm run migrate).
    push: process.env.DB_PUSH === "true",
    migrationDir: path.resolve(dirname, "cms/migrations"),
  }),
  sharp,
  upload: { limits: { fileSize: 8_000_000 } },
  email: process.env.RESEND_API_KEY
    ? resendAdapter({
        apiKey: process.env.RESEND_API_KEY,
        defaultFromAddress: (process.env.EMAIL_FROM || "noreply@asktek.net").replace(/^.*<|>$/g, ""),
        defaultFromName: "ASK Technology",
      })
    : undefined,
  plugins: process.env.S3_BUCKET
    ? [
        s3Storage({
          collections: {
            media: { prefix: "media", generateFileURL: mediaFileURL },
            documents: { prefix: "documents" },
            resumes: { prefix: "private/resumes" },
          },
          bucket: process.env.S3_BUCKET,
          config: {
            endpoint: process.env.S3_ENDPOINT,
            region: process.env.S3_REGION || "ap-south-1",
            forcePathStyle: true,
            credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID || "", secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "" },
          },
        }),
      ]
    : [],
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
});

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "home_page_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "_home_page_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "products" ADD COLUMN "logo_id" integer;
  ALTER TABLE "_products_v" ADD COLUMN "version_logo_id" integer;
  ALTER TABLE "testimonials" ADD COLUMN "video_url" varchar;
  ALTER TABLE "_testimonials_v" ADD COLUMN "version_video_url" varchar;
  ALTER TABLE "home_page_across" ADD COLUMN "headline" varchar;
  ALTER TABLE "home_page_across" ADD COLUMN "tag" varchar;
  ALTER TABLE "home_page" ADD COLUMN "testimonials_title" varchar;
  ALTER TABLE "home_page" ADD COLUMN "testimonials_link_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "testimonials_link_url" varchar;
  ALTER TABLE "_home_page_v_version_across" ADD COLUMN "headline" varchar;
  ALTER TABLE "_home_page_v_version_across" ADD COLUMN "tag" varchar;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_testimonials_title" varchar;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_testimonials_link_label" varchar;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_testimonials_link_url" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "product_brochure_file_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "product_brochure_file_url" varchar;
  ALTER TABLE "home_page_stats" ADD CONSTRAINT "home_page_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_page_v_version_stats" ADD CONSTRAINT "_home_page_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_page_stats_order_idx" ON "home_page_stats" USING btree ("_order");
  CREATE INDEX "home_page_stats_parent_id_idx" ON "home_page_stats" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_stats_order_idx" ON "_home_page_v_version_stats" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_stats_parent_id_idx" ON "_home_page_v_version_stats" USING btree ("_parent_id");
  ALTER TABLE "products" ADD CONSTRAINT "products_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_product_brochure_file_id_documents_id_fk" FOREIGN KEY ("product_brochure_file_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "products_logo_idx" ON "products" USING btree ("logo_id");
  CREATE INDEX "_products_v_version_version_logo_idx" ON "_products_v" USING btree ("version_logo_id");
  CREATE INDEX "site_settings_product_brochure_product_brochure_file_idx" ON "site_settings" USING btree ("product_brochure_file_id");`)

  // The home page numbers used to be edited only in Site settings. Copy them to the new Home page field
  // (the live page and its latest version, which the CMS opens) so editors find the current numbers there.
  await db.execute(sql`
  INSERT INTO "home_page_stats" ("_order", "_parent_id", "id", "value", "label")
  SELECT s."_order", h."id", s."id", s."value", s."label"
  FROM "site_settings_stats" s CROSS JOIN (SELECT "id" FROM "home_page" ORDER BY "id" LIMIT 1) h;

  INSERT INTO "_home_page_v_version_stats" ("_order", "_parent_id", "value", "label", "_uuid")
  SELECT s."_order", v."id", s."value", s."label", s."id"
  FROM "site_settings_stats" s CROSS JOIN (SELECT "id" FROM "_home_page_v" WHERE "latest" = true ORDER BY "updated_at" DESC LIMIT 1) v;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_page_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_page_v_version_stats" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "home_page_stats" CASCADE;
  DROP TABLE "_home_page_v_version_stats" CASCADE;
  ALTER TABLE "products" DROP CONSTRAINT "products_logo_id_media_id_fk";
  
  ALTER TABLE "_products_v" DROP CONSTRAINT "_products_v_version_logo_id_media_id_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_product_brochure_file_id_documents_id_fk";
  
  DROP INDEX "products_logo_idx";
  DROP INDEX "_products_v_version_version_logo_idx";
  DROP INDEX "site_settings_product_brochure_product_brochure_file_idx";
  ALTER TABLE "products" DROP COLUMN "logo_id";
  ALTER TABLE "_products_v" DROP COLUMN "version_logo_id";
  ALTER TABLE "testimonials" DROP COLUMN "video_url";
  ALTER TABLE "_testimonials_v" DROP COLUMN "version_video_url";
  ALTER TABLE "home_page_across" DROP COLUMN "headline";
  ALTER TABLE "home_page_across" DROP COLUMN "tag";
  ALTER TABLE "home_page" DROP COLUMN "testimonials_title";
  ALTER TABLE "home_page" DROP COLUMN "testimonials_link_label";
  ALTER TABLE "home_page" DROP COLUMN "testimonials_link_url";
  ALTER TABLE "_home_page_v_version_across" DROP COLUMN "headline";
  ALTER TABLE "_home_page_v_version_across" DROP COLUMN "tag";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_testimonials_title";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_testimonials_link_label";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_testimonials_link_url";
  ALTER TABLE "site_settings" DROP COLUMN "product_brochure_file_id";
  ALTER TABLE "site_settings" DROP COLUMN "product_brochure_file_url";`)
}

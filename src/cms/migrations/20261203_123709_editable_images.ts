import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "products_key_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "_products_v_version_key_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  ALTER TABLE "products_features" ADD COLUMN "image_id" integer;
  ALTER TABLE "products_benefits" ADD COLUMN "image_id" integer;
  ALTER TABLE "products" ADD COLUMN "brochure_id" integer;
  ALTER TABLE "products" ADD COLUMN "brochure_url" varchar;
  ALTER TABLE "_products_v_version_features" ADD COLUMN "image_id" integer;
  ALTER TABLE "_products_v_version_benefits" ADD COLUMN "image_id" integer;
  ALTER TABLE "_products_v" ADD COLUMN "version_brochure_id" integer;
  ALTER TABLE "_products_v" ADD COLUMN "version_brochure_url" varchar;
  ALTER TABLE "home_page" ADD COLUMN "hero_video_id" integer;
  ALTER TABLE "home_page" ADD COLUMN "hero_poster_id" integer;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_hero_video_id" integer;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_hero_poster_id" integer;
  ALTER TABLE "demo_page" ADD COLUMN "product_form_image_id" integer;
  ALTER TABLE "_demo_page_v" ADD COLUMN "version_product_form_image_id" integer;
  ALTER TABLE "navigation" ADD COLUMN "menu_image_id" integer;
  ALTER TABLE "products_key_features" ADD CONSTRAINT "products_key_features_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_key_features" ADD CONSTRAINT "products_key_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_key_features" ADD CONSTRAINT "_products_v_version_key_features_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_key_features" ADD CONSTRAINT "_products_v_version_key_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_key_features_order_idx" ON "products_key_features" USING btree ("_order");
  CREATE INDEX "products_key_features_parent_id_idx" ON "products_key_features" USING btree ("_parent_id");
  CREATE INDEX "products_key_features_image_idx" ON "products_key_features" USING btree ("image_id");
  CREATE INDEX "_products_v_version_key_features_order_idx" ON "_products_v_version_key_features" USING btree ("_order");
  CREATE INDEX "_products_v_version_key_features_parent_id_idx" ON "_products_v_version_key_features" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_key_features_image_idx" ON "_products_v_version_key_features" USING btree ("image_id");
  ALTER TABLE "products_features" ADD CONSTRAINT "products_features_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_benefits" ADD CONSTRAINT "products_benefits_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_brochure_id_documents_id_fk" FOREIGN KEY ("brochure_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_features" ADD CONSTRAINT "_products_v_version_features_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_benefits" ADD CONSTRAINT "_products_v_version_benefits_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_brochure_id_documents_id_fk" FOREIGN KEY ("version_brochure_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page" ADD CONSTRAINT "home_page_hero_video_id_media_id_fk" FOREIGN KEY ("hero_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page" ADD CONSTRAINT "home_page_hero_poster_id_media_id_fk" FOREIGN KEY ("hero_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_page_v" ADD CONSTRAINT "_home_page_v_version_hero_video_id_media_id_fk" FOREIGN KEY ("version_hero_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_page_v" ADD CONSTRAINT "_home_page_v_version_hero_poster_id_media_id_fk" FOREIGN KEY ("version_hero_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "demo_page" ADD CONSTRAINT "demo_page_product_form_image_id_media_id_fk" FOREIGN KEY ("product_form_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_demo_page_v" ADD CONSTRAINT "_demo_page_v_version_product_form_image_id_media_id_fk" FOREIGN KEY ("version_product_form_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation" ADD CONSTRAINT "navigation_menu_image_id_media_id_fk" FOREIGN KEY ("menu_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "products_features_image_idx" ON "products_features" USING btree ("image_id");
  CREATE INDEX "products_benefits_image_idx" ON "products_benefits" USING btree ("image_id");
  CREATE INDEX "products_brochure_idx" ON "products" USING btree ("brochure_id");
  CREATE INDEX "_products_v_version_features_image_idx" ON "_products_v_version_features" USING btree ("image_id");
  CREATE INDEX "_products_v_version_benefits_image_idx" ON "_products_v_version_benefits" USING btree ("image_id");
  CREATE INDEX "_products_v_version_version_brochure_idx" ON "_products_v" USING btree ("version_brochure_id");
  CREATE INDEX "home_page_hero_video_idx" ON "home_page" USING btree ("hero_video_id");
  CREATE INDEX "home_page_hero_poster_idx" ON "home_page" USING btree ("hero_poster_id");
  CREATE INDEX "_home_page_v_version_version_hero_video_idx" ON "_home_page_v" USING btree ("version_hero_video_id");
  CREATE INDEX "_home_page_v_version_version_hero_poster_idx" ON "_home_page_v" USING btree ("version_hero_poster_id");
  CREATE INDEX "demo_page_product_form_image_idx" ON "demo_page" USING btree ("product_form_image_id");
  CREATE INDEX "_demo_page_v_version_version_product_form_image_idx" ON "_demo_page_v" USING btree ("version_product_form_image_id");
  CREATE INDEX "navigation_menu_image_idx" ON "navigation" USING btree ("menu_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products_key_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_key_features" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "products_key_features" CASCADE;
  DROP TABLE "_products_v_version_key_features" CASCADE;
  ALTER TABLE "products_features" DROP CONSTRAINT "products_features_image_id_media_id_fk";
  
  ALTER TABLE "products_benefits" DROP CONSTRAINT "products_benefits_image_id_media_id_fk";
  
  ALTER TABLE "products" DROP CONSTRAINT "products_brochure_id_documents_id_fk";
  
  ALTER TABLE "_products_v_version_features" DROP CONSTRAINT "_products_v_version_features_image_id_media_id_fk";
  
  ALTER TABLE "_products_v_version_benefits" DROP CONSTRAINT "_products_v_version_benefits_image_id_media_id_fk";
  
  ALTER TABLE "_products_v" DROP CONSTRAINT "_products_v_version_brochure_id_documents_id_fk";
  
  ALTER TABLE "home_page" DROP CONSTRAINT "home_page_hero_video_id_media_id_fk";
  
  ALTER TABLE "home_page" DROP CONSTRAINT "home_page_hero_poster_id_media_id_fk";
  
  ALTER TABLE "_home_page_v" DROP CONSTRAINT "_home_page_v_version_hero_video_id_media_id_fk";
  
  ALTER TABLE "_home_page_v" DROP CONSTRAINT "_home_page_v_version_hero_poster_id_media_id_fk";
  
  ALTER TABLE "demo_page" DROP CONSTRAINT "demo_page_product_form_image_id_media_id_fk";
  
  ALTER TABLE "_demo_page_v" DROP CONSTRAINT "_demo_page_v_version_product_form_image_id_media_id_fk";
  
  ALTER TABLE "navigation" DROP CONSTRAINT "navigation_menu_image_id_media_id_fk";
  
  DROP INDEX "products_features_image_idx";
  DROP INDEX "products_benefits_image_idx";
  DROP INDEX "products_brochure_idx";
  DROP INDEX "_products_v_version_features_image_idx";
  DROP INDEX "_products_v_version_benefits_image_idx";
  DROP INDEX "_products_v_version_version_brochure_idx";
  DROP INDEX "home_page_hero_video_idx";
  DROP INDEX "home_page_hero_poster_idx";
  DROP INDEX "_home_page_v_version_version_hero_video_idx";
  DROP INDEX "_home_page_v_version_version_hero_poster_idx";
  DROP INDEX "demo_page_product_form_image_idx";
  DROP INDEX "_demo_page_v_version_version_product_form_image_idx";
  DROP INDEX "navigation_menu_image_idx";
  ALTER TABLE "products_features" DROP COLUMN "image_id";
  ALTER TABLE "products_benefits" DROP COLUMN "image_id";
  ALTER TABLE "products" DROP COLUMN "brochure_id";
  ALTER TABLE "products" DROP COLUMN "brochure_url";
  ALTER TABLE "_products_v_version_features" DROP COLUMN "image_id";
  ALTER TABLE "_products_v_version_benefits" DROP COLUMN "image_id";
  ALTER TABLE "_products_v" DROP COLUMN "version_brochure_id";
  ALTER TABLE "_products_v" DROP COLUMN "version_brochure_url";
  ALTER TABLE "home_page" DROP COLUMN "hero_video_id";
  ALTER TABLE "home_page" DROP COLUMN "hero_poster_id";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_hero_video_id";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_hero_poster_id";
  ALTER TABLE "demo_page" DROP COLUMN "product_form_image_id";
  ALTER TABLE "_demo_page_v" DROP COLUMN "version_product_form_image_id";
  ALTER TABLE "navigation" DROP COLUMN "menu_image_id";`)
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "testimonials" ADD COLUMN "show_video" boolean DEFAULT false;
  ALTER TABLE "_testimonials_v" ADD COLUMN "version_show_video" boolean DEFAULT false;
  ALTER TABLE "home_page" ADD COLUMN "testimonials_link_show" boolean DEFAULT false;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_testimonials_link_show" boolean DEFAULT false;`)

  // Quotes that already have their own YouTube video keep their Watch video button.
  await db.execute(sql`
  UPDATE "testimonials" SET "show_video" = true WHERE COALESCE(TRIM("video_url"), '') <> '';
  UPDATE "_testimonials_v" SET "version_show_video" = true WHERE COALESCE(TRIM("version_video_url"), '') <> '';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "testimonials" DROP COLUMN "show_video";
  ALTER TABLE "_testimonials_v" DROP COLUMN "version_show_video";
  ALTER TABLE "home_page" DROP COLUMN "testimonials_link_show";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_testimonials_link_show";`)
}

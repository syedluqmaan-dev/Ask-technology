import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products" ADD COLUMN "hero_accent" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_hero_accent" varchar;`)

  // Product page headings in the home hero style: the product name, a dash, then the sentence with its gradient words.
  // Set on the live product and on its latest version (the one the CMS opens).
  await db.execute(sql`
  WITH h(slug, title, accent) AS (VALUES
    ('garment-erp-knit-woven', 'Target 360 ERP – ERP for Textile & Garment Industries', 'Textile & Garment Industries'),
    ('buying-house-management', 'Target BMS – Buying House Management Solutions', 'Buying House Management'),
    ('garment-inspection-software', 'Target Inspection On Go – Quality Checks That Move With You', 'Move With You'),
    ('garment-erp-brands', 'Target 360 Brands – Garment Sampling, from Sample Brief to Buyer Delivery', 'Garment Sampling'),
    ('operation-bulletin-quick-ob', 'Quick OB – Revolutionizing Operation Bulletin', 'Operation Bulletin'),
    ('target-360-hrms', 'Target 360 HRMS – HR & Payroll Solutions', 'HR & Payroll')
  )
  UPDATE "products" p SET "hero_title" = h.title, "hero_accent" = h.accent FROM h WHERE p."slug" = h.slug;

  WITH h(slug, title, accent) AS (VALUES
    ('garment-erp-knit-woven', 'Target 360 ERP – ERP for Textile & Garment Industries', 'Textile & Garment Industries'),
    ('buying-house-management', 'Target BMS – Buying House Management Solutions', 'Buying House Management'),
    ('garment-inspection-software', 'Target Inspection On Go – Quality Checks That Move With You', 'Move With You'),
    ('garment-erp-brands', 'Target 360 Brands – Garment Sampling, from Sample Brief to Buyer Delivery', 'Garment Sampling'),
    ('operation-bulletin-quick-ob', 'Quick OB – Revolutionizing Operation Bulletin', 'Operation Bulletin'),
    ('target-360-hrms', 'Target 360 HRMS – HR & Payroll Solutions', 'HR & Payroll')
  )
  UPDATE "_products_v" v SET "version_hero_title" = h.title, "version_hero_accent" = h.accent
  FROM h, "products" p WHERE p."slug" = h.slug AND v."parent_id" = p."id" AND v."latest" = true;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products" DROP COLUMN "hero_accent";
  ALTER TABLE "_products_v" DROP COLUMN "version_hero_accent";`)
}

import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "about_page_sections_paragraphs" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "text" varchar
  );

  CREATE TABLE "_about_page_v_version_sections_paragraphs" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "text" varchar,
    "_uuid" varchar
  );

  ALTER TABLE "about_page_sections_paragraphs" ADD CONSTRAINT "about_page_sections_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_sections_paragraphs" ADD CONSTRAINT "_about_page_v_version_sections_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v_version_sections"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "about_page_sections_paragraphs_order_idx" ON "about_page_sections_paragraphs" USING btree ("_order");
  CREATE INDEX "about_page_sections_paragraphs_parent_id_idx" ON "about_page_sections_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_sections_paragraphs_order_idx" ON "_about_page_v_version_sections_paragraphs" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_sections_paragraphs_parent_id_idx" ON "_about_page_v_version_sections_paragraphs" USING btree ("_parent_id");

  -- Keep a single line break within a paragraph; split only at blank lines.
  INSERT INTO "about_page_sections_paragraphs" ("_order", "_parent_id", "id", "text")
  SELECT
    row_number() OVER (PARTITION BY section.id ORDER BY paragraph.position)::integer,
    section.id,
    substr(md5(section.id || ':paragraph:' || paragraph.position::text), 1, 24),
    paragraph.value
  FROM "about_page_sections" AS section
  CROSS JOIN LATERAL regexp_split_to_table(section.body, '\\r?\\n(?:[\\t ]*\\r?\\n)+')
    WITH ORDINALITY AS paragraph(value, position)
  WHERE btrim(paragraph.value) <> '';

  -- Convert every saved version too, preserving draft/published state and history.
  INSERT INTO "_about_page_v_version_sections_paragraphs" ("_order", "_parent_id", "text", "_uuid")
  SELECT
    row_number() OVER (PARTITION BY section.id ORDER BY paragraph.position)::integer,
    section.id,
    paragraph.value,
    substr(md5(coalesce(section._uuid, section.id::text) || ':paragraph:' || paragraph.position::text), 1, 24)
  FROM "_about_page_v_version_sections" AS section
  CROSS JOIN LATERAL regexp_split_to_table(section.body, '\\r?\\n(?:[\\t ]*\\r?\\n)+')
    WITH ORDINALITY AS paragraph(value, position)
  WHERE btrim(paragraph.value) <> '';

  ALTER TABLE "about_page_sections" DROP COLUMN "body";
  ALTER TABLE "_about_page_v_version_sections" DROP COLUMN "body";`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "about_page_sections" ADD COLUMN "body" varchar;
    ALTER TABLE "_about_page_v_version_sections" ADD COLUMN "body" varchar;

    UPDATE "about_page_sections" AS section
    SET body = (
      SELECT string_agg(paragraph.text, E'\\n\\n' ORDER BY paragraph._order)
      FROM "about_page_sections_paragraphs" AS paragraph
      WHERE paragraph._parent_id = section.id
    );
    UPDATE "_about_page_v_version_sections" AS section
    SET body = (
      SELECT string_agg(paragraph.text, E'\\n\\n' ORDER BY paragraph._order)
      FROM "_about_page_v_version_sections_paragraphs" AS paragraph
      WHERE paragraph._parent_id = section.id
    );

    DROP TABLE "about_page_sections_paragraphs" CASCADE;
    DROP TABLE "_about_page_v_version_sections_paragraphs" CASCADE;
  `)
}

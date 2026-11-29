import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_login_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__login_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_signup_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__signup_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "login_page" (
    "id" serial PRIMARY KEY NOT NULL,
    "metadata_title" varchar,
    "metadata_description" varchar,
    "navigation_home_label" varchar,
    "navigation_account_prompt" varchar,
    "navigation_account_link_label" varchar,
    "form_heading" varchar,
    "form_email_label" varchar,
    "form_email_placeholder" varchar,
    "form_password_label" varchar,
    "form_password_placeholder" varchar,
    "form_submit_label" varchar,
    "_status" "enum_login_page_status" DEFAULT 'draft',
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "_login_page_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "version_metadata_title" varchar,
    "version_metadata_description" varchar,
    "version_navigation_home_label" varchar,
    "version_navigation_account_prompt" varchar,
    "version_navigation_account_link_label" varchar,
    "version_form_heading" varchar,
    "version_form_email_label" varchar,
    "version_form_email_placeholder" varchar,
    "version_form_password_label" varchar,
    "version_form_password_placeholder" varchar,
    "version_form_submit_label" varchar,
    "version__status" "enum__login_page_v_version_status" DEFAULT 'draft',
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "latest" boolean
  );

  CREATE TABLE "signup_page" (
    "id" serial PRIMARY KEY NOT NULL,
    "metadata_title" varchar,
    "metadata_description" varchar,
    "navigation_home_label" varchar,
    "navigation_account_prompt" varchar,
    "navigation_account_link_label" varchar,
    "form_heading" varchar,
    "form_name_label" varchar,
    "form_name_placeholder" varchar,
    "form_email_label" varchar,
    "form_email_placeholder" varchar,
    "form_password_label" varchar,
    "form_password_placeholder" varchar,
    "form_submit_label" varchar,
    "_status" "enum_signup_page_status" DEFAULT 'draft',
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "_signup_page_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "version_metadata_title" varchar,
    "version_metadata_description" varchar,
    "version_navigation_home_label" varchar,
    "version_navigation_account_prompt" varchar,
    "version_navigation_account_link_label" varchar,
    "version_form_heading" varchar,
    "version_form_name_label" varchar,
    "version_form_name_placeholder" varchar,
    "version_form_email_label" varchar,
    "version_form_email_placeholder" varchar,
    "version_form_password_label" varchar,
    "version_form_password_placeholder" varchar,
    "version_form_submit_label" varchar,
    "version__status" "enum__signup_page_v_version_status" DEFAULT 'draft',
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "latest" boolean
  );

  CREATE INDEX "login_page__status_idx" ON "login_page" USING btree ("_status");
  CREATE INDEX "_login_page_v_version_version__status_idx" ON "_login_page_v" USING btree ("version__status");
  CREATE INDEX "_login_page_v_created_at_idx" ON "_login_page_v" USING btree ("created_at");
  CREATE INDEX "_login_page_v_updated_at_idx" ON "_login_page_v" USING btree ("updated_at");
  CREATE INDEX "_login_page_v_latest_idx" ON "_login_page_v" USING btree ("latest");
  CREATE INDEX "signup_page__status_idx" ON "signup_page" USING btree ("_status");
  CREATE INDEX "_signup_page_v_version_version__status_idx" ON "_signup_page_v" USING btree ("version__status");
  CREATE INDEX "_signup_page_v_created_at_idx" ON "_signup_page_v" USING btree ("created_at");
  CREATE INDEX "_signup_page_v_updated_at_idx" ON "_signup_page_v" USING btree ("updated_at");
  CREATE INDEX "_signup_page_v_latest_idx" ON "_signup_page_v" USING btree ("latest");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "login_page" CASCADE;
  DROP TABLE "_login_page_v" CASCADE;
  DROP TABLE "signup_page" CASCADE;
  DROP TABLE "_signup_page_v" CASCADE;
  DROP TYPE "public"."enum_login_page_status";
  DROP TYPE "public"."enum__login_page_v_version_status";
  DROP TYPE "public"."enum_signup_page_status";
  DROP TYPE "public"."enum__signup_page_v_version_status";`)
}

import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "login_page" ADD COLUMN IF NOT EXISTS "form_email_required_message" varchar;
  ALTER TABLE "login_page" ADD COLUMN IF NOT EXISTS "form_invalid_email_message" varchar;
  ALTER TABLE "login_page" ADD COLUMN IF NOT EXISTS "form_password_required_message" varchar;
  ALTER TABLE "_login_page_v" ADD COLUMN IF NOT EXISTS "version_form_email_required_message" varchar;
  ALTER TABLE "_login_page_v" ADD COLUMN IF NOT EXISTS "version_form_invalid_email_message" varchar;
  ALTER TABLE "_login_page_v" ADD COLUMN IF NOT EXISTS "version_form_password_required_message" varchar;
  ALTER TABLE "signup_page" ADD COLUMN IF NOT EXISTS "form_name_required_message" varchar;
  ALTER TABLE "signup_page" ADD COLUMN IF NOT EXISTS "form_email_required_message" varchar;
  ALTER TABLE "signup_page" ADD COLUMN IF NOT EXISTS "form_invalid_email_message" varchar;
  ALTER TABLE "signup_page" ADD COLUMN IF NOT EXISTS "form_password_required_message" varchar;
  ALTER TABLE "signup_page" ADD COLUMN IF NOT EXISTS "form_password_min_length_message" varchar;
  ALTER TABLE "_signup_page_v" ADD COLUMN IF NOT EXISTS "version_form_name_required_message" varchar;
  ALTER TABLE "_signup_page_v" ADD COLUMN IF NOT EXISTS "version_form_email_required_message" varchar;
  ALTER TABLE "_signup_page_v" ADD COLUMN IF NOT EXISTS "version_form_invalid_email_message" varchar;
  ALTER TABLE "_signup_page_v" ADD COLUMN IF NOT EXISTS "version_form_password_required_message" varchar;
  ALTER TABLE "_signup_page_v" ADD COLUMN IF NOT EXISTS "version_form_password_min_length_message" varchar;

  -- Preserve authored copy, publication status, timestamps, and version history.
  UPDATE "login_page" SET
    "form_email_required_message" = COALESCE("form_email_required_message", 'Please enter your email address.'),
    "form_invalid_email_message" = COALESCE("form_invalid_email_message", 'Please enter a valid email address.'),
    "form_password_required_message" = COALESCE("form_password_required_message", 'Please enter your password.')
  WHERE "form_email_required_message" IS NULL OR "form_invalid_email_message" IS NULL OR "form_password_required_message" IS NULL;

  UPDATE "_login_page_v" SET
    "version_form_email_required_message" = COALESCE("version_form_email_required_message", 'Please enter your email address.'),
    "version_form_invalid_email_message" = COALESCE("version_form_invalid_email_message", 'Please enter a valid email address.'),
    "version_form_password_required_message" = COALESCE("version_form_password_required_message", 'Please enter your password.')
  WHERE "version_form_email_required_message" IS NULL OR "version_form_invalid_email_message" IS NULL OR "version_form_password_required_message" IS NULL;

  UPDATE "signup_page" SET
    "form_name_required_message" = COALESCE("form_name_required_message", 'Please enter your name.'),
    "form_email_required_message" = COALESCE("form_email_required_message", 'Please enter your email address.'),
    "form_invalid_email_message" = COALESCE("form_invalid_email_message", 'Please enter a valid email address.'),
    "form_password_required_message" = COALESCE("form_password_required_message", 'Please enter your password.'),
    "form_password_min_length_message" = COALESCE("form_password_min_length_message", 'Use at least 8 characters for your password.')
  WHERE "form_name_required_message" IS NULL OR "form_email_required_message" IS NULL OR "form_invalid_email_message" IS NULL OR "form_password_required_message" IS NULL OR "form_password_min_length_message" IS NULL;

  UPDATE "_signup_page_v" SET
    "version_form_name_required_message" = COALESCE("version_form_name_required_message", 'Please enter your name.'),
    "version_form_email_required_message" = COALESCE("version_form_email_required_message", 'Please enter your email address.'),
    "version_form_invalid_email_message" = COALESCE("version_form_invalid_email_message", 'Please enter a valid email address.'),
    "version_form_password_required_message" = COALESCE("version_form_password_required_message", 'Please enter your password.'),
    "version_form_password_min_length_message" = COALESCE("version_form_password_min_length_message", 'Use at least 8 characters for your password.')
  WHERE "version_form_name_required_message" IS NULL OR "version_form_email_required_message" IS NULL OR "version_form_invalid_email_message" IS NULL OR "version_form_password_required_message" IS NULL OR "version_form_password_min_length_message" IS NULL;
`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "login_page" DROP COLUMN "form_email_required_message";
  ALTER TABLE "login_page" DROP COLUMN "form_invalid_email_message";
  ALTER TABLE "login_page" DROP COLUMN "form_password_required_message";
  ALTER TABLE "_login_page_v" DROP COLUMN "version_form_email_required_message";
  ALTER TABLE "_login_page_v" DROP COLUMN "version_form_invalid_email_message";
  ALTER TABLE "_login_page_v" DROP COLUMN "version_form_password_required_message";
  ALTER TABLE "signup_page" DROP COLUMN "form_name_required_message";
  ALTER TABLE "signup_page" DROP COLUMN "form_email_required_message";
  ALTER TABLE "signup_page" DROP COLUMN "form_invalid_email_message";
  ALTER TABLE "signup_page" DROP COLUMN "form_password_required_message";
  ALTER TABLE "signup_page" DROP COLUMN "form_password_min_length_message";
  ALTER TABLE "_signup_page_v" DROP COLUMN "version_form_name_required_message";
  ALTER TABLE "_signup_page_v" DROP COLUMN "version_form_email_required_message";
  ALTER TABLE "_signup_page_v" DROP COLUMN "version_form_invalid_email_message";
  ALTER TABLE "_signup_page_v" DROP COLUMN "version_form_password_required_message";
  ALTER TABLE "_signup_page_v" DROP COLUMN "version_form_password_min_length_message";`)
}

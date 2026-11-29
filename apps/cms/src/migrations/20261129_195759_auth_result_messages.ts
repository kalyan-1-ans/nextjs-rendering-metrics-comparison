import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "login_page" ADD COLUMN IF NOT EXISTS "form_invalid_credentials_message" varchar;
  ALTER TABLE "login_page" ADD COLUMN IF NOT EXISTS "form_error_message" varchar;
  ALTER TABLE "_login_page_v" ADD COLUMN IF NOT EXISTS "version_form_invalid_credentials_message" varchar;
  ALTER TABLE "_login_page_v" ADD COLUMN IF NOT EXISTS "version_form_error_message" varchar;
  ALTER TABLE "signup_page" ADD COLUMN IF NOT EXISTS "form_email_in_use_message" varchar;
  ALTER TABLE "signup_page" ADD COLUMN IF NOT EXISTS "form_error_message" varchar;
  ALTER TABLE "signup_page" ADD COLUMN IF NOT EXISTS "form_sign_in_error_message" varchar;
  ALTER TABLE "_signup_page_v" ADD COLUMN IF NOT EXISTS "version_form_email_in_use_message" varchar;
  ALTER TABLE "_signup_page_v" ADD COLUMN IF NOT EXISTS "version_form_error_message" varchar;
  ALTER TABLE "_signup_page_v" ADD COLUMN IF NOT EXISTS "version_form_sign_in_error_message" varchar;

  -- Preserve authored copy, publication status, timestamps, and version history.
  UPDATE "login_page" SET
    "form_invalid_credentials_message" = COALESCE("form_invalid_credentials_message", 'The email or password is incorrect.'),
    "form_error_message" = COALESCE("form_error_message", 'We could not log you in. Please try again.')
  WHERE "form_invalid_credentials_message" IS NULL OR "form_error_message" IS NULL;

  UPDATE "_login_page_v" SET
    "version_form_invalid_credentials_message" = COALESCE("version_form_invalid_credentials_message", 'The email or password is incorrect.'),
    "version_form_error_message" = COALESCE("version_form_error_message", 'We could not log you in. Please try again.')
  WHERE "version_form_invalid_credentials_message" IS NULL OR "version_form_error_message" IS NULL;

  UPDATE "signup_page" SET
    "form_email_in_use_message" = COALESCE("form_email_in_use_message", 'An account with this email already exists. Please log in.'),
    "form_error_message" = COALESCE("form_error_message", 'We could not create your account. Please try again.'),
    "form_sign_in_error_message" = COALESCE("form_sign_in_error_message", 'Your account was created, but we could not sign you in. Please log in.')
  WHERE "form_email_in_use_message" IS NULL OR "form_error_message" IS NULL OR "form_sign_in_error_message" IS NULL;

  UPDATE "_signup_page_v" SET
    "version_form_email_in_use_message" = COALESCE("version_form_email_in_use_message", 'An account with this email already exists. Please log in.'),
    "version_form_error_message" = COALESCE("version_form_error_message", 'We could not create your account. Please try again.'),
    "version_form_sign_in_error_message" = COALESCE("version_form_sign_in_error_message", 'Your account was created, but we could not sign you in. Please log in.')
  WHERE "version_form_email_in_use_message" IS NULL OR "version_form_error_message" IS NULL OR "version_form_sign_in_error_message" IS NULL;
`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "login_page" DROP COLUMN "form_invalid_credentials_message";
  ALTER TABLE "login_page" DROP COLUMN "form_error_message";
  ALTER TABLE "_login_page_v" DROP COLUMN "version_form_invalid_credentials_message";
  ALTER TABLE "_login_page_v" DROP COLUMN "version_form_error_message";
  ALTER TABLE "signup_page" DROP COLUMN "form_email_in_use_message";
  ALTER TABLE "signup_page" DROP COLUMN "form_error_message";
  ALTER TABLE "signup_page" DROP COLUMN "form_sign_in_error_message";
  ALTER TABLE "_signup_page_v" DROP COLUMN "version_form_email_in_use_message";
  ALTER TABLE "_signup_page_v" DROP COLUMN "version_form_error_message";
  ALTER TABLE "_signup_page_v" DROP COLUMN "version_form_sign_in_error_message";`)
}

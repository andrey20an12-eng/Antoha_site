import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" ADD COLUMN "afisha_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "afisha_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "afisha_intro" varchar;
  ALTER TABLE "settings" ADD COLUMN "afisha_upcoming_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "afisha_empty_text" varchar;
  ALTER TABLE "settings" ADD COLUMN "afisha_past_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "afisha_register_text" varchar;
  ALTER TABLE "settings" ADD COLUMN "afisha_form_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "blog_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "blog_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "blog_intro" varchar;
  ALTER TABLE "settings" ADD COLUMN "blog_empty_text" varchar;
  ALTER TABLE "settings" ADD COLUMN "privacy_page_title" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_afisha_label" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_afisha_title" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_afisha_intro" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_afisha_upcoming_label" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_afisha_empty_text" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_afisha_past_label" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_afisha_register_text" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_afisha_form_title" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_blog_label" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_blog_title" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_blog_intro" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_blog_empty_text" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_privacy_page_title" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" DROP COLUMN IF EXISTS "afisha_label";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "afisha_title";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "afisha_intro";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "afisha_upcoming_label";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "afisha_empty_text";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "afisha_past_label";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "afisha_register_text";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "afisha_form_title";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "blog_label";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "blog_title";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "blog_intro";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "blog_empty_text";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "privacy_page_title";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_afisha_label";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_afisha_title";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_afisha_intro";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_afisha_upcoming_label";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_afisha_empty_text";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_afisha_past_label";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_afisha_register_text";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_afisha_form_title";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_blog_label";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_blog_title";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_blog_intro";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_blog_empty_text";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_privacy_page_title";`)
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_gallery_photo_style" AS ENUM('inherit', 'color', 'bw');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_photo_style" AS ENUM('inherit', 'color', 'bw');
  CREATE TYPE "public"."enum_services_blocks_gallery_photo_style" AS ENUM('inherit', 'color', 'bw');
  CREATE TYPE "public"."enum__services_v_blocks_gallery_photo_style" AS ENUM('inherit', 'color', 'bw');
  CREATE TYPE "public"."enum_home_blocks_gallery_photo_style" AS ENUM('inherit', 'color', 'bw');
  CREATE TYPE "public"."enum__home_v_blocks_gallery_photo_style" AS ENUM('inherit', 'color', 'bw');
  CREATE TYPE "public"."enum_settings_photo_style" AS ENUM('color', 'bw');
  CREATE TYPE "public"."enum__settings_v_version_photo_style" AS ENUM('color', 'bw');
  ALTER TABLE "pages_blocks_gallery" ADD COLUMN "photo_style" "enum_pages_blocks_gallery_photo_style" DEFAULT 'inherit';
  ALTER TABLE "_pages_v_blocks_gallery" ADD COLUMN "photo_style" "enum__pages_v_blocks_gallery_photo_style" DEFAULT 'inherit';
  ALTER TABLE "services_blocks_gallery" ADD COLUMN "photo_style" "enum_services_blocks_gallery_photo_style" DEFAULT 'inherit';
  ALTER TABLE "_services_v_blocks_gallery" ADD COLUMN "photo_style" "enum__services_v_blocks_gallery_photo_style" DEFAULT 'inherit';
  ALTER TABLE "home_blocks_gallery" ADD COLUMN "photo_style" "enum_home_blocks_gallery_photo_style" DEFAULT 'inherit';
  ALTER TABLE "_home_v_blocks_gallery" ADD COLUMN "photo_style" "enum__home_v_blocks_gallery_photo_style" DEFAULT 'inherit';
  ALTER TABLE "settings" ADD COLUMN "photo_style" "enum_settings_photo_style" DEFAULT 'color';
  ALTER TABLE "_settings_v" ADD COLUMN "version_photo_style" "enum__settings_v_version_photo_style" DEFAULT 'color';
  -- галерея, где ч/б было выключено вручную, остаётся цветной; остальные — «как на сайте»
  UPDATE "pages_blocks_gallery" SET "photo_style" = 'color' WHERE "grayscale" = false;
  UPDATE "_pages_v_blocks_gallery" SET "photo_style" = 'color' WHERE "grayscale" = false;
  UPDATE "services_blocks_gallery" SET "photo_style" = 'color' WHERE "grayscale" = false;
  UPDATE "_services_v_blocks_gallery" SET "photo_style" = 'color' WHERE "grayscale" = false;
  UPDATE "home_blocks_gallery" SET "photo_style" = 'color' WHERE "grayscale" = false;
  UPDATE "_home_v_blocks_gallery" SET "photo_style" = 'color' WHERE "grayscale" = false;
  ALTER TABLE "pages_blocks_gallery" DROP COLUMN "grayscale";
  ALTER TABLE "_pages_v_blocks_gallery" DROP COLUMN "grayscale";
  ALTER TABLE "services_blocks_gallery" DROP COLUMN "grayscale";
  ALTER TABLE "_services_v_blocks_gallery" DROP COLUMN "grayscale";
  ALTER TABLE "home_blocks_gallery" DROP COLUMN "grayscale";
  ALTER TABLE "_home_v_blocks_gallery" DROP COLUMN "grayscale";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_gallery" ADD COLUMN "grayscale" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_gallery" ADD COLUMN "grayscale" boolean DEFAULT true;
  ALTER TABLE "services_blocks_gallery" ADD COLUMN "grayscale" boolean DEFAULT true;
  ALTER TABLE "_services_v_blocks_gallery" ADD COLUMN "grayscale" boolean DEFAULT true;
  ALTER TABLE "home_blocks_gallery" ADD COLUMN "grayscale" boolean DEFAULT true;
  ALTER TABLE "_home_v_blocks_gallery" ADD COLUMN "grayscale" boolean DEFAULT true;
  UPDATE "pages_blocks_gallery" SET "grayscale" = false WHERE "photo_style" = 'color';
  UPDATE "_pages_v_blocks_gallery" SET "grayscale" = false WHERE "photo_style" = 'color';
  UPDATE "services_blocks_gallery" SET "grayscale" = false WHERE "photo_style" = 'color';
  UPDATE "_services_v_blocks_gallery" SET "grayscale" = false WHERE "photo_style" = 'color';
  UPDATE "home_blocks_gallery" SET "grayscale" = false WHERE "photo_style" = 'color';
  UPDATE "_home_v_blocks_gallery" SET "grayscale" = false WHERE "photo_style" = 'color';
  ALTER TABLE "pages_blocks_gallery" DROP COLUMN "photo_style";
  ALTER TABLE "_pages_v_blocks_gallery" DROP COLUMN "photo_style";
  ALTER TABLE "services_blocks_gallery" DROP COLUMN "photo_style";
  ALTER TABLE "_services_v_blocks_gallery" DROP COLUMN "photo_style";
  ALTER TABLE "home_blocks_gallery" DROP COLUMN "photo_style";
  ALTER TABLE "_home_v_blocks_gallery" DROP COLUMN "photo_style";
  ALTER TABLE "settings" DROP COLUMN "photo_style";
  ALTER TABLE "_settings_v" DROP COLUMN "version_photo_style";
  DROP TYPE "public"."enum_pages_blocks_gallery_photo_style";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_photo_style";
  DROP TYPE "public"."enum_services_blocks_gallery_photo_style";
  DROP TYPE "public"."enum__services_v_blocks_gallery_photo_style";
  DROP TYPE "public"."enum_home_blocks_gallery_photo_style";
  DROP TYPE "public"."enum__home_v_blocks_gallery_photo_style";
  DROP TYPE "public"."enum_settings_photo_style";
  DROP TYPE "public"."enum__settings_v_version_photo_style";`)
}

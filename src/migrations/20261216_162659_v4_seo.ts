import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_events_event_status" AS ENUM('scheduled', 'rescheduled', 'postponed', 'cancelled');
  CREATE TYPE "public"."enum__events_v_version_event_status" AS ENUM('scheduled', 'rescheduled', 'postponed', 'cancelled');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('doc', 'path');
  CREATE TYPE "public"."enum_redirects_code" AS ENUM('301', '302');
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'doc',
  	"to_path" varchar,
  	"code" "enum_redirects_code" DEFAULT '301' NOT NULL,
  	"active" boolean DEFAULT true,
  	"note" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"pages_id" integer,
  	"events_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "settings_schema_area_served" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "settings_schema_same_as" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "_settings_v_version_schema_area_served" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_settings_v_version_schema_same_as" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  ALTER TABLE "pages_blocks_showreel" ADD COLUMN "video_meta_name" varchar;
  ALTER TABLE "pages_blocks_showreel" ADD COLUMN "video_meta_description" varchar;
  ALTER TABLE "pages_blocks_showreel" ADD COLUMN "video_meta_upload_date" timestamp(3) with time zone;
  ALTER TABLE "pages_blocks_showreel" ADD COLUMN "video_meta_duration_sec" numeric;
  ALTER TABLE "pages_blocks_video" ADD COLUMN "video_meta_name" varchar;
  ALTER TABLE "pages_blocks_video" ADD COLUMN "video_meta_description" varchar;
  ALTER TABLE "pages_blocks_video" ADD COLUMN "video_meta_upload_date" timestamp(3) with time zone;
  ALTER TABLE "pages_blocks_video" ADD COLUMN "video_meta_duration_sec" numeric;
  ALTER TABLE "pages" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_showreel" ADD COLUMN "video_meta_name" varchar;
  ALTER TABLE "_pages_v_blocks_showreel" ADD COLUMN "video_meta_description" varchar;
  ALTER TABLE "_pages_v_blocks_showreel" ADD COLUMN "video_meta_upload_date" timestamp(3) with time zone;
  ALTER TABLE "_pages_v_blocks_showreel" ADD COLUMN "video_meta_duration_sec" numeric;
  ALTER TABLE "_pages_v_blocks_video" ADD COLUMN "video_meta_name" varchar;
  ALTER TABLE "_pages_v_blocks_video" ADD COLUMN "video_meta_description" varchar;
  ALTER TABLE "_pages_v_blocks_video" ADD COLUMN "video_meta_upload_date" timestamp(3) with time zone;
  ALTER TABLE "_pages_v_blocks_video" ADD COLUMN "video_meta_duration_sec" numeric;
  ALTER TABLE "_pages_v" ADD COLUMN "version_meta_noindex" boolean DEFAULT false;
  ALTER TABLE "services_blocks_showreel" ADD COLUMN "video_meta_name" varchar;
  ALTER TABLE "services_blocks_showreel" ADD COLUMN "video_meta_description" varchar;
  ALTER TABLE "services_blocks_showreel" ADD COLUMN "video_meta_upload_date" timestamp(3) with time zone;
  ALTER TABLE "services_blocks_showreel" ADD COLUMN "video_meta_duration_sec" numeric;
  ALTER TABLE "services_blocks_video" ADD COLUMN "video_meta_name" varchar;
  ALTER TABLE "services_blocks_video" ADD COLUMN "video_meta_description" varchar;
  ALTER TABLE "services_blocks_video" ADD COLUMN "video_meta_upload_date" timestamp(3) with time zone;
  ALTER TABLE "services_blocks_video" ADD COLUMN "video_meta_duration_sec" numeric;
  ALTER TABLE "services" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "_services_v_blocks_showreel" ADD COLUMN "video_meta_name" varchar;
  ALTER TABLE "_services_v_blocks_showreel" ADD COLUMN "video_meta_description" varchar;
  ALTER TABLE "_services_v_blocks_showreel" ADD COLUMN "video_meta_upload_date" timestamp(3) with time zone;
  ALTER TABLE "_services_v_blocks_showreel" ADD COLUMN "video_meta_duration_sec" numeric;
  ALTER TABLE "_services_v_blocks_video" ADD COLUMN "video_meta_name" varchar;
  ALTER TABLE "_services_v_blocks_video" ADD COLUMN "video_meta_description" varchar;
  ALTER TABLE "_services_v_blocks_video" ADD COLUMN "video_meta_upload_date" timestamp(3) with time zone;
  ALTER TABLE "_services_v_blocks_video" ADD COLUMN "video_meta_duration_sec" numeric;
  ALTER TABLE "_services_v" ADD COLUMN "version_meta_noindex" boolean DEFAULT false;
  ALTER TABLE "events" ADD COLUMN "ends_at" timestamp(3) with time zone;
  ALTER TABLE "events" ADD COLUMN "event_status" "enum_events_event_status" DEFAULT 'scheduled';
  ALTER TABLE "events" ADD COLUMN "price_amount" numeric;
  ALTER TABLE "events" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "_events_v" ADD COLUMN "version_ends_at" timestamp(3) with time zone;
  ALTER TABLE "_events_v" ADD COLUMN "version_event_status" "enum__events_v_version_event_status" DEFAULT 'scheduled';
  ALTER TABLE "_events_v" ADD COLUMN "version_price_amount" numeric;
  ALTER TABLE "_events_v" ADD COLUMN "version_meta_noindex" boolean DEFAULT false;
  ALTER TABLE "reviews" ADD COLUMN "rating" numeric;
  ALTER TABLE "reviews" ADD COLUMN "review_date" timestamp(3) with time zone;
  ALTER TABLE "posts" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "_posts_v" ADD COLUMN "version_meta_noindex" boolean DEFAULT false;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "redirects_id" integer;
  ALTER TABLE "home_blocks_showreel" ADD COLUMN "video_meta_name" varchar;
  ALTER TABLE "home_blocks_showreel" ADD COLUMN "video_meta_description" varchar;
  ALTER TABLE "home_blocks_showreel" ADD COLUMN "video_meta_upload_date" timestamp(3) with time zone;
  ALTER TABLE "home_blocks_showreel" ADD COLUMN "video_meta_duration_sec" numeric;
  ALTER TABLE "home_blocks_video" ADD COLUMN "video_meta_name" varchar;
  ALTER TABLE "home_blocks_video" ADD COLUMN "video_meta_description" varchar;
  ALTER TABLE "home_blocks_video" ADD COLUMN "video_meta_upload_date" timestamp(3) with time zone;
  ALTER TABLE "home_blocks_video" ADD COLUMN "video_meta_duration_sec" numeric;
  ALTER TABLE "home" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "_home_v_blocks_showreel" ADD COLUMN "video_meta_name" varchar;
  ALTER TABLE "_home_v_blocks_showreel" ADD COLUMN "video_meta_description" varchar;
  ALTER TABLE "_home_v_blocks_showreel" ADD COLUMN "video_meta_upload_date" timestamp(3) with time zone;
  ALTER TABLE "_home_v_blocks_showreel" ADD COLUMN "video_meta_duration_sec" numeric;
  ALTER TABLE "_home_v_blocks_video" ADD COLUMN "video_meta_name" varchar;
  ALTER TABLE "_home_v_blocks_video" ADD COLUMN "video_meta_description" varchar;
  ALTER TABLE "_home_v_blocks_video" ADD COLUMN "video_meta_upload_date" timestamp(3) with time zone;
  ALTER TABLE "_home_v_blocks_video" ADD COLUMN "video_meta_duration_sec" numeric;
  ALTER TABLE "_home_v" ADD COLUMN "version_meta_noindex" boolean DEFAULT false;
  ALTER TABLE "settings" ADD COLUMN "afisha_meta_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "afisha_meta_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "blog_meta_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "blog_meta_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "default_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "default_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "og_auto" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "og_tagline" varchar;
  ALTER TABLE "settings" ADD COLUMN "schema_job_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "schema_founding_year" numeric;
  ALTER TABLE "settings" ADD COLUMN "schema_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "schema_portrait_id" integer;
  ALTER TABLE "settings" ADD COLUMN "schema_locality" varchar;
  ALTER TABLE "settings" ADD COLUMN "schema_region" varchar;
  ALTER TABLE "settings" ADD COLUMN "schema_price_range" varchar;
  ALTER TABLE "settings" ADD COLUMN "schema_reviews_markup" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "google_verification" varchar;
  ALTER TABLE "settings" ADD COLUMN "allow_indexing" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "index_now" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "index_now_key" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_afisha_meta_title" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_afisha_meta_description" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_blog_meta_title" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_blog_meta_description" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_default_title" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_default_description" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_og_auto" boolean DEFAULT true;
  ALTER TABLE "_settings_v" ADD COLUMN "version_og_tagline" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_schema_job_title" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_schema_founding_year" numeric;
  ALTER TABLE "_settings_v" ADD COLUMN "version_schema_description" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_schema_portrait_id" integer;
  ALTER TABLE "_settings_v" ADD COLUMN "version_schema_locality" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_schema_region" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_schema_price_range" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_schema_reviews_markup" boolean DEFAULT true;
  ALTER TABLE "_settings_v" ADD COLUMN "version_google_verification" varchar;
  ALTER TABLE "_settings_v" ADD COLUMN "version_allow_indexing" boolean DEFAULT true;
  ALTER TABLE "_settings_v" ADD COLUMN "version_index_now" boolean DEFAULT true;
  ALTER TABLE "_settings_v" ADD COLUMN "version_index_now_key" varchar;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_schema_area_served" ADD CONSTRAINT "settings_schema_area_served_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_schema_same_as" ADD CONSTRAINT "settings_schema_same_as_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_settings_v_version_schema_area_served" ADD CONSTRAINT "_settings_v_version_schema_area_served_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_settings_v_version_schema_same_as" ADD CONSTRAINT "_settings_v_version_schema_same_as_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_services_id_idx" ON "redirects_rels" USING btree ("services_id");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_events_id_idx" ON "redirects_rels" USING btree ("events_id");
  CREATE INDEX "redirects_rels_posts_id_idx" ON "redirects_rels" USING btree ("posts_id");
  CREATE INDEX "settings_schema_area_served_order_idx" ON "settings_schema_area_served" USING btree ("_order");
  CREATE INDEX "settings_schema_area_served_parent_id_idx" ON "settings_schema_area_served" USING btree ("_parent_id");
  CREATE INDEX "settings_schema_same_as_order_idx" ON "settings_schema_same_as" USING btree ("_order");
  CREATE INDEX "settings_schema_same_as_parent_id_idx" ON "settings_schema_same_as" USING btree ("_parent_id");
  CREATE INDEX "_settings_v_version_schema_area_served_order_idx" ON "_settings_v_version_schema_area_served" USING btree ("_order");
  CREATE INDEX "_settings_v_version_schema_area_served_parent_id_idx" ON "_settings_v_version_schema_area_served" USING btree ("_parent_id");
  CREATE INDEX "_settings_v_version_schema_same_as_order_idx" ON "_settings_v_version_schema_same_as" USING btree ("_order");
  CREATE INDEX "_settings_v_version_schema_same_as_parent_id_idx" ON "_settings_v_version_schema_same_as" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_schema_portrait_id_media_id_fk" FOREIGN KEY ("schema_portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_settings_v" ADD CONSTRAINT "_settings_v_version_schema_portrait_id_media_id_fk" FOREIGN KEY ("version_schema_portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "settings_schema_schema_portrait_idx" ON "settings" USING btree ("schema_portrait_id");
  CREATE INDEX "_settings_v_version_schema_version_schema_portrait_idx" ON "_settings_v" USING btree ("version_schema_portrait_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "redirects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "redirects_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_schema_area_served" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_schema_same_as" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_settings_v_version_schema_area_served" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_settings_v_version_schema_same_as" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "settings_schema_area_served" CASCADE;
  DROP TABLE "settings_schema_same_as" CASCADE;
  DROP TABLE "_settings_v_version_schema_area_served" CASCADE;
  DROP TABLE "_settings_v_version_schema_same_as" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_redirects_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT IF EXISTS "settings_schema_portrait_id_media_id_fk";
  
  ALTER TABLE "_settings_v" DROP CONSTRAINT IF EXISTS "_settings_v_version_schema_portrait_id_media_id_fk";
  
  DROP INDEX IF EXISTS "payload_locked_documents_rels_redirects_id_idx";
  DROP INDEX IF EXISTS "settings_schema_schema_portrait_idx";
  DROP INDEX IF EXISTS "_settings_v_version_schema_version_schema_portrait_idx";
  ALTER TABLE "pages_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_name";
  ALTER TABLE "pages_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_description";
  ALTER TABLE "pages_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_upload_date";
  ALTER TABLE "pages_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_duration_sec";
  ALTER TABLE "pages_blocks_video" DROP COLUMN IF EXISTS "video_meta_name";
  ALTER TABLE "pages_blocks_video" DROP COLUMN IF EXISTS "video_meta_description";
  ALTER TABLE "pages_blocks_video" DROP COLUMN IF EXISTS "video_meta_upload_date";
  ALTER TABLE "pages_blocks_video" DROP COLUMN IF EXISTS "video_meta_duration_sec";
  ALTER TABLE "pages" DROP COLUMN IF EXISTS "meta_noindex";
  ALTER TABLE "_pages_v_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_name";
  ALTER TABLE "_pages_v_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_description";
  ALTER TABLE "_pages_v_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_upload_date";
  ALTER TABLE "_pages_v_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_duration_sec";
  ALTER TABLE "_pages_v_blocks_video" DROP COLUMN IF EXISTS "video_meta_name";
  ALTER TABLE "_pages_v_blocks_video" DROP COLUMN IF EXISTS "video_meta_description";
  ALTER TABLE "_pages_v_blocks_video" DROP COLUMN IF EXISTS "video_meta_upload_date";
  ALTER TABLE "_pages_v_blocks_video" DROP COLUMN IF EXISTS "video_meta_duration_sec";
  ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_meta_noindex";
  ALTER TABLE "services_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_name";
  ALTER TABLE "services_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_description";
  ALTER TABLE "services_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_upload_date";
  ALTER TABLE "services_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_duration_sec";
  ALTER TABLE "services_blocks_video" DROP COLUMN IF EXISTS "video_meta_name";
  ALTER TABLE "services_blocks_video" DROP COLUMN IF EXISTS "video_meta_description";
  ALTER TABLE "services_blocks_video" DROP COLUMN IF EXISTS "video_meta_upload_date";
  ALTER TABLE "services_blocks_video" DROP COLUMN IF EXISTS "video_meta_duration_sec";
  ALTER TABLE "services" DROP COLUMN IF EXISTS "meta_noindex";
  ALTER TABLE "_services_v_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_name";
  ALTER TABLE "_services_v_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_description";
  ALTER TABLE "_services_v_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_upload_date";
  ALTER TABLE "_services_v_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_duration_sec";
  ALTER TABLE "_services_v_blocks_video" DROP COLUMN IF EXISTS "video_meta_name";
  ALTER TABLE "_services_v_blocks_video" DROP COLUMN IF EXISTS "video_meta_description";
  ALTER TABLE "_services_v_blocks_video" DROP COLUMN IF EXISTS "video_meta_upload_date";
  ALTER TABLE "_services_v_blocks_video" DROP COLUMN IF EXISTS "video_meta_duration_sec";
  ALTER TABLE "_services_v" DROP COLUMN IF EXISTS "version_meta_noindex";
  ALTER TABLE "events" DROP COLUMN IF EXISTS "ends_at";
  ALTER TABLE "events" DROP COLUMN IF EXISTS "event_status";
  ALTER TABLE "events" DROP COLUMN IF EXISTS "price_amount";
  ALTER TABLE "events" DROP COLUMN IF EXISTS "meta_noindex";
  ALTER TABLE "_events_v" DROP COLUMN IF EXISTS "version_ends_at";
  ALTER TABLE "_events_v" DROP COLUMN IF EXISTS "version_event_status";
  ALTER TABLE "_events_v" DROP COLUMN IF EXISTS "version_price_amount";
  ALTER TABLE "_events_v" DROP COLUMN IF EXISTS "version_meta_noindex";
  ALTER TABLE "reviews" DROP COLUMN IF EXISTS "rating";
  ALTER TABLE "reviews" DROP COLUMN IF EXISTS "review_date";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "meta_noindex";
  ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_meta_noindex";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "redirects_id";
  ALTER TABLE "home_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_name";
  ALTER TABLE "home_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_description";
  ALTER TABLE "home_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_upload_date";
  ALTER TABLE "home_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_duration_sec";
  ALTER TABLE "home_blocks_video" DROP COLUMN IF EXISTS "video_meta_name";
  ALTER TABLE "home_blocks_video" DROP COLUMN IF EXISTS "video_meta_description";
  ALTER TABLE "home_blocks_video" DROP COLUMN IF EXISTS "video_meta_upload_date";
  ALTER TABLE "home_blocks_video" DROP COLUMN IF EXISTS "video_meta_duration_sec";
  ALTER TABLE "home" DROP COLUMN IF EXISTS "meta_noindex";
  ALTER TABLE "_home_v_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_name";
  ALTER TABLE "_home_v_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_description";
  ALTER TABLE "_home_v_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_upload_date";
  ALTER TABLE "_home_v_blocks_showreel" DROP COLUMN IF EXISTS "video_meta_duration_sec";
  ALTER TABLE "_home_v_blocks_video" DROP COLUMN IF EXISTS "video_meta_name";
  ALTER TABLE "_home_v_blocks_video" DROP COLUMN IF EXISTS "video_meta_description";
  ALTER TABLE "_home_v_blocks_video" DROP COLUMN IF EXISTS "video_meta_upload_date";
  ALTER TABLE "_home_v_blocks_video" DROP COLUMN IF EXISTS "video_meta_duration_sec";
  ALTER TABLE "_home_v" DROP COLUMN IF EXISTS "version_meta_noindex";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "afisha_meta_title";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "afisha_meta_description";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "blog_meta_title";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "blog_meta_description";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "default_title";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "default_description";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "og_auto";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "og_tagline";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "schema_job_title";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "schema_founding_year";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "schema_description";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "schema_portrait_id";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "schema_locality";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "schema_region";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "schema_price_range";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "schema_reviews_markup";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "google_verification";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "allow_indexing";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "index_now";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "index_now_key";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_afisha_meta_title";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_afisha_meta_description";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_blog_meta_title";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_blog_meta_description";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_default_title";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_default_description";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_og_auto";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_og_tagline";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_schema_job_title";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_schema_founding_year";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_schema_description";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_schema_portrait_id";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_schema_locality";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_schema_region";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_schema_price_range";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_schema_reviews_markup";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_google_verification";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_allow_indexing";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_index_now";
  ALTER TABLE "_settings_v" DROP COLUMN IF EXISTS "version_index_now_key";
  DROP TYPE "public"."enum_events_event_status";
  DROP TYPE "public"."enum__events_v_version_event_status";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_redirects_code";`)
}

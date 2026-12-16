import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "integrations_telegram_chats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"chat_id" varchar NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "integrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"telegram_enabled" boolean DEFAULT true,
  	"telegram_token" varchar,
  	"telegram_api_base" varchar DEFAULT 'https://api.telegram.org',
  	"email_enabled" boolean DEFAULT false,
  	"lead_email_to" varchar,
  	"smtp_host" varchar,
  	"smtp_port" numeric DEFAULT 465,
  	"smtp_user" varchar,
  	"smtp_from" varchar,
  	"smtp_pass" varchar,
  	"rate_limit" numeric DEFAULT 3,
  	"captcha_enabled" boolean DEFAULT false,
  	"captcha_client_key" varchar,
  	"captcha_server_key" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "leads" ADD COLUMN "delivery" varchar;
  ALTER TABLE "integrations_telegram_chats" ADD CONSTRAINT "integrations_telegram_chats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."integrations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "integrations_telegram_chats_order_idx" ON "integrations_telegram_chats" USING btree ("_order");
  CREATE INDEX "integrations_telegram_chats_parent_id_idx" ON "integrations_telegram_chats" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "integrations_telegram_chats" CASCADE;
  DROP TABLE "integrations" CASCADE;
  ALTER TABLE "leads" DROP COLUMN IF EXISTS "delivery";`)
}

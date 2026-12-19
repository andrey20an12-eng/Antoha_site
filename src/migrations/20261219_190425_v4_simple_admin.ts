import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "dates" ADD COLUMN "title" varchar;
  ALTER TABLE "users" ADD COLUMN "simple_mode" boolean DEFAULT true;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "dates" DROP COLUMN "title";
  ALTER TABLE "users" DROP COLUMN "simple_mode";`)
}

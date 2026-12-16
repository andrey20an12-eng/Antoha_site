import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_video_primary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_pages_blocks_hero_video_primary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_pages_blocks_hero_video_primary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_pages_blocks_hero_video_secondary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_pages_blocks_hero_video_secondary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_pages_blocks_hero_video_secondary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_pages_blocks_formats_list_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_clients_marquee_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_showreel_video_source" AS ENUM('embed', 'upload');
  CREATE TYPE "public"."enum_pages_blocks_showreel_review_mode" AS ENUM('auto', 'manual', 'none');
  CREATE TYPE "public"."enum_pages_blocks_showreel_all_reviews_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_pages_blocks_showreel_all_reviews_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_pages_blocks_showreel_all_reviews_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_pages_blocks_date_check_weekday" AS ENUM('5', '6', '0');
  CREATE TYPE "public"."enum_pages_blocks_date_check_alt_link_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_pages_blocks_date_check_alt_link_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_pages_blocks_date_check_alt_link_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_pages_blocks_event_strip_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_gallery_layout" AS ENUM('grid', 'strip', 'feature');
  CREATE TYPE "public"."enum_pages_blocks_hero_primary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_pages_blocks_hero_primary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_pages_blocks_hero_primary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_pages_blocks_reviews_all_reviews_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_pages_blocks_reviews_all_reviews_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_pages_blocks_reviews_all_reviews_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_pages_blocks_cta_button_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_pages_blocks_cta_button_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_pages_blocks_cta_button_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_video_primary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_video_primary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_video_primary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_video_secondary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_video_secondary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_video_secondary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__pages_v_blocks_formats_list_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_clients_marquee_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_showreel_video_source" AS ENUM('embed', 'upload');
  CREATE TYPE "public"."enum__pages_v_blocks_showreel_review_mode" AS ENUM('auto', 'manual', 'none');
  CREATE TYPE "public"."enum__pages_v_blocks_showreel_all_reviews_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_showreel_all_reviews_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__pages_v_blocks_showreel_all_reviews_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__pages_v_blocks_date_check_weekday" AS ENUM('5', '6', '0');
  CREATE TYPE "public"."enum__pages_v_blocks_date_check_alt_link_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_date_check_alt_link_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__pages_v_blocks_date_check_alt_link_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__pages_v_blocks_event_strip_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_layout" AS ENUM('grid', 'strip', 'feature');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_primary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_primary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_primary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__pages_v_blocks_reviews_all_reviews_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_reviews_all_reviews_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__pages_v_blocks_reviews_all_reviews_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_button_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_button_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_button_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_services_blocks_hero_video_primary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_services_blocks_hero_video_primary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_services_blocks_hero_video_primary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_services_blocks_hero_video_secondary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_services_blocks_hero_video_secondary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_services_blocks_hero_video_secondary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_services_blocks_formats_list_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_services_blocks_clients_marquee_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_services_blocks_showreel_video_source" AS ENUM('embed', 'upload');
  CREATE TYPE "public"."enum_services_blocks_showreel_review_mode" AS ENUM('auto', 'manual', 'none');
  CREATE TYPE "public"."enum_services_blocks_showreel_all_reviews_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_services_blocks_showreel_all_reviews_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_services_blocks_showreel_all_reviews_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_services_blocks_date_check_weekday" AS ENUM('5', '6', '0');
  CREATE TYPE "public"."enum_services_blocks_date_check_alt_link_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_services_blocks_date_check_alt_link_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_services_blocks_date_check_alt_link_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_services_blocks_event_strip_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_services_blocks_gallery_layout" AS ENUM('grid', 'strip', 'feature');
  CREATE TYPE "public"."enum_services_blocks_hero_primary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_services_blocks_hero_primary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_services_blocks_hero_primary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_services_blocks_reviews_all_reviews_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_services_blocks_reviews_all_reviews_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_services_blocks_reviews_all_reviews_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_services_blocks_cta_button_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_services_blocks_cta_button_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_services_blocks_cta_button_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__services_v_blocks_hero_video_primary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__services_v_blocks_hero_video_primary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__services_v_blocks_hero_video_primary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__services_v_blocks_hero_video_secondary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__services_v_blocks_hero_video_secondary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__services_v_blocks_hero_video_secondary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__services_v_blocks_formats_list_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__services_v_blocks_clients_marquee_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__services_v_blocks_showreel_video_source" AS ENUM('embed', 'upload');
  CREATE TYPE "public"."enum__services_v_blocks_showreel_review_mode" AS ENUM('auto', 'manual', 'none');
  CREATE TYPE "public"."enum__services_v_blocks_showreel_all_reviews_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__services_v_blocks_showreel_all_reviews_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__services_v_blocks_showreel_all_reviews_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__services_v_blocks_date_check_weekday" AS ENUM('5', '6', '0');
  CREATE TYPE "public"."enum__services_v_blocks_date_check_alt_link_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__services_v_blocks_date_check_alt_link_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__services_v_blocks_date_check_alt_link_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__services_v_blocks_event_strip_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__services_v_blocks_gallery_layout" AS ENUM('grid', 'strip', 'feature');
  CREATE TYPE "public"."enum__services_v_blocks_hero_primary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__services_v_blocks_hero_primary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__services_v_blocks_hero_primary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__services_v_blocks_reviews_all_reviews_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__services_v_blocks_reviews_all_reviews_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__services_v_blocks_reviews_all_reviews_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__services_v_blocks_cta_button_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__services_v_blocks_cta_button_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__services_v_blocks_cta_button_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_home_blocks_hero_video_primary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_home_blocks_hero_video_primary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_home_blocks_hero_video_primary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_home_blocks_hero_video_secondary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_home_blocks_hero_video_secondary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_home_blocks_hero_video_secondary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_home_blocks_formats_list_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_home_blocks_clients_marquee_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_home_blocks_showreel_video_source" AS ENUM('embed', 'upload');
  CREATE TYPE "public"."enum_home_blocks_showreel_review_mode" AS ENUM('auto', 'manual', 'none');
  CREATE TYPE "public"."enum_home_blocks_showreel_all_reviews_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_home_blocks_showreel_all_reviews_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_home_blocks_showreel_all_reviews_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_home_blocks_date_check_weekday" AS ENUM('5', '6', '0');
  CREATE TYPE "public"."enum_home_blocks_date_check_alt_link_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_home_blocks_date_check_alt_link_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_home_blocks_date_check_alt_link_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_home_blocks_event_strip_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_home_blocks_gallery_layout" AS ENUM('grid', 'strip', 'feature');
  CREATE TYPE "public"."enum_home_blocks_hero_primary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_home_blocks_hero_primary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_home_blocks_hero_primary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_home_blocks_reviews_all_reviews_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_home_blocks_reviews_all_reviews_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_home_blocks_reviews_all_reviews_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_home_blocks_cta_button_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_home_blocks_cta_button_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_home_blocks_cta_button_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_home_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__home_v_blocks_hero_video_primary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__home_v_blocks_hero_video_primary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__home_v_blocks_hero_video_primary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__home_v_blocks_hero_video_secondary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__home_v_blocks_hero_video_secondary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__home_v_blocks_hero_video_secondary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__home_v_blocks_formats_list_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__home_v_blocks_clients_marquee_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__home_v_blocks_showreel_video_source" AS ENUM('embed', 'upload');
  CREATE TYPE "public"."enum__home_v_blocks_showreel_review_mode" AS ENUM('auto', 'manual', 'none');
  CREATE TYPE "public"."enum__home_v_blocks_showreel_all_reviews_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__home_v_blocks_showreel_all_reviews_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__home_v_blocks_showreel_all_reviews_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__home_v_blocks_date_check_weekday" AS ENUM('5', '6', '0');
  CREATE TYPE "public"."enum__home_v_blocks_date_check_alt_link_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__home_v_blocks_date_check_alt_link_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__home_v_blocks_date_check_alt_link_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__home_v_blocks_event_strip_source" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__home_v_blocks_gallery_layout" AS ENUM('grid', 'strip', 'feature');
  CREATE TYPE "public"."enum__home_v_blocks_hero_primary_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__home_v_blocks_hero_primary_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__home_v_blocks_hero_primary_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__home_v_blocks_reviews_all_reviews_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__home_v_blocks_reviews_all_reviews_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__home_v_blocks_reviews_all_reviews_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__home_v_blocks_cta_button_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__home_v_blocks_cta_button_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__home_v_blocks_cta_button_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__home_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_header_nav_link_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_header_nav_link_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_header_nav_link_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_header_cta_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_header_cta_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_header_cta_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__header_v_version_nav_link_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__header_v_version_nav_link_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__header_v_version_nav_link_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__header_v_version_cta_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__header_v_version_cta_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__header_v_version_cta_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_footer_links_link_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_footer_links_link_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_footer_links_link_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_footer_policy_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_footer_policy_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_footer_policy_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__footer_v_version_links_link_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__footer_v_version_links_link_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__footer_v_version_links_link_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__footer_v_version_policy_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__footer_v_version_policy_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__footer_v_version_policy_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_settings_form_event_types_value" AS ENUM('wedding', 'corporate', 'birthday', 'graduation', 'gender', 'kids', 'games', 'other');
  CREATE TYPE "public"."enum_settings_contact_bar_icons" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_settings_accent" AS ENUM('#2F3CFF', '#E8411C', '#0A0A0A');
  CREATE TYPE "public"."enum_settings_contact_bar_main_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_settings_contact_bar_main_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_settings_contact_bar_main_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum_settings_not_found_button_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum_settings_not_found_button_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum_settings_not_found_button_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__settings_v_version_form_event_types_value" AS ENUM('wedding', 'corporate', 'birthday', 'graduation', 'gender', 'kids', 'games', 'other');
  CREATE TYPE "public"."enum__settings_v_version_contact_bar_icons" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__settings_v_version_accent" AS ENUM('#2F3CFF', '#E8411C', '#0A0A0A');
  CREATE TYPE "public"."enum__settings_v_version_contact_bar_main_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__settings_v_version_contact_bar_main_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__settings_v_version_contact_bar_main_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TYPE "public"."enum__settings_v_version_not_found_button_type" AS ENUM('anchor', 'doc', 'route', 'contact', 'url');
  CREATE TYPE "public"."enum__settings_v_version_not_found_button_route" AS ENUM('/', '/afisha', '/blog', '/privacy');
  CREATE TYPE "public"."enum__settings_v_version_not_found_button_contact" AS ENUM('telegram', 'channel', 'phone', 'vk', 'max', 'email');
  CREATE TABLE "pages_blocks_hero_video_rotating_words" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"word" varchar
  );
  
  CREATE TABLE "pages_blocks_hero_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"eyebrow" varchar,
  	"eyebrow_mobile" varchar,
  	"title" varchar,
  	"subtitle" varchar,
  	"primary_label" varchar,
  	"primary_type" "enum_pages_blocks_hero_video_primary_type" DEFAULT 'anchor',
  	"primary_anchor" varchar,
  	"primary_route" "enum_pages_blocks_hero_video_primary_route",
  	"primary_contact" "enum_pages_blocks_hero_video_primary_contact",
  	"primary_url" varchar,
  	"primary_new_tab" boolean,
  	"secondary_label" varchar,
  	"secondary_type" "enum_pages_blocks_hero_video_secondary_type" DEFAULT 'anchor',
  	"secondary_anchor" varchar,
  	"secondary_route" "enum_pages_blocks_hero_video_secondary_route",
  	"secondary_contact" "enum_pages_blocks_hero_video_secondary_contact",
  	"secondary_url" varchar,
  	"secondary_new_tab" boolean,
  	"video_id" integer,
  	"video_mobile_id" integer,
  	"poster_id" integer,
  	"show_sound" boolean DEFAULT true,
  	"sound_off_text" varchar,
  	"sound_on_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_formats_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"hint" varchar,
  	"source" "enum_pages_blocks_formats_list_source" DEFAULT 'auto',
  	"more" varchar,
  	"more_mobile" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"text" varchar,
  	"muted" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_clients_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"source" "enum_pages_blocks_clients_marquee_source" DEFAULT 'auto',
  	"label" varchar,
  	"caption" varchar,
  	"caption_mobile" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_showreel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"video_source" "enum_pages_blocks_showreel_video_source" DEFAULT 'embed',
  	"embed_url" varchar,
  	"video_id" integer,
  	"poster_id" integer,
  	"button_text" varchar,
  	"review_mode" "enum_pages_blocks_showreel_review_mode" DEFAULT 'auto',
  	"review_id" integer,
  	"all_reviews_label" varchar,
  	"all_reviews_type" "enum_pages_blocks_showreel_all_reviews_type" DEFAULT 'anchor',
  	"all_reviews_anchor" varchar,
  	"all_reviews_route" "enum_pages_blocks_showreel_all_reviews_route",
  	"all_reviews_contact" "enum_pages_blocks_showreel_all_reviews_contact",
  	"all_reviews_url" varchar,
  	"all_reviews_new_tab" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"text_mobile" varchar
  );
  
  CREATE TABLE "pages_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"highlight_last" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_date_check" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"dates_label" varchar,
  	"weekday" "enum_pages_blocks_date_check_weekday" DEFAULT '6',
  	"count" numeric DEFAULT 6,
  	"free_label" varchar,
  	"hold_label" varchar,
  	"busy_label" varchar,
  	"hint_text" varchar,
  	"free_text" varchar,
  	"hold_text" varchar,
  	"busy_text" varchar,
  	"show_form" boolean DEFAULT true,
  	"alt_link_label" varchar,
  	"alt_link_type" "enum_pages_blocks_date_check_alt_link_type" DEFAULT 'anchor',
  	"alt_link_anchor" varchar,
  	"alt_link_route" "enum_pages_blocks_date_check_alt_link_route",
  	"alt_link_contact" "enum_pages_blocks_date_check_alt_link_contact",
  	"alt_link_url" varchar,
  	"alt_link_new_tab" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_event_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"source" "enum_pages_blocks_event_strip_source" DEFAULT 'auto',
  	"event_id" integer,
  	"label" varchar,
  	"cta_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"layout" "enum_pages_blocks_gallery_layout" DEFAULT 'grid',
  	"grayscale" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"primary_label" varchar,
  	"primary_type" "enum_pages_blocks_hero_primary_type" DEFAULT 'anchor',
  	"primary_anchor" varchar,
  	"primary_route" "enum_pages_blocks_hero_primary_route",
  	"primary_contact" "enum_pages_blocks_hero_primary_contact",
  	"primary_url" varchar,
  	"primary_new_tab" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pains_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "pages_blocks_pains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"url" varchar,
  	"poster_id" integer,
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"all_reviews_label" varchar,
  	"all_reviews_type" "enum_pages_blocks_reviews_all_reviews_type" DEFAULT 'anchor',
  	"all_reviews_anchor" varchar,
  	"all_reviews_route" "enum_pages_blocks_reviews_all_reviews_route",
  	"all_reviews_contact" "enum_pages_blocks_reviews_all_reviews_contact",
  	"all_reviews_url" varchar,
  	"all_reviews_new_tab" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"button_label" varchar,
  	"button_type" "enum_pages_blocks_cta_button_type" DEFAULT 'anchor',
  	"button_anchor" varchar,
  	"button_route" "enum_pages_blocks_cta_button_route",
  	"button_contact" "enum_pages_blocks_cta_button_contact",
  	"button_url" varchar,
  	"button_new_tab" boolean,
  	"show_form" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"events_id" integer,
  	"posts_id" integer,
  	"clients_id" integer,
  	"reviews_id" integer,
  	"packages_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_hero_video_rotating_words" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"word" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"eyebrow" varchar,
  	"eyebrow_mobile" varchar,
  	"title" varchar,
  	"subtitle" varchar,
  	"primary_label" varchar,
  	"primary_type" "enum__pages_v_blocks_hero_video_primary_type" DEFAULT 'anchor',
  	"primary_anchor" varchar,
  	"primary_route" "enum__pages_v_blocks_hero_video_primary_route",
  	"primary_contact" "enum__pages_v_blocks_hero_video_primary_contact",
  	"primary_url" varchar,
  	"primary_new_tab" boolean,
  	"secondary_label" varchar,
  	"secondary_type" "enum__pages_v_blocks_hero_video_secondary_type" DEFAULT 'anchor',
  	"secondary_anchor" varchar,
  	"secondary_route" "enum__pages_v_blocks_hero_video_secondary_route",
  	"secondary_contact" "enum__pages_v_blocks_hero_video_secondary_contact",
  	"secondary_url" varchar,
  	"secondary_new_tab" boolean,
  	"video_id" integer,
  	"video_mobile_id" integer,
  	"poster_id" integer,
  	"show_sound" boolean DEFAULT true,
  	"sound_off_text" varchar,
  	"sound_on_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_formats_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"hint" varchar,
  	"source" "enum__pages_v_blocks_formats_list_source" DEFAULT 'auto',
  	"more" varchar,
  	"more_mobile" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"text" varchar,
  	"muted" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_clients_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"source" "enum__pages_v_blocks_clients_marquee_source" DEFAULT 'auto',
  	"label" varchar,
  	"caption" varchar,
  	"caption_mobile" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_showreel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"video_source" "enum__pages_v_blocks_showreel_video_source" DEFAULT 'embed',
  	"embed_url" varchar,
  	"video_id" integer,
  	"poster_id" integer,
  	"button_text" varchar,
  	"review_mode" "enum__pages_v_blocks_showreel_review_mode" DEFAULT 'auto',
  	"review_id" integer,
  	"all_reviews_label" varchar,
  	"all_reviews_type" "enum__pages_v_blocks_showreel_all_reviews_type" DEFAULT 'anchor',
  	"all_reviews_anchor" varchar,
  	"all_reviews_route" "enum__pages_v_blocks_showreel_all_reviews_route",
  	"all_reviews_contact" "enum__pages_v_blocks_showreel_all_reviews_contact",
  	"all_reviews_url" varchar,
  	"all_reviews_new_tab" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"text_mobile" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"highlight_last" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_date_check" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"dates_label" varchar,
  	"weekday" "enum__pages_v_blocks_date_check_weekday" DEFAULT '6',
  	"count" numeric DEFAULT 6,
  	"free_label" varchar,
  	"hold_label" varchar,
  	"busy_label" varchar,
  	"hint_text" varchar,
  	"free_text" varchar,
  	"hold_text" varchar,
  	"busy_text" varchar,
  	"show_form" boolean DEFAULT true,
  	"alt_link_label" varchar,
  	"alt_link_type" "enum__pages_v_blocks_date_check_alt_link_type" DEFAULT 'anchor',
  	"alt_link_anchor" varchar,
  	"alt_link_route" "enum__pages_v_blocks_date_check_alt_link_route",
  	"alt_link_contact" "enum__pages_v_blocks_date_check_alt_link_contact",
  	"alt_link_url" varchar,
  	"alt_link_new_tab" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_event_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"source" "enum__pages_v_blocks_event_strip_source" DEFAULT 'auto',
  	"event_id" integer,
  	"label" varchar,
  	"cta_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"layout" "enum__pages_v_blocks_gallery_layout" DEFAULT 'grid',
  	"grayscale" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"primary_label" varchar,
  	"primary_type" "enum__pages_v_blocks_hero_primary_type" DEFAULT 'anchor',
  	"primary_anchor" varchar,
  	"primary_route" "enum__pages_v_blocks_hero_primary_route",
  	"primary_contact" "enum__pages_v_blocks_hero_primary_contact",
  	"primary_url" varchar,
  	"primary_new_tab" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pains_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"url" varchar,
  	"poster_id" integer,
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"all_reviews_label" varchar,
  	"all_reviews_type" "enum__pages_v_blocks_reviews_all_reviews_type" DEFAULT 'anchor',
  	"all_reviews_anchor" varchar,
  	"all_reviews_route" "enum__pages_v_blocks_reviews_all_reviews_route",
  	"all_reviews_contact" "enum__pages_v_blocks_reviews_all_reviews_contact",
  	"all_reviews_url" varchar,
  	"all_reviews_new_tab" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"button_label" varchar,
  	"button_type" "enum__pages_v_blocks_cta_button_type" DEFAULT 'anchor',
  	"button_anchor" varchar,
  	"button_route" "enum__pages_v_blocks_cta_button_route",
  	"button_contact" "enum__pages_v_blocks_cta_button_contact",
  	"button_url" varchar,
  	"button_new_tab" boolean,
  	"show_form" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"events_id" integer,
  	"posts_id" integer,
  	"clients_id" integer,
  	"reviews_id" integer,
  	"packages_id" integer
  );
  
  CREATE TABLE "services_blocks_hero_video_rotating_words" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"word" varchar
  );
  
  CREATE TABLE "services_blocks_hero_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"eyebrow" varchar,
  	"eyebrow_mobile" varchar,
  	"title" varchar,
  	"subtitle" varchar,
  	"primary_label" varchar,
  	"primary_type" "enum_services_blocks_hero_video_primary_type" DEFAULT 'anchor',
  	"primary_anchor" varchar,
  	"primary_route" "enum_services_blocks_hero_video_primary_route",
  	"primary_contact" "enum_services_blocks_hero_video_primary_contact",
  	"primary_url" varchar,
  	"primary_new_tab" boolean,
  	"secondary_label" varchar,
  	"secondary_type" "enum_services_blocks_hero_video_secondary_type" DEFAULT 'anchor',
  	"secondary_anchor" varchar,
  	"secondary_route" "enum_services_blocks_hero_video_secondary_route",
  	"secondary_contact" "enum_services_blocks_hero_video_secondary_contact",
  	"secondary_url" varchar,
  	"secondary_new_tab" boolean,
  	"video_id" integer,
  	"video_mobile_id" integer,
  	"poster_id" integer,
  	"show_sound" boolean DEFAULT true,
  	"sound_off_text" varchar,
  	"sound_on_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_formats_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"hint" varchar,
  	"source" "enum_services_blocks_formats_list_source" DEFAULT 'auto',
  	"more" varchar,
  	"more_mobile" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"text" varchar,
  	"muted" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_clients_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"source" "enum_services_blocks_clients_marquee_source" DEFAULT 'auto',
  	"label" varchar,
  	"caption" varchar,
  	"caption_mobile" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_showreel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"video_source" "enum_services_blocks_showreel_video_source" DEFAULT 'embed',
  	"embed_url" varchar,
  	"video_id" integer,
  	"poster_id" integer,
  	"button_text" varchar,
  	"review_mode" "enum_services_blocks_showreel_review_mode" DEFAULT 'auto',
  	"review_id" integer,
  	"all_reviews_label" varchar,
  	"all_reviews_type" "enum_services_blocks_showreel_all_reviews_type" DEFAULT 'anchor',
  	"all_reviews_anchor" varchar,
  	"all_reviews_route" "enum_services_blocks_showreel_all_reviews_route",
  	"all_reviews_contact" "enum_services_blocks_showreel_all_reviews_contact",
  	"all_reviews_url" varchar,
  	"all_reviews_new_tab" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_date_check" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"dates_label" varchar,
  	"weekday" "enum_services_blocks_date_check_weekday" DEFAULT '6',
  	"count" numeric DEFAULT 6,
  	"free_label" varchar,
  	"hold_label" varchar,
  	"busy_label" varchar,
  	"hint_text" varchar,
  	"free_text" varchar,
  	"hold_text" varchar,
  	"busy_text" varchar,
  	"show_form" boolean DEFAULT true,
  	"alt_link_label" varchar,
  	"alt_link_type" "enum_services_blocks_date_check_alt_link_type" DEFAULT 'anchor',
  	"alt_link_anchor" varchar,
  	"alt_link_route" "enum_services_blocks_date_check_alt_link_route",
  	"alt_link_contact" "enum_services_blocks_date_check_alt_link_contact",
  	"alt_link_url" varchar,
  	"alt_link_new_tab" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_event_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"source" "enum_services_blocks_event_strip_source" DEFAULT 'auto',
  	"event_id" integer,
  	"label" varchar,
  	"cta_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "services_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"layout" "enum_services_blocks_gallery_layout" DEFAULT 'grid',
  	"grayscale" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_hero_video_rotating_words" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"word" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_hero_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"eyebrow" varchar,
  	"eyebrow_mobile" varchar,
  	"title" varchar,
  	"subtitle" varchar,
  	"primary_label" varchar,
  	"primary_type" "enum__services_v_blocks_hero_video_primary_type" DEFAULT 'anchor',
  	"primary_anchor" varchar,
  	"primary_route" "enum__services_v_blocks_hero_video_primary_route",
  	"primary_contact" "enum__services_v_blocks_hero_video_primary_contact",
  	"primary_url" varchar,
  	"primary_new_tab" boolean,
  	"secondary_label" varchar,
  	"secondary_type" "enum__services_v_blocks_hero_video_secondary_type" DEFAULT 'anchor',
  	"secondary_anchor" varchar,
  	"secondary_route" "enum__services_v_blocks_hero_video_secondary_route",
  	"secondary_contact" "enum__services_v_blocks_hero_video_secondary_contact",
  	"secondary_url" varchar,
  	"secondary_new_tab" boolean,
  	"video_id" integer,
  	"video_mobile_id" integer,
  	"poster_id" integer,
  	"show_sound" boolean DEFAULT true,
  	"sound_off_text" varchar,
  	"sound_on_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_formats_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"hint" varchar,
  	"source" "enum__services_v_blocks_formats_list_source" DEFAULT 'auto',
  	"more" varchar,
  	"more_mobile" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"text" varchar,
  	"muted" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_clients_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"source" "enum__services_v_blocks_clients_marquee_source" DEFAULT 'auto',
  	"label" varchar,
  	"caption" varchar,
  	"caption_mobile" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_showreel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"video_source" "enum__services_v_blocks_showreel_video_source" DEFAULT 'embed',
  	"embed_url" varchar,
  	"video_id" integer,
  	"poster_id" integer,
  	"button_text" varchar,
  	"review_mode" "enum__services_v_blocks_showreel_review_mode" DEFAULT 'auto',
  	"review_id" integer,
  	"all_reviews_label" varchar,
  	"all_reviews_type" "enum__services_v_blocks_showreel_all_reviews_type" DEFAULT 'anchor',
  	"all_reviews_anchor" varchar,
  	"all_reviews_route" "enum__services_v_blocks_showreel_all_reviews_route",
  	"all_reviews_contact" "enum__services_v_blocks_showreel_all_reviews_contact",
  	"all_reviews_url" varchar,
  	"all_reviews_new_tab" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_date_check" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"dates_label" varchar,
  	"weekday" "enum__services_v_blocks_date_check_weekday" DEFAULT '6',
  	"count" numeric DEFAULT 6,
  	"free_label" varchar,
  	"hold_label" varchar,
  	"busy_label" varchar,
  	"hint_text" varchar,
  	"free_text" varchar,
  	"hold_text" varchar,
  	"busy_text" varchar,
  	"show_form" boolean DEFAULT true,
  	"alt_link_label" varchar,
  	"alt_link_type" "enum__services_v_blocks_date_check_alt_link_type" DEFAULT 'anchor',
  	"alt_link_anchor" varchar,
  	"alt_link_route" "enum__services_v_blocks_date_check_alt_link_route",
  	"alt_link_contact" "enum__services_v_blocks_date_check_alt_link_contact",
  	"alt_link_url" varchar,
  	"alt_link_new_tab" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_event_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"source" "enum__services_v_blocks_event_strip_source" DEFAULT 'auto',
  	"event_id" integer,
  	"label" varchar,
  	"cta_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"layout" "enum__services_v_blocks_gallery_layout" DEFAULT 'grid',
  	"grayscale" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_blocks_hero_video_rotating_words" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"word" varchar
  );
  
  CREATE TABLE "home_blocks_hero_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"eyebrow" varchar,
  	"eyebrow_mobile" varchar,
  	"title" varchar,
  	"subtitle" varchar,
  	"primary_label" varchar,
  	"primary_type" "enum_home_blocks_hero_video_primary_type" DEFAULT 'anchor',
  	"primary_anchor" varchar,
  	"primary_route" "enum_home_blocks_hero_video_primary_route",
  	"primary_contact" "enum_home_blocks_hero_video_primary_contact",
  	"primary_url" varchar,
  	"primary_new_tab" boolean,
  	"secondary_label" varchar,
  	"secondary_type" "enum_home_blocks_hero_video_secondary_type" DEFAULT 'anchor',
  	"secondary_anchor" varchar,
  	"secondary_route" "enum_home_blocks_hero_video_secondary_route",
  	"secondary_contact" "enum_home_blocks_hero_video_secondary_contact",
  	"secondary_url" varchar,
  	"secondary_new_tab" boolean,
  	"video_id" integer,
  	"video_mobile_id" integer,
  	"poster_id" integer,
  	"show_sound" boolean DEFAULT true,
  	"sound_off_text" varchar,
  	"sound_on_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_formats_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"hint" varchar,
  	"source" "enum_home_blocks_formats_list_source" DEFAULT 'auto',
  	"more" varchar,
  	"more_mobile" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"text" varchar,
  	"muted" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_clients_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"source" "enum_home_blocks_clients_marquee_source" DEFAULT 'auto',
  	"label" varchar,
  	"caption" varchar,
  	"caption_mobile" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_showreel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"video_source" "enum_home_blocks_showreel_video_source" DEFAULT 'embed',
  	"embed_url" varchar,
  	"video_id" integer,
  	"poster_id" integer,
  	"button_text" varchar,
  	"review_mode" "enum_home_blocks_showreel_review_mode" DEFAULT 'auto',
  	"review_id" integer,
  	"all_reviews_label" varchar,
  	"all_reviews_type" "enum_home_blocks_showreel_all_reviews_type" DEFAULT 'anchor',
  	"all_reviews_anchor" varchar,
  	"all_reviews_route" "enum_home_blocks_showreel_all_reviews_route",
  	"all_reviews_contact" "enum_home_blocks_showreel_all_reviews_contact",
  	"all_reviews_url" varchar,
  	"all_reviews_new_tab" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"text_mobile" varchar
  );
  
  CREATE TABLE "home_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"highlight_last" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_date_check" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"dates_label" varchar,
  	"weekday" "enum_home_blocks_date_check_weekday" DEFAULT '6',
  	"count" numeric DEFAULT 6,
  	"free_label" varchar,
  	"hold_label" varchar,
  	"busy_label" varchar,
  	"hint_text" varchar,
  	"free_text" varchar,
  	"hold_text" varchar,
  	"busy_text" varchar,
  	"show_form" boolean DEFAULT true,
  	"alt_link_label" varchar,
  	"alt_link_type" "enum_home_blocks_date_check_alt_link_type" DEFAULT 'anchor',
  	"alt_link_anchor" varchar,
  	"alt_link_route" "enum_home_blocks_date_check_alt_link_route",
  	"alt_link_contact" "enum_home_blocks_date_check_alt_link_contact",
  	"alt_link_url" varchar,
  	"alt_link_new_tab" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_event_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"source" "enum_home_blocks_event_strip_source" DEFAULT 'auto',
  	"event_id" integer,
  	"label" varchar,
  	"cta_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "home_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"layout" "enum_home_blocks_gallery_layout" DEFAULT 'grid',
  	"grayscale" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"primary_label" varchar,
  	"primary_type" "enum_home_blocks_hero_primary_type" DEFAULT 'anchor',
  	"primary_anchor" varchar,
  	"primary_route" "enum_home_blocks_hero_primary_route",
  	"primary_contact" "enum_home_blocks_hero_primary_contact",
  	"primary_url" varchar,
  	"primary_new_tab" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_pains_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "home_blocks_pains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"url" varchar,
  	"poster_id" integer,
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"all_reviews_label" varchar,
  	"all_reviews_type" "enum_home_blocks_reviews_all_reviews_type" DEFAULT 'anchor',
  	"all_reviews_anchor" varchar,
  	"all_reviews_route" "enum_home_blocks_reviews_all_reviews_route",
  	"all_reviews_contact" "enum_home_blocks_reviews_all_reviews_contact",
  	"all_reviews_url" varchar,
  	"all_reviews_new_tab" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "home_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"button_label" varchar,
  	"button_type" "enum_home_blocks_cta_button_type" DEFAULT 'anchor',
  	"button_anchor" varchar,
  	"button_route" "enum_home_blocks_cta_button_route",
  	"button_contact" "enum_home_blocks_cta_button_contact",
  	"button_url" varchar,
  	"button_new_tab" boolean,
  	"show_form" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"events_id" integer,
  	"posts_id" integer,
  	"clients_id" integer,
  	"reviews_id" integer,
  	"packages_id" integer
  );
  
  CREATE TABLE "_home_v_blocks_hero_video_rotating_words" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"word" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_hero_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"eyebrow" varchar,
  	"eyebrow_mobile" varchar,
  	"title" varchar,
  	"subtitle" varchar,
  	"primary_label" varchar,
  	"primary_type" "enum__home_v_blocks_hero_video_primary_type" DEFAULT 'anchor',
  	"primary_anchor" varchar,
  	"primary_route" "enum__home_v_blocks_hero_video_primary_route",
  	"primary_contact" "enum__home_v_blocks_hero_video_primary_contact",
  	"primary_url" varchar,
  	"primary_new_tab" boolean,
  	"secondary_label" varchar,
  	"secondary_type" "enum__home_v_blocks_hero_video_secondary_type" DEFAULT 'anchor',
  	"secondary_anchor" varchar,
  	"secondary_route" "enum__home_v_blocks_hero_video_secondary_route",
  	"secondary_contact" "enum__home_v_blocks_hero_video_secondary_contact",
  	"secondary_url" varchar,
  	"secondary_new_tab" boolean,
  	"video_id" integer,
  	"video_mobile_id" integer,
  	"poster_id" integer,
  	"show_sound" boolean DEFAULT true,
  	"sound_off_text" varchar,
  	"sound_on_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_formats_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"hint" varchar,
  	"source" "enum__home_v_blocks_formats_list_source" DEFAULT 'auto',
  	"more" varchar,
  	"more_mobile" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"text" varchar,
  	"muted" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_clients_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"source" "enum__home_v_blocks_clients_marquee_source" DEFAULT 'auto',
  	"label" varchar,
  	"caption" varchar,
  	"caption_mobile" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_showreel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"video_source" "enum__home_v_blocks_showreel_video_source" DEFAULT 'embed',
  	"embed_url" varchar,
  	"video_id" integer,
  	"poster_id" integer,
  	"button_text" varchar,
  	"review_mode" "enum__home_v_blocks_showreel_review_mode" DEFAULT 'auto',
  	"review_id" integer,
  	"all_reviews_label" varchar,
  	"all_reviews_type" "enum__home_v_blocks_showreel_all_reviews_type" DEFAULT 'anchor',
  	"all_reviews_anchor" varchar,
  	"all_reviews_route" "enum__home_v_blocks_showreel_all_reviews_route",
  	"all_reviews_contact" "enum__home_v_blocks_showreel_all_reviews_contact",
  	"all_reviews_url" varchar,
  	"all_reviews_new_tab" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"text_mobile" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"highlight_last" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_date_check" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"dates_label" varchar,
  	"weekday" "enum__home_v_blocks_date_check_weekday" DEFAULT '6',
  	"count" numeric DEFAULT 6,
  	"free_label" varchar,
  	"hold_label" varchar,
  	"busy_label" varchar,
  	"hint_text" varchar,
  	"free_text" varchar,
  	"hold_text" varchar,
  	"busy_text" varchar,
  	"show_form" boolean DEFAULT true,
  	"alt_link_label" varchar,
  	"alt_link_type" "enum__home_v_blocks_date_check_alt_link_type" DEFAULT 'anchor',
  	"alt_link_anchor" varchar,
  	"alt_link_route" "enum__home_v_blocks_date_check_alt_link_route",
  	"alt_link_contact" "enum__home_v_blocks_date_check_alt_link_contact",
  	"alt_link_url" varchar,
  	"alt_link_new_tab" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_event_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"source" "enum__home_v_blocks_event_strip_source" DEFAULT 'auto',
  	"event_id" integer,
  	"label" varchar,
  	"cta_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"layout" "enum__home_v_blocks_gallery_layout" DEFAULT 'grid',
  	"grayscale" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"primary_label" varchar,
  	"primary_type" "enum__home_v_blocks_hero_primary_type" DEFAULT 'anchor',
  	"primary_anchor" varchar,
  	"primary_route" "enum__home_v_blocks_hero_primary_route",
  	"primary_contact" "enum__home_v_blocks_hero_primary_contact",
  	"primary_url" varchar,
  	"primary_new_tab" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_pains_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_pains" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"url" varchar,
  	"poster_id" integer,
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"all_reviews_label" varchar,
  	"all_reviews_type" "enum__home_v_blocks_reviews_all_reviews_type" DEFAULT 'anchor',
  	"all_reviews_anchor" varchar,
  	"all_reviews_route" "enum__home_v_blocks_reviews_all_reviews_route",
  	"all_reviews_contact" "enum__home_v_blocks_reviews_all_reviews_contact",
  	"all_reviews_url" varchar,
  	"all_reviews_new_tab" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hidden" boolean DEFAULT false,
  	"anchor" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"button_label" varchar,
  	"button_type" "enum__home_v_blocks_cta_button_type" DEFAULT 'anchor',
  	"button_anchor" varchar,
  	"button_route" "enum__home_v_blocks_cta_button_route",
  	"button_contact" "enum__home_v_blocks_cta_button_contact",
  	"button_url" varchar,
  	"button_new_tab" boolean,
  	"show_form" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"events_id" integer,
  	"posts_id" integer,
  	"clients_id" integer,
  	"reviews_id" integer,
  	"packages_id" integer
  );
  
  CREATE TABLE "header_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_label" varchar,
  	"link_type" "enum_header_nav_link_type" DEFAULT 'anchor',
  	"link_anchor" varchar,
  	"link_route" "enum_header_nav_link_route",
  	"link_contact" "enum_header_nav_link_contact",
  	"link_url" varchar,
  	"link_new_tab" boolean
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_text" varchar NOT NULL,
  	"tagline" varchar,
  	"cta_label" varchar,
  	"cta_type" "enum_header_cta_type" DEFAULT 'anchor',
  	"cta_anchor" varchar,
  	"cta_route" "enum_header_cta_route",
  	"cta_contact" "enum_header_cta_contact",
  	"cta_url" varchar,
  	"cta_new_tab" boolean,
  	"cta_pulse" boolean DEFAULT true,
  	"menu_text" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"events_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "_header_v_version_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_label" varchar,
  	"link_type" "enum__header_v_version_nav_link_type" DEFAULT 'anchor',
  	"link_anchor" varchar,
  	"link_route" "enum__header_v_version_nav_link_route",
  	"link_contact" "enum__header_v_version_nav_link_contact",
  	"link_url" varchar,
  	"link_new_tab" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_header_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_logo_text" varchar NOT NULL,
  	"version_tagline" varchar,
  	"version_cta_label" varchar,
  	"version_cta_type" "enum__header_v_version_cta_type" DEFAULT 'anchor',
  	"version_cta_anchor" varchar,
  	"version_cta_route" "enum__header_v_version_cta_route",
  	"version_cta_contact" "enum__header_v_version_cta_contact",
  	"version_cta_url" varchar,
  	"version_cta_new_tab" boolean,
  	"version_cta_pulse" boolean DEFAULT true,
  	"version_menu_text" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_header_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"events_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "footer_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_label" varchar,
  	"link_type" "enum_footer_links_link_type" DEFAULT 'anchor',
  	"link_anchor" varchar,
  	"link_route" "enum_footer_links_link_route",
  	"link_contact" "enum_footer_links_link_contact",
  	"link_url" varchar,
  	"link_new_tab" boolean
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"copyright" varchar,
  	"show_legal" boolean DEFAULT true,
  	"policy_label" varchar,
  	"policy_type" "enum_footer_policy_type" DEFAULT 'anchor',
  	"policy_anchor" varchar,
  	"policy_route" "enum_footer_policy_route",
  	"policy_contact" "enum_footer_policy_contact",
  	"policy_url" varchar,
  	"policy_new_tab" boolean,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"events_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "_footer_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_label" varchar,
  	"link_type" "enum__footer_v_version_links_link_type" DEFAULT 'anchor',
  	"link_anchor" varchar,
  	"link_route" "enum__footer_v_version_links_link_route",
  	"link_contact" "enum__footer_v_version_links_link_contact",
  	"link_url" varchar,
  	"link_new_tab" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_copyright" varchar,
  	"version_show_legal" boolean DEFAULT true,
  	"version_policy_label" varchar,
  	"version_policy_type" "enum__footer_v_version_policy_type" DEFAULT 'anchor',
  	"version_policy_anchor" varchar,
  	"version_policy_route" "enum__footer_v_version_policy_route",
  	"version_policy_contact" "enum__footer_v_version_policy_contact",
  	"version_policy_url" varchar,
  	"version_policy_new_tab" boolean,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_footer_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"events_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "settings_form_event_types" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" "enum_settings_form_event_types_value" NOT NULL
  );
  
  CREATE TABLE "settings_contact_bar_icons" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_settings_contact_bar_icons",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "settings_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"events_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "_settings_v_version_form_event_types" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" "enum__settings_v_version_form_event_types_value" NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_settings_v_version_contact_bar_icons" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__settings_v_version_contact_bar_icons",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_phone" varchar,
  	"version_telegram" varchar DEFAULT 'antoniosvoboda',
  	"version_telegram_channel" varchar DEFAULT 'leshkoA',
  	"version_vk" varchar,
  	"version_max" varchar,
  	"version_email" varchar,
  	"version_work_area" varchar DEFAULT 'Челябинск и Челябинская область, выезды за город',
  	"version_accent" "enum__settings_v_version_accent" DEFAULT '#2F3CFF',
  	"version_form_name_label" varchar,
  	"version_form_contact_label" varchar,
  	"version_form_event_type_label" varchar,
  	"version_form_event_type_show" boolean DEFAULT true,
  	"version_form_date_label" varchar,
  	"version_form_date_show" boolean DEFAULT true,
  	"version_form_guests_label" varchar,
  	"version_form_guests_show" boolean DEFAULT true,
  	"version_form_message_label" varchar,
  	"version_form_message_show" boolean DEFAULT true,
  	"version_form_consent_text" varchar DEFAULT 'Я согласен(а) на обработку моих персональных данных (имя, контакт, сведения о мероприятии) для ответа на заявку в соответствии с политикой конфиденциальности.',
  	"version_form_consent_link_text" varchar,
  	"version_form_submit_text" varchar,
  	"version_form_sending_text" varchar,
  	"version_form_success_title" varchar,
  	"version_form_success_text" varchar,
  	"version_form_error_text" varchar,
  	"version_form_thank_you_page_id" integer,
  	"version_contact_bar_show" boolean DEFAULT true,
  	"version_contact_bar_main_label" varchar,
  	"version_contact_bar_main_type" "enum__settings_v_version_contact_bar_main_type" DEFAULT 'anchor',
  	"version_contact_bar_main_anchor" varchar,
  	"version_contact_bar_main_route" "enum__settings_v_version_contact_bar_main_route",
  	"version_contact_bar_main_contact" "enum__settings_v_version_contact_bar_main_contact",
  	"version_contact_bar_main_url" varchar,
  	"version_contact_bar_main_new_tab" boolean,
  	"version_legal_name" varchar,
  	"version_inn" varchar,
  	"version_ogrnip" varchar,
  	"version_payments" varchar,
  	"version_urgency_enabled" boolean,
  	"version_urgency_text" varchar,
  	"version_not_found_title" varchar,
  	"version_not_found_text" varchar,
  	"version_not_found_button_label" varchar,
  	"version_not_found_button_type" "enum__settings_v_version_not_found_button_type" DEFAULT 'anchor',
  	"version_not_found_button_anchor" varchar,
  	"version_not_found_button_route" "enum__settings_v_version_not_found_button_route",
  	"version_not_found_button_contact" "enum__settings_v_version_not_found_button_contact",
  	"version_not_found_button_url" varchar,
  	"version_not_found_button_new_tab" boolean,
  	"version_site_name" varchar,
  	"version_title_suffix" varchar,
  	"version_og_image_id" integer,
  	"version_metrika_id" varchar,
  	"version_yandex_verification" varchar,
  	"version_privacy_policy" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_settings_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"events_id" integer,
  	"posts_id" integer
  );
  
  ALTER TABLE "services_blocks_pains" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "services_blocks_process" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "services_blocks_reviews" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "services_blocks_packages" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "services_blocks_faq" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "services_blocks_cta" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "_services_v_blocks_pains" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "_services_v_blocks_process" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "_services_v_blocks_reviews" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "_services_v_blocks_packages" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "_services_v_blocks_faq" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "_services_v_blocks_cta" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'editor';
  ALTER TABLE "home_timeline" ALTER COLUMN "time" DROP NOT NULL;
  ALTER TABLE "home_timeline" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "home_process" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "home_code_words" ALTER COLUMN "word" DROP NOT NULL;
  ALTER TABLE "home_code_words" ALTER COLUMN "message" DROP NOT NULL;
  ALTER TABLE "_home_v_version_timeline" ALTER COLUMN "time" DROP NOT NULL;
  ALTER TABLE "_home_v_version_timeline" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "_home_v_version_process" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "_home_v_version_code_words" ALTER COLUMN "word" DROP NOT NULL;
  ALTER TABLE "_home_v_version_code_words" ALTER COLUMN "message" DROP NOT NULL;
  ALTER TABLE "services_blocks_hero" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "services_blocks_hero" ADD COLUMN "anchor" varchar;
  ALTER TABLE "services_blocks_hero" ADD COLUMN "primary_label" varchar;
  ALTER TABLE "services_blocks_hero" ADD COLUMN "primary_type" "enum_services_blocks_hero_primary_type" DEFAULT 'anchor';
  ALTER TABLE "services_blocks_hero" ADD COLUMN "primary_anchor" varchar;
  ALTER TABLE "services_blocks_hero" ADD COLUMN "primary_route" "enum_services_blocks_hero_primary_route";
  ALTER TABLE "services_blocks_hero" ADD COLUMN "primary_contact" "enum_services_blocks_hero_primary_contact";
  ALTER TABLE "services_blocks_hero" ADD COLUMN "primary_url" varchar;
  ALTER TABLE "services_blocks_hero" ADD COLUMN "primary_new_tab" boolean;
  ALTER TABLE "services_blocks_pains" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "services_blocks_pains" ADD COLUMN "anchor" varchar;
  ALTER TABLE "services_blocks_pains" ADD COLUMN "label" varchar;
  ALTER TABLE "services_blocks_content" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "services_blocks_content" ADD COLUMN "anchor" varchar;
  ALTER TABLE "services_blocks_content" ADD COLUMN "label" varchar;
  ALTER TABLE "services_blocks_process_steps" ADD COLUMN "text_mobile" varchar;
  ALTER TABLE "services_blocks_process" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "services_blocks_process" ADD COLUMN "anchor" varchar;
  ALTER TABLE "services_blocks_process" ADD COLUMN "label" varchar;
  ALTER TABLE "services_blocks_process" ADD COLUMN "highlight_last" boolean DEFAULT true;
  ALTER TABLE "services_blocks_video" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "services_blocks_video" ADD COLUMN "anchor" varchar;
  ALTER TABLE "services_blocks_video" ADD COLUMN "label" varchar;
  ALTER TABLE "services_blocks_reviews" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "services_blocks_reviews" ADD COLUMN "anchor" varchar;
  ALTER TABLE "services_blocks_reviews" ADD COLUMN "label" varchar;
  ALTER TABLE "services_blocks_reviews" ADD COLUMN "all_reviews_label" varchar;
  ALTER TABLE "services_blocks_reviews" ADD COLUMN "all_reviews_type" "enum_services_blocks_reviews_all_reviews_type" DEFAULT 'anchor';
  ALTER TABLE "services_blocks_reviews" ADD COLUMN "all_reviews_anchor" varchar;
  ALTER TABLE "services_blocks_reviews" ADD COLUMN "all_reviews_route" "enum_services_blocks_reviews_all_reviews_route";
  ALTER TABLE "services_blocks_reviews" ADD COLUMN "all_reviews_contact" "enum_services_blocks_reviews_all_reviews_contact";
  ALTER TABLE "services_blocks_reviews" ADD COLUMN "all_reviews_url" varchar;
  ALTER TABLE "services_blocks_reviews" ADD COLUMN "all_reviews_new_tab" boolean;
  ALTER TABLE "services_blocks_packages" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "services_blocks_packages" ADD COLUMN "anchor" varchar;
  ALTER TABLE "services_blocks_packages" ADD COLUMN "label" varchar;
  ALTER TABLE "services_blocks_packages" ADD COLUMN "note" varchar;
  ALTER TABLE "services_blocks_faq" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "services_blocks_faq" ADD COLUMN "anchor" varchar;
  ALTER TABLE "services_blocks_faq" ADD COLUMN "label" varchar;
  ALTER TABLE "services_blocks_cta" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "services_blocks_cta" ADD COLUMN "anchor" varchar;
  ALTER TABLE "services_blocks_cta" ADD COLUMN "button_label" varchar;
  ALTER TABLE "services_blocks_cta" ADD COLUMN "button_type" "enum_services_blocks_cta_button_type" DEFAULT 'anchor';
  ALTER TABLE "services_blocks_cta" ADD COLUMN "button_anchor" varchar;
  ALTER TABLE "services_blocks_cta" ADD COLUMN "button_route" "enum_services_blocks_cta_button_route";
  ALTER TABLE "services_blocks_cta" ADD COLUMN "button_contact" "enum_services_blocks_cta_button_contact";
  ALTER TABLE "services_blocks_cta" ADD COLUMN "button_url" varchar;
  ALTER TABLE "services_blocks_cta" ADD COLUMN "button_new_tab" boolean;
  ALTER TABLE "services_blocks_cta" ADD COLUMN "show_form" boolean DEFAULT false;
  ALTER TABLE "services" ADD COLUMN "list_name" varchar;
  ALTER TABLE "services" ADD COLUMN "tag" varchar;
  ALTER TABLE "services" ADD COLUMN "tag_short" varchar;
  ALTER TABLE "services" ADD COLUMN "hover_image_id" integer;
  ALTER TABLE "services" ADD COLUMN "show_on_home" boolean DEFAULT false;
  ALTER TABLE "services" ADD COLUMN "home_order" numeric DEFAULT 10;
  ALTER TABLE "services_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "services_rels" ADD COLUMN "services_id" integer;
  ALTER TABLE "services_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "services_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "services_rels" ADD COLUMN "clients_id" integer;
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "primary_label" varchar;
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "primary_type" "enum__services_v_blocks_hero_primary_type" DEFAULT 'anchor';
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "primary_anchor" varchar;
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "primary_route" "enum__services_v_blocks_hero_primary_route";
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "primary_contact" "enum__services_v_blocks_hero_primary_contact";
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "primary_url" varchar;
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "primary_new_tab" boolean;
  ALTER TABLE "_services_v_blocks_pains" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "_services_v_blocks_pains" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_services_v_blocks_pains" ADD COLUMN "label" varchar;
  ALTER TABLE "_services_v_blocks_content" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "_services_v_blocks_content" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_services_v_blocks_content" ADD COLUMN "label" varchar;
  ALTER TABLE "_services_v_blocks_process_steps" ADD COLUMN "text_mobile" varchar;
  ALTER TABLE "_services_v_blocks_process" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "_services_v_blocks_process" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_services_v_blocks_process" ADD COLUMN "label" varchar;
  ALTER TABLE "_services_v_blocks_process" ADD COLUMN "highlight_last" boolean DEFAULT true;
  ALTER TABLE "_services_v_blocks_video" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "_services_v_blocks_video" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_services_v_blocks_video" ADD COLUMN "label" varchar;
  ALTER TABLE "_services_v_blocks_reviews" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "_services_v_blocks_reviews" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_services_v_blocks_reviews" ADD COLUMN "label" varchar;
  ALTER TABLE "_services_v_blocks_reviews" ADD COLUMN "all_reviews_label" varchar;
  ALTER TABLE "_services_v_blocks_reviews" ADD COLUMN "all_reviews_type" "enum__services_v_blocks_reviews_all_reviews_type" DEFAULT 'anchor';
  ALTER TABLE "_services_v_blocks_reviews" ADD COLUMN "all_reviews_anchor" varchar;
  ALTER TABLE "_services_v_blocks_reviews" ADD COLUMN "all_reviews_route" "enum__services_v_blocks_reviews_all_reviews_route";
  ALTER TABLE "_services_v_blocks_reviews" ADD COLUMN "all_reviews_contact" "enum__services_v_blocks_reviews_all_reviews_contact";
  ALTER TABLE "_services_v_blocks_reviews" ADD COLUMN "all_reviews_url" varchar;
  ALTER TABLE "_services_v_blocks_reviews" ADD COLUMN "all_reviews_new_tab" boolean;
  ALTER TABLE "_services_v_blocks_packages" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "_services_v_blocks_packages" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_services_v_blocks_packages" ADD COLUMN "label" varchar;
  ALTER TABLE "_services_v_blocks_packages" ADD COLUMN "note" varchar;
  ALTER TABLE "_services_v_blocks_faq" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "_services_v_blocks_faq" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_services_v_blocks_faq" ADD COLUMN "label" varchar;
  ALTER TABLE "_services_v_blocks_cta" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "_services_v_blocks_cta" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_services_v_blocks_cta" ADD COLUMN "button_label" varchar;
  ALTER TABLE "_services_v_blocks_cta" ADD COLUMN "button_type" "enum__services_v_blocks_cta_button_type" DEFAULT 'anchor';
  ALTER TABLE "_services_v_blocks_cta" ADD COLUMN "button_anchor" varchar;
  ALTER TABLE "_services_v_blocks_cta" ADD COLUMN "button_route" "enum__services_v_blocks_cta_button_route";
  ALTER TABLE "_services_v_blocks_cta" ADD COLUMN "button_contact" "enum__services_v_blocks_cta_button_contact";
  ALTER TABLE "_services_v_blocks_cta" ADD COLUMN "button_url" varchar;
  ALTER TABLE "_services_v_blocks_cta" ADD COLUMN "button_new_tab" boolean;
  ALTER TABLE "_services_v_blocks_cta" ADD COLUMN "show_form" boolean DEFAULT false;
  ALTER TABLE "_services_v" ADD COLUMN "version_list_name" varchar;
  ALTER TABLE "_services_v" ADD COLUMN "version_tag" varchar;
  ALTER TABLE "_services_v" ADD COLUMN "version_tag_short" varchar;
  ALTER TABLE "_services_v" ADD COLUMN "version_hover_image_id" integer;
  ALTER TABLE "_services_v" ADD COLUMN "version_show_on_home" boolean DEFAULT false;
  ALTER TABLE "_services_v" ADD COLUMN "version_home_order" numeric DEFAULT 10;
  ALTER TABLE "_services_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_services_v_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "_services_v_rels" ADD COLUMN "services_id" integer;
  ALTER TABLE "_services_v_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "_services_v_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "_services_v_rels" ADD COLUMN "clients_id" integer;
  ALTER TABLE "events" ADD COLUMN "show_on_home" boolean DEFAULT true;
  ALTER TABLE "_events_v" ADD COLUMN "version_show_on_home" boolean DEFAULT true;
  ALTER TABLE "_events_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "reviews" ADD COLUMN "featured" boolean;
  ALTER TABLE "reviews" ADD COLUMN "quote" varchar;
  ALTER TABLE "clients" ADD COLUMN "short_name" varchar;
  ALTER TABLE "clients" ADD COLUMN "show_in_marquee" boolean DEFAULT true;
  ALTER TABLE "media" ADD COLUMN "poster_id" integer;
  ALTER TABLE "media" ADD COLUMN "credit" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_thumb_avif_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_thumb_avif_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumb_avif_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumb_avif_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_thumb_avif_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumb_avif_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_card_avif_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_card_avif_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_card_avif_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_card_avif_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_card_avif_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_card_avif_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_wide_avif_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_wide_avif_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_wide_avif_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_wide_avif_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_wide_avif_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_wide_avif_filename" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "home" ADD COLUMN "_status" "enum_home_status" DEFAULT 'draft';
  ALTER TABLE "_home_v" ADD COLUMN "version__status" "enum__home_v_version_status" DEFAULT 'draft';
  ALTER TABLE "_home_v" ADD COLUMN "latest" boolean;
  ALTER TABLE "_home_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "settings" ADD COLUMN "accent" "enum_settings_accent" DEFAULT '#2F3CFF';
  ALTER TABLE "settings" ADD COLUMN "form_name_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "form_contact_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "form_event_type_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "form_event_type_show" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "form_date_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "form_date_show" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "form_guests_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "form_guests_show" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "form_message_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "form_message_show" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "form_consent_text" varchar DEFAULT 'Я согласен(а) на обработку моих персональных данных (имя, контакт, сведения о мероприятии) для ответа на заявку в соответствии с политикой конфиденциальности.';
  ALTER TABLE "settings" ADD COLUMN "form_consent_link_text" varchar;
  ALTER TABLE "settings" ADD COLUMN "form_submit_text" varchar;
  ALTER TABLE "settings" ADD COLUMN "form_sending_text" varchar;
  ALTER TABLE "settings" ADD COLUMN "form_success_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "form_success_text" varchar;
  ALTER TABLE "settings" ADD COLUMN "form_error_text" varchar;
  ALTER TABLE "settings" ADD COLUMN "form_thank_you_page_id" integer;
  ALTER TABLE "settings" ADD COLUMN "contact_bar_show" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "contact_bar_main_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "contact_bar_main_type" "enum_settings_contact_bar_main_type" DEFAULT 'anchor';
  ALTER TABLE "settings" ADD COLUMN "contact_bar_main_anchor" varchar;
  ALTER TABLE "settings" ADD COLUMN "contact_bar_main_route" "enum_settings_contact_bar_main_route";
  ALTER TABLE "settings" ADD COLUMN "contact_bar_main_contact" "enum_settings_contact_bar_main_contact";
  ALTER TABLE "settings" ADD COLUMN "contact_bar_main_url" varchar;
  ALTER TABLE "settings" ADD COLUMN "contact_bar_main_new_tab" boolean;
  ALTER TABLE "settings" ADD COLUMN "not_found_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "not_found_text" varchar;
  ALTER TABLE "settings" ADD COLUMN "not_found_button_label" varchar;
  ALTER TABLE "settings" ADD COLUMN "not_found_button_type" "enum_settings_not_found_button_type" DEFAULT 'anchor';
  ALTER TABLE "settings" ADD COLUMN "not_found_button_anchor" varchar;
  ALTER TABLE "settings" ADD COLUMN "not_found_button_route" "enum_settings_not_found_button_route";
  ALTER TABLE "settings" ADD COLUMN "not_found_button_contact" "enum_settings_not_found_button_contact";
  ALTER TABLE "settings" ADD COLUMN "not_found_button_url" varchar;
  ALTER TABLE "settings" ADD COLUMN "not_found_button_new_tab" boolean;
  ALTER TABLE "settings" ADD COLUMN "site_name" varchar;
  ALTER TABLE "settings" ADD COLUMN "title_suffix" varchar;
  ALTER TABLE "settings" ADD COLUMN "og_image_id" integer;
  ALTER TABLE "pages_blocks_hero_video_rotating_words" ADD CONSTRAINT "pages_blocks_hero_video_rotating_words_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_video" ADD CONSTRAINT "pages_blocks_hero_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_video" ADD CONSTRAINT "pages_blocks_hero_video_video_mobile_id_media_id_fk" FOREIGN KEY ("video_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_video" ADD CONSTRAINT "pages_blocks_hero_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_video" ADD CONSTRAINT "pages_blocks_hero_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_formats_list" ADD CONSTRAINT "pages_blocks_formats_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_statement" ADD CONSTRAINT "pages_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_clients_marquee" ADD CONSTRAINT "pages_blocks_clients_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_showreel" ADD CONSTRAINT "pages_blocks_showreel_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_showreel" ADD CONSTRAINT "pages_blocks_showreel_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_showreel" ADD CONSTRAINT "pages_blocks_showreel_review_id_reviews_id_fk" FOREIGN KEY ("review_id") REFERENCES "public"."reviews"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_showreel" ADD CONSTRAINT "pages_blocks_showreel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_process_steps" ADD CONSTRAINT "pages_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_process" ADD CONSTRAINT "pages_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_date_check" ADD CONSTRAINT "pages_blocks_date_check_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_strip" ADD CONSTRAINT "pages_blocks_event_strip_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_strip" ADD CONSTRAINT "pages_blocks_event_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pains_items" ADD CONSTRAINT "pages_blocks_pains_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pains"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pains" ADD CONSTRAINT "pages_blocks_pains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content" ADD CONSTRAINT "pages_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_reviews" ADD CONSTRAINT "pages_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_packages" ADD CONSTRAINT "pages_blocks_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_video_rotating_words" ADD CONSTRAINT "_pages_v_blocks_hero_video_rotating_words_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_video" ADD CONSTRAINT "_pages_v_blocks_hero_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_video" ADD CONSTRAINT "_pages_v_blocks_hero_video_video_mobile_id_media_id_fk" FOREIGN KEY ("video_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_video" ADD CONSTRAINT "_pages_v_blocks_hero_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_video" ADD CONSTRAINT "_pages_v_blocks_hero_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_formats_list" ADD CONSTRAINT "_pages_v_blocks_formats_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_statement" ADD CONSTRAINT "_pages_v_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_clients_marquee" ADD CONSTRAINT "_pages_v_blocks_clients_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_showreel" ADD CONSTRAINT "_pages_v_blocks_showreel_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_showreel" ADD CONSTRAINT "_pages_v_blocks_showreel_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_showreel" ADD CONSTRAINT "_pages_v_blocks_showreel_review_id_reviews_id_fk" FOREIGN KEY ("review_id") REFERENCES "public"."reviews"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_showreel" ADD CONSTRAINT "_pages_v_blocks_showreel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_process_steps" ADD CONSTRAINT "_pages_v_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_process" ADD CONSTRAINT "_pages_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_date_check" ADD CONSTRAINT "_pages_v_blocks_date_check_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_strip" ADD CONSTRAINT "_pages_v_blocks_event_strip_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_strip" ADD CONSTRAINT "_pages_v_blocks_event_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pains_items" ADD CONSTRAINT "_pages_v_blocks_pains_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pains"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pains" ADD CONSTRAINT "_pages_v_blocks_pains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content" ADD CONSTRAINT "_pages_v_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_reviews" ADD CONSTRAINT "_pages_v_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_packages" ADD CONSTRAINT "_pages_v_blocks_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_hero_video_rotating_words" ADD CONSTRAINT "services_blocks_hero_video_rotating_words_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_hero_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_hero_video" ADD CONSTRAINT "services_blocks_hero_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero_video" ADD CONSTRAINT "services_blocks_hero_video_video_mobile_id_media_id_fk" FOREIGN KEY ("video_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero_video" ADD CONSTRAINT "services_blocks_hero_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero_video" ADD CONSTRAINT "services_blocks_hero_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_formats_list" ADD CONSTRAINT "services_blocks_formats_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_statement" ADD CONSTRAINT "services_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_clients_marquee" ADD CONSTRAINT "services_blocks_clients_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_showreel" ADD CONSTRAINT "services_blocks_showreel_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_showreel" ADD CONSTRAINT "services_blocks_showreel_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_showreel" ADD CONSTRAINT "services_blocks_showreel_review_id_reviews_id_fk" FOREIGN KEY ("review_id") REFERENCES "public"."reviews"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_showreel" ADD CONSTRAINT "services_blocks_showreel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_date_check" ADD CONSTRAINT "services_blocks_date_check_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_event_strip" ADD CONSTRAINT "services_blocks_event_strip_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_event_strip" ADD CONSTRAINT "services_blocks_event_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_gallery_images" ADD CONSTRAINT "services_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_gallery_images" ADD CONSTRAINT "services_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_gallery" ADD CONSTRAINT "services_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero_video_rotating_words" ADD CONSTRAINT "_services_v_blocks_hero_video_rotating_words_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_hero_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero_video" ADD CONSTRAINT "_services_v_blocks_hero_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero_video" ADD CONSTRAINT "_services_v_blocks_hero_video_video_mobile_id_media_id_fk" FOREIGN KEY ("video_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero_video" ADD CONSTRAINT "_services_v_blocks_hero_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero_video" ADD CONSTRAINT "_services_v_blocks_hero_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_formats_list" ADD CONSTRAINT "_services_v_blocks_formats_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_statement" ADD CONSTRAINT "_services_v_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_clients_marquee" ADD CONSTRAINT "_services_v_blocks_clients_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_showreel" ADD CONSTRAINT "_services_v_blocks_showreel_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_showreel" ADD CONSTRAINT "_services_v_blocks_showreel_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_showreel" ADD CONSTRAINT "_services_v_blocks_showreel_review_id_reviews_id_fk" FOREIGN KEY ("review_id") REFERENCES "public"."reviews"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_showreel" ADD CONSTRAINT "_services_v_blocks_showreel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_date_check" ADD CONSTRAINT "_services_v_blocks_date_check_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_event_strip" ADD CONSTRAINT "_services_v_blocks_event_strip_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_event_strip" ADD CONSTRAINT "_services_v_blocks_event_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_gallery_images" ADD CONSTRAINT "_services_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_gallery_images" ADD CONSTRAINT "_services_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_gallery" ADD CONSTRAINT "_services_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_hero_video_rotating_words" ADD CONSTRAINT "home_blocks_hero_video_rotating_words_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_hero_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_hero_video" ADD CONSTRAINT "home_blocks_hero_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_hero_video" ADD CONSTRAINT "home_blocks_hero_video_video_mobile_id_media_id_fk" FOREIGN KEY ("video_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_hero_video" ADD CONSTRAINT "home_blocks_hero_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_hero_video" ADD CONSTRAINT "home_blocks_hero_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_formats_list" ADD CONSTRAINT "home_blocks_formats_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_statement" ADD CONSTRAINT "home_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_clients_marquee" ADD CONSTRAINT "home_blocks_clients_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_showreel" ADD CONSTRAINT "home_blocks_showreel_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_showreel" ADD CONSTRAINT "home_blocks_showreel_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_showreel" ADD CONSTRAINT "home_blocks_showreel_review_id_reviews_id_fk" FOREIGN KEY ("review_id") REFERENCES "public"."reviews"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_showreel" ADD CONSTRAINT "home_blocks_showreel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_process_steps" ADD CONSTRAINT "home_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_process" ADD CONSTRAINT "home_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_date_check" ADD CONSTRAINT "home_blocks_date_check_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_event_strip" ADD CONSTRAINT "home_blocks_event_strip_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_event_strip" ADD CONSTRAINT "home_blocks_event_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_gallery_images" ADD CONSTRAINT "home_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_gallery_images" ADD CONSTRAINT "home_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_gallery" ADD CONSTRAINT "home_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_hero" ADD CONSTRAINT "home_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_hero" ADD CONSTRAINT "home_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_pains_items" ADD CONSTRAINT "home_blocks_pains_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_pains"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_pains" ADD CONSTRAINT "home_blocks_pains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_content" ADD CONSTRAINT "home_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_video" ADD CONSTRAINT "home_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_video" ADD CONSTRAINT "home_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_reviews" ADD CONSTRAINT "home_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_packages" ADD CONSTRAINT "home_blocks_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_faq_items" ADD CONSTRAINT "home_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_faq" ADD CONSTRAINT "home_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_cta" ADD CONSTRAINT "home_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_hero_video_rotating_words" ADD CONSTRAINT "_home_v_blocks_hero_video_rotating_words_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_hero_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_hero_video" ADD CONSTRAINT "_home_v_blocks_hero_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_hero_video" ADD CONSTRAINT "_home_v_blocks_hero_video_video_mobile_id_media_id_fk" FOREIGN KEY ("video_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_hero_video" ADD CONSTRAINT "_home_v_blocks_hero_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_hero_video" ADD CONSTRAINT "_home_v_blocks_hero_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_formats_list" ADD CONSTRAINT "_home_v_blocks_formats_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_statement" ADD CONSTRAINT "_home_v_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_clients_marquee" ADD CONSTRAINT "_home_v_blocks_clients_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_showreel" ADD CONSTRAINT "_home_v_blocks_showreel_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_showreel" ADD CONSTRAINT "_home_v_blocks_showreel_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_showreel" ADD CONSTRAINT "_home_v_blocks_showreel_review_id_reviews_id_fk" FOREIGN KEY ("review_id") REFERENCES "public"."reviews"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_showreel" ADD CONSTRAINT "_home_v_blocks_showreel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_process_steps" ADD CONSTRAINT "_home_v_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_process" ADD CONSTRAINT "_home_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_date_check" ADD CONSTRAINT "_home_v_blocks_date_check_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_event_strip" ADD CONSTRAINT "_home_v_blocks_event_strip_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_event_strip" ADD CONSTRAINT "_home_v_blocks_event_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_gallery_images" ADD CONSTRAINT "_home_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_gallery_images" ADD CONSTRAINT "_home_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_gallery" ADD CONSTRAINT "_home_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_hero" ADD CONSTRAINT "_home_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_hero" ADD CONSTRAINT "_home_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_pains_items" ADD CONSTRAINT "_home_v_blocks_pains_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_pains"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_pains" ADD CONSTRAINT "_home_v_blocks_pains_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_content" ADD CONSTRAINT "_home_v_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_video" ADD CONSTRAINT "_home_v_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_video" ADD CONSTRAINT "_home_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_reviews" ADD CONSTRAINT "_home_v_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_packages" ADD CONSTRAINT "_home_v_blocks_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_faq_items" ADD CONSTRAINT "_home_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_faq" ADD CONSTRAINT "_home_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_cta" ADD CONSTRAINT "_home_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav" ADD CONSTRAINT "header_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_nav" ADD CONSTRAINT "_header_v_version_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_rels" ADD CONSTRAINT "_header_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_header_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_rels" ADD CONSTRAINT "_header_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_rels" ADD CONSTRAINT "_header_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_rels" ADD CONSTRAINT "_header_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_rels" ADD CONSTRAINT "_header_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_links" ADD CONSTRAINT "footer_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_links" ADD CONSTRAINT "_footer_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_rels" ADD CONSTRAINT "_footer_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_form_event_types" ADD CONSTRAINT "settings_form_event_types_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_contact_bar_icons" ADD CONSTRAINT "settings_contact_bar_icons_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_rels" ADD CONSTRAINT "settings_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_rels" ADD CONSTRAINT "settings_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_rels" ADD CONSTRAINT "settings_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_rels" ADD CONSTRAINT "settings_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_rels" ADD CONSTRAINT "settings_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_settings_v_version_form_event_types" ADD CONSTRAINT "_settings_v_version_form_event_types_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_settings_v_version_contact_bar_icons" ADD CONSTRAINT "_settings_v_version_contact_bar_icons_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_settings_v" ADD CONSTRAINT "_settings_v_version_form_thank_you_page_id_pages_id_fk" FOREIGN KEY ("version_form_thank_you_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_settings_v" ADD CONSTRAINT "_settings_v_version_og_image_id_media_id_fk" FOREIGN KEY ("version_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_settings_v_rels" ADD CONSTRAINT "_settings_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_settings_v_rels" ADD CONSTRAINT "_settings_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_settings_v_rels" ADD CONSTRAINT "_settings_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_settings_v_rels" ADD CONSTRAINT "_settings_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_settings_v_rels" ADD CONSTRAINT "_settings_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_video_rotating_words_order_idx" ON "pages_blocks_hero_video_rotating_words" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_video_rotating_words_parent_id_idx" ON "pages_blocks_hero_video_rotating_words" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_video_order_idx" ON "pages_blocks_hero_video" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_video_parent_id_idx" ON "pages_blocks_hero_video" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_video_path_idx" ON "pages_blocks_hero_video" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_video_video_idx" ON "pages_blocks_hero_video" USING btree ("video_id");
  CREATE INDEX "pages_blocks_hero_video_video_mobile_idx" ON "pages_blocks_hero_video" USING btree ("video_mobile_id");
  CREATE INDEX "pages_blocks_hero_video_poster_idx" ON "pages_blocks_hero_video" USING btree ("poster_id");
  CREATE INDEX "pages_blocks_formats_list_order_idx" ON "pages_blocks_formats_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_formats_list_parent_id_idx" ON "pages_blocks_formats_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_formats_list_path_idx" ON "pages_blocks_formats_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_statement_order_idx" ON "pages_blocks_statement" USING btree ("_order");
  CREATE INDEX "pages_blocks_statement_parent_id_idx" ON "pages_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_statement_path_idx" ON "pages_blocks_statement" USING btree ("_path");
  CREATE INDEX "pages_blocks_clients_marquee_order_idx" ON "pages_blocks_clients_marquee" USING btree ("_order");
  CREATE INDEX "pages_blocks_clients_marquee_parent_id_idx" ON "pages_blocks_clients_marquee" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_clients_marquee_path_idx" ON "pages_blocks_clients_marquee" USING btree ("_path");
  CREATE INDEX "pages_blocks_showreel_order_idx" ON "pages_blocks_showreel" USING btree ("_order");
  CREATE INDEX "pages_blocks_showreel_parent_id_idx" ON "pages_blocks_showreel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_showreel_path_idx" ON "pages_blocks_showreel" USING btree ("_path");
  CREATE INDEX "pages_blocks_showreel_video_idx" ON "pages_blocks_showreel" USING btree ("video_id");
  CREATE INDEX "pages_blocks_showreel_poster_idx" ON "pages_blocks_showreel" USING btree ("poster_id");
  CREATE INDEX "pages_blocks_showreel_review_idx" ON "pages_blocks_showreel" USING btree ("review_id");
  CREATE INDEX "pages_blocks_process_steps_order_idx" ON "pages_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_process_steps_parent_id_idx" ON "pages_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_process_order_idx" ON "pages_blocks_process" USING btree ("_order");
  CREATE INDEX "pages_blocks_process_parent_id_idx" ON "pages_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_process_path_idx" ON "pages_blocks_process" USING btree ("_path");
  CREATE INDEX "pages_blocks_date_check_order_idx" ON "pages_blocks_date_check" USING btree ("_order");
  CREATE INDEX "pages_blocks_date_check_parent_id_idx" ON "pages_blocks_date_check" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_date_check_path_idx" ON "pages_blocks_date_check" USING btree ("_path");
  CREATE INDEX "pages_blocks_event_strip_order_idx" ON "pages_blocks_event_strip" USING btree ("_order");
  CREATE INDEX "pages_blocks_event_strip_parent_id_idx" ON "pages_blocks_event_strip" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_event_strip_path_idx" ON "pages_blocks_event_strip" USING btree ("_path");
  CREATE INDEX "pages_blocks_event_strip_event_idx" ON "pages_blocks_event_strip" USING btree ("event_id");
  CREATE INDEX "pages_blocks_gallery_images_order_idx" ON "pages_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_images_parent_id_idx" ON "pages_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_images_image_idx" ON "pages_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_image_idx" ON "pages_blocks_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_pains_items_order_idx" ON "pages_blocks_pains_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_pains_items_parent_id_idx" ON "pages_blocks_pains_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pains_order_idx" ON "pages_blocks_pains" USING btree ("_order");
  CREATE INDEX "pages_blocks_pains_parent_id_idx" ON "pages_blocks_pains" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pains_path_idx" ON "pages_blocks_pains" USING btree ("_path");
  CREATE INDEX "pages_blocks_content_order_idx" ON "pages_blocks_content" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_parent_id_idx" ON "pages_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_content_path_idx" ON "pages_blocks_content" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_order_idx" ON "pages_blocks_video" USING btree ("_order");
  CREATE INDEX "pages_blocks_video_parent_id_idx" ON "pages_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_path_idx" ON "pages_blocks_video" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_poster_idx" ON "pages_blocks_video" USING btree ("poster_id");
  CREATE INDEX "pages_blocks_reviews_order_idx" ON "pages_blocks_reviews" USING btree ("_order");
  CREATE INDEX "pages_blocks_reviews_parent_id_idx" ON "pages_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_reviews_path_idx" ON "pages_blocks_reviews" USING btree ("_path");
  CREATE INDEX "pages_blocks_packages_order_idx" ON "pages_blocks_packages" USING btree ("_order");
  CREATE INDEX "pages_blocks_packages_parent_id_idx" ON "pages_blocks_packages" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_packages_path_idx" ON "pages_blocks_packages" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id");
  CREATE INDEX "pages_rels_services_id_idx" ON "pages_rels" USING btree ("services_id");
  CREATE INDEX "pages_rels_events_id_idx" ON "pages_rels" USING btree ("events_id");
  CREATE INDEX "pages_rels_posts_id_idx" ON "pages_rels" USING btree ("posts_id");
  CREATE INDEX "pages_rels_clients_id_idx" ON "pages_rels" USING btree ("clients_id");
  CREATE INDEX "pages_rels_reviews_id_idx" ON "pages_rels" USING btree ("reviews_id");
  CREATE INDEX "pages_rels_packages_id_idx" ON "pages_rels" USING btree ("packages_id");
  CREATE INDEX "_pages_v_blocks_hero_video_rotating_words_order_idx" ON "_pages_v_blocks_hero_video_rotating_words" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_video_rotating_words_parent_id_idx" ON "_pages_v_blocks_hero_video_rotating_words" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_video_order_idx" ON "_pages_v_blocks_hero_video" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_video_parent_id_idx" ON "_pages_v_blocks_hero_video" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_video_path_idx" ON "_pages_v_blocks_hero_video" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_video_video_idx" ON "_pages_v_blocks_hero_video" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_hero_video_video_mobile_idx" ON "_pages_v_blocks_hero_video" USING btree ("video_mobile_id");
  CREATE INDEX "_pages_v_blocks_hero_video_poster_idx" ON "_pages_v_blocks_hero_video" USING btree ("poster_id");
  CREATE INDEX "_pages_v_blocks_formats_list_order_idx" ON "_pages_v_blocks_formats_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_formats_list_parent_id_idx" ON "_pages_v_blocks_formats_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_formats_list_path_idx" ON "_pages_v_blocks_formats_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_statement_order_idx" ON "_pages_v_blocks_statement" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_statement_parent_id_idx" ON "_pages_v_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_statement_path_idx" ON "_pages_v_blocks_statement" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_clients_marquee_order_idx" ON "_pages_v_blocks_clients_marquee" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_clients_marquee_parent_id_idx" ON "_pages_v_blocks_clients_marquee" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_clients_marquee_path_idx" ON "_pages_v_blocks_clients_marquee" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_showreel_order_idx" ON "_pages_v_blocks_showreel" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_showreel_parent_id_idx" ON "_pages_v_blocks_showreel" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_showreel_path_idx" ON "_pages_v_blocks_showreel" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_showreel_video_idx" ON "_pages_v_blocks_showreel" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_showreel_poster_idx" ON "_pages_v_blocks_showreel" USING btree ("poster_id");
  CREATE INDEX "_pages_v_blocks_showreel_review_idx" ON "_pages_v_blocks_showreel" USING btree ("review_id");
  CREATE INDEX "_pages_v_blocks_process_steps_order_idx" ON "_pages_v_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_process_steps_parent_id_idx" ON "_pages_v_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_process_order_idx" ON "_pages_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_process_parent_id_idx" ON "_pages_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_process_path_idx" ON "_pages_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_date_check_order_idx" ON "_pages_v_blocks_date_check" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_date_check_parent_id_idx" ON "_pages_v_blocks_date_check" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_date_check_path_idx" ON "_pages_v_blocks_date_check" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_event_strip_order_idx" ON "_pages_v_blocks_event_strip" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_event_strip_parent_id_idx" ON "_pages_v_blocks_event_strip" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_event_strip_path_idx" ON "_pages_v_blocks_event_strip" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_event_strip_event_idx" ON "_pages_v_blocks_event_strip" USING btree ("event_id");
  CREATE INDEX "_pages_v_blocks_gallery_images_order_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_images_parent_id_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_images_image_idx" ON "_pages_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_image_idx" ON "_pages_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_pains_items_order_idx" ON "_pages_v_blocks_pains_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pains_items_parent_id_idx" ON "_pages_v_blocks_pains_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pains_order_idx" ON "_pages_v_blocks_pains" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pains_parent_id_idx" ON "_pages_v_blocks_pains" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pains_path_idx" ON "_pages_v_blocks_pains" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_content_order_idx" ON "_pages_v_blocks_content" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_content_parent_id_idx" ON "_pages_v_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_content_path_idx" ON "_pages_v_blocks_content" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_order_idx" ON "_pages_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_video_parent_id_idx" ON "_pages_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_path_idx" ON "_pages_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_poster_idx" ON "_pages_v_blocks_video" USING btree ("poster_id");
  CREATE INDEX "_pages_v_blocks_reviews_order_idx" ON "_pages_v_blocks_reviews" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_reviews_parent_id_idx" ON "_pages_v_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_reviews_path_idx" ON "_pages_v_blocks_reviews" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_packages_order_idx" ON "_pages_v_blocks_packages" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_packages_parent_id_idx" ON "_pages_v_blocks_packages" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_packages_path_idx" ON "_pages_v_blocks_packages" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_items_order_idx" ON "_pages_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_items_parent_id_idx" ON "_pages_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_order_idx" ON "_pages_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_parent_id_idx" ON "_pages_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_path_idx" ON "_pages_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "_pages_v_rels" USING btree ("pages_id");
  CREATE INDEX "_pages_v_rels_services_id_idx" ON "_pages_v_rels" USING btree ("services_id");
  CREATE INDEX "_pages_v_rels_events_id_idx" ON "_pages_v_rels" USING btree ("events_id");
  CREATE INDEX "_pages_v_rels_posts_id_idx" ON "_pages_v_rels" USING btree ("posts_id");
  CREATE INDEX "_pages_v_rels_clients_id_idx" ON "_pages_v_rels" USING btree ("clients_id");
  CREATE INDEX "_pages_v_rels_reviews_id_idx" ON "_pages_v_rels" USING btree ("reviews_id");
  CREATE INDEX "_pages_v_rels_packages_id_idx" ON "_pages_v_rels" USING btree ("packages_id");
  CREATE INDEX "services_blocks_hero_video_rotating_words_order_idx" ON "services_blocks_hero_video_rotating_words" USING btree ("_order");
  CREATE INDEX "services_blocks_hero_video_rotating_words_parent_id_idx" ON "services_blocks_hero_video_rotating_words" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_hero_video_order_idx" ON "services_blocks_hero_video" USING btree ("_order");
  CREATE INDEX "services_blocks_hero_video_parent_id_idx" ON "services_blocks_hero_video" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_hero_video_path_idx" ON "services_blocks_hero_video" USING btree ("_path");
  CREATE INDEX "services_blocks_hero_video_video_idx" ON "services_blocks_hero_video" USING btree ("video_id");
  CREATE INDEX "services_blocks_hero_video_video_mobile_idx" ON "services_blocks_hero_video" USING btree ("video_mobile_id");
  CREATE INDEX "services_blocks_hero_video_poster_idx" ON "services_blocks_hero_video" USING btree ("poster_id");
  CREATE INDEX "services_blocks_formats_list_order_idx" ON "services_blocks_formats_list" USING btree ("_order");
  CREATE INDEX "services_blocks_formats_list_parent_id_idx" ON "services_blocks_formats_list" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_formats_list_path_idx" ON "services_blocks_formats_list" USING btree ("_path");
  CREATE INDEX "services_blocks_statement_order_idx" ON "services_blocks_statement" USING btree ("_order");
  CREATE INDEX "services_blocks_statement_parent_id_idx" ON "services_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_statement_path_idx" ON "services_blocks_statement" USING btree ("_path");
  CREATE INDEX "services_blocks_clients_marquee_order_idx" ON "services_blocks_clients_marquee" USING btree ("_order");
  CREATE INDEX "services_blocks_clients_marquee_parent_id_idx" ON "services_blocks_clients_marquee" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_clients_marquee_path_idx" ON "services_blocks_clients_marquee" USING btree ("_path");
  CREATE INDEX "services_blocks_showreel_order_idx" ON "services_blocks_showreel" USING btree ("_order");
  CREATE INDEX "services_blocks_showreel_parent_id_idx" ON "services_blocks_showreel" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_showreel_path_idx" ON "services_blocks_showreel" USING btree ("_path");
  CREATE INDEX "services_blocks_showreel_video_idx" ON "services_blocks_showreel" USING btree ("video_id");
  CREATE INDEX "services_blocks_showreel_poster_idx" ON "services_blocks_showreel" USING btree ("poster_id");
  CREATE INDEX "services_blocks_showreel_review_idx" ON "services_blocks_showreel" USING btree ("review_id");
  CREATE INDEX "services_blocks_date_check_order_idx" ON "services_blocks_date_check" USING btree ("_order");
  CREATE INDEX "services_blocks_date_check_parent_id_idx" ON "services_blocks_date_check" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_date_check_path_idx" ON "services_blocks_date_check" USING btree ("_path");
  CREATE INDEX "services_blocks_event_strip_order_idx" ON "services_blocks_event_strip" USING btree ("_order");
  CREATE INDEX "services_blocks_event_strip_parent_id_idx" ON "services_blocks_event_strip" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_event_strip_path_idx" ON "services_blocks_event_strip" USING btree ("_path");
  CREATE INDEX "services_blocks_event_strip_event_idx" ON "services_blocks_event_strip" USING btree ("event_id");
  CREATE INDEX "services_blocks_gallery_images_order_idx" ON "services_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "services_blocks_gallery_images_parent_id_idx" ON "services_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_gallery_images_image_idx" ON "services_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "services_blocks_gallery_order_idx" ON "services_blocks_gallery" USING btree ("_order");
  CREATE INDEX "services_blocks_gallery_parent_id_idx" ON "services_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_gallery_path_idx" ON "services_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_hero_video_rotating_words_order_idx" ON "_services_v_blocks_hero_video_rotating_words" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_hero_video_rotating_words_parent_id_idx" ON "_services_v_blocks_hero_video_rotating_words" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_hero_video_order_idx" ON "_services_v_blocks_hero_video" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_hero_video_parent_id_idx" ON "_services_v_blocks_hero_video" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_hero_video_path_idx" ON "_services_v_blocks_hero_video" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_hero_video_video_idx" ON "_services_v_blocks_hero_video" USING btree ("video_id");
  CREATE INDEX "_services_v_blocks_hero_video_video_mobile_idx" ON "_services_v_blocks_hero_video" USING btree ("video_mobile_id");
  CREATE INDEX "_services_v_blocks_hero_video_poster_idx" ON "_services_v_blocks_hero_video" USING btree ("poster_id");
  CREATE INDEX "_services_v_blocks_formats_list_order_idx" ON "_services_v_blocks_formats_list" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_formats_list_parent_id_idx" ON "_services_v_blocks_formats_list" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_formats_list_path_idx" ON "_services_v_blocks_formats_list" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_statement_order_idx" ON "_services_v_blocks_statement" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_statement_parent_id_idx" ON "_services_v_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_statement_path_idx" ON "_services_v_blocks_statement" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_clients_marquee_order_idx" ON "_services_v_blocks_clients_marquee" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_clients_marquee_parent_id_idx" ON "_services_v_blocks_clients_marquee" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_clients_marquee_path_idx" ON "_services_v_blocks_clients_marquee" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_showreel_order_idx" ON "_services_v_blocks_showreel" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_showreel_parent_id_idx" ON "_services_v_blocks_showreel" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_showreel_path_idx" ON "_services_v_blocks_showreel" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_showreel_video_idx" ON "_services_v_blocks_showreel" USING btree ("video_id");
  CREATE INDEX "_services_v_blocks_showreel_poster_idx" ON "_services_v_blocks_showreel" USING btree ("poster_id");
  CREATE INDEX "_services_v_blocks_showreel_review_idx" ON "_services_v_blocks_showreel" USING btree ("review_id");
  CREATE INDEX "_services_v_blocks_date_check_order_idx" ON "_services_v_blocks_date_check" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_date_check_parent_id_idx" ON "_services_v_blocks_date_check" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_date_check_path_idx" ON "_services_v_blocks_date_check" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_event_strip_order_idx" ON "_services_v_blocks_event_strip" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_event_strip_parent_id_idx" ON "_services_v_blocks_event_strip" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_event_strip_path_idx" ON "_services_v_blocks_event_strip" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_event_strip_event_idx" ON "_services_v_blocks_event_strip" USING btree ("event_id");
  CREATE INDEX "_services_v_blocks_gallery_images_order_idx" ON "_services_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_gallery_images_parent_id_idx" ON "_services_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_gallery_images_image_idx" ON "_services_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_services_v_blocks_gallery_order_idx" ON "_services_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_gallery_parent_id_idx" ON "_services_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_gallery_path_idx" ON "_services_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "home_blocks_hero_video_rotating_words_order_idx" ON "home_blocks_hero_video_rotating_words" USING btree ("_order");
  CREATE INDEX "home_blocks_hero_video_rotating_words_parent_id_idx" ON "home_blocks_hero_video_rotating_words" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_hero_video_order_idx" ON "home_blocks_hero_video" USING btree ("_order");
  CREATE INDEX "home_blocks_hero_video_parent_id_idx" ON "home_blocks_hero_video" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_hero_video_path_idx" ON "home_blocks_hero_video" USING btree ("_path");
  CREATE INDEX "home_blocks_hero_video_video_idx" ON "home_blocks_hero_video" USING btree ("video_id");
  CREATE INDEX "home_blocks_hero_video_video_mobile_idx" ON "home_blocks_hero_video" USING btree ("video_mobile_id");
  CREATE INDEX "home_blocks_hero_video_poster_idx" ON "home_blocks_hero_video" USING btree ("poster_id");
  CREATE INDEX "home_blocks_formats_list_order_idx" ON "home_blocks_formats_list" USING btree ("_order");
  CREATE INDEX "home_blocks_formats_list_parent_id_idx" ON "home_blocks_formats_list" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_formats_list_path_idx" ON "home_blocks_formats_list" USING btree ("_path");
  CREATE INDEX "home_blocks_statement_order_idx" ON "home_blocks_statement" USING btree ("_order");
  CREATE INDEX "home_blocks_statement_parent_id_idx" ON "home_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_statement_path_idx" ON "home_blocks_statement" USING btree ("_path");
  CREATE INDEX "home_blocks_clients_marquee_order_idx" ON "home_blocks_clients_marquee" USING btree ("_order");
  CREATE INDEX "home_blocks_clients_marquee_parent_id_idx" ON "home_blocks_clients_marquee" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_clients_marquee_path_idx" ON "home_blocks_clients_marquee" USING btree ("_path");
  CREATE INDEX "home_blocks_showreel_order_idx" ON "home_blocks_showreel" USING btree ("_order");
  CREATE INDEX "home_blocks_showreel_parent_id_idx" ON "home_blocks_showreel" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_showreel_path_idx" ON "home_blocks_showreel" USING btree ("_path");
  CREATE INDEX "home_blocks_showreel_video_idx" ON "home_blocks_showreel" USING btree ("video_id");
  CREATE INDEX "home_blocks_showreel_poster_idx" ON "home_blocks_showreel" USING btree ("poster_id");
  CREATE INDEX "home_blocks_showreel_review_idx" ON "home_blocks_showreel" USING btree ("review_id");
  CREATE INDEX "home_blocks_process_steps_order_idx" ON "home_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "home_blocks_process_steps_parent_id_idx" ON "home_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_process_order_idx" ON "home_blocks_process" USING btree ("_order");
  CREATE INDEX "home_blocks_process_parent_id_idx" ON "home_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_process_path_idx" ON "home_blocks_process" USING btree ("_path");
  CREATE INDEX "home_blocks_date_check_order_idx" ON "home_blocks_date_check" USING btree ("_order");
  CREATE INDEX "home_blocks_date_check_parent_id_idx" ON "home_blocks_date_check" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_date_check_path_idx" ON "home_blocks_date_check" USING btree ("_path");
  CREATE INDEX "home_blocks_event_strip_order_idx" ON "home_blocks_event_strip" USING btree ("_order");
  CREATE INDEX "home_blocks_event_strip_parent_id_idx" ON "home_blocks_event_strip" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_event_strip_path_idx" ON "home_blocks_event_strip" USING btree ("_path");
  CREATE INDEX "home_blocks_event_strip_event_idx" ON "home_blocks_event_strip" USING btree ("event_id");
  CREATE INDEX "home_blocks_gallery_images_order_idx" ON "home_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "home_blocks_gallery_images_parent_id_idx" ON "home_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_gallery_images_image_idx" ON "home_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "home_blocks_gallery_order_idx" ON "home_blocks_gallery" USING btree ("_order");
  CREATE INDEX "home_blocks_gallery_parent_id_idx" ON "home_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_gallery_path_idx" ON "home_blocks_gallery" USING btree ("_path");
  CREATE INDEX "home_blocks_hero_order_idx" ON "home_blocks_hero" USING btree ("_order");
  CREATE INDEX "home_blocks_hero_parent_id_idx" ON "home_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_hero_path_idx" ON "home_blocks_hero" USING btree ("_path");
  CREATE INDEX "home_blocks_hero_image_idx" ON "home_blocks_hero" USING btree ("image_id");
  CREATE INDEX "home_blocks_pains_items_order_idx" ON "home_blocks_pains_items" USING btree ("_order");
  CREATE INDEX "home_blocks_pains_items_parent_id_idx" ON "home_blocks_pains_items" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_pains_order_idx" ON "home_blocks_pains" USING btree ("_order");
  CREATE INDEX "home_blocks_pains_parent_id_idx" ON "home_blocks_pains" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_pains_path_idx" ON "home_blocks_pains" USING btree ("_path");
  CREATE INDEX "home_blocks_content_order_idx" ON "home_blocks_content" USING btree ("_order");
  CREATE INDEX "home_blocks_content_parent_id_idx" ON "home_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_content_path_idx" ON "home_blocks_content" USING btree ("_path");
  CREATE INDEX "home_blocks_video_order_idx" ON "home_blocks_video" USING btree ("_order");
  CREATE INDEX "home_blocks_video_parent_id_idx" ON "home_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_video_path_idx" ON "home_blocks_video" USING btree ("_path");
  CREATE INDEX "home_blocks_video_poster_idx" ON "home_blocks_video" USING btree ("poster_id");
  CREATE INDEX "home_blocks_reviews_order_idx" ON "home_blocks_reviews" USING btree ("_order");
  CREATE INDEX "home_blocks_reviews_parent_id_idx" ON "home_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_reviews_path_idx" ON "home_blocks_reviews" USING btree ("_path");
  CREATE INDEX "home_blocks_packages_order_idx" ON "home_blocks_packages" USING btree ("_order");
  CREATE INDEX "home_blocks_packages_parent_id_idx" ON "home_blocks_packages" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_packages_path_idx" ON "home_blocks_packages" USING btree ("_path");
  CREATE INDEX "home_blocks_faq_items_order_idx" ON "home_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "home_blocks_faq_items_parent_id_idx" ON "home_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_faq_order_idx" ON "home_blocks_faq" USING btree ("_order");
  CREATE INDEX "home_blocks_faq_parent_id_idx" ON "home_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_faq_path_idx" ON "home_blocks_faq" USING btree ("_path");
  CREATE INDEX "home_blocks_cta_order_idx" ON "home_blocks_cta" USING btree ("_order");
  CREATE INDEX "home_blocks_cta_parent_id_idx" ON "home_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_cta_path_idx" ON "home_blocks_cta" USING btree ("_path");
  CREATE INDEX "home_rels_order_idx" ON "home_rels" USING btree ("order");
  CREATE INDEX "home_rels_parent_idx" ON "home_rels" USING btree ("parent_id");
  CREATE INDEX "home_rels_path_idx" ON "home_rels" USING btree ("path");
  CREATE INDEX "home_rels_pages_id_idx" ON "home_rels" USING btree ("pages_id");
  CREATE INDEX "home_rels_services_id_idx" ON "home_rels" USING btree ("services_id");
  CREATE INDEX "home_rels_events_id_idx" ON "home_rels" USING btree ("events_id");
  CREATE INDEX "home_rels_posts_id_idx" ON "home_rels" USING btree ("posts_id");
  CREATE INDEX "home_rels_clients_id_idx" ON "home_rels" USING btree ("clients_id");
  CREATE INDEX "home_rels_reviews_id_idx" ON "home_rels" USING btree ("reviews_id");
  CREATE INDEX "home_rels_packages_id_idx" ON "home_rels" USING btree ("packages_id");
  CREATE INDEX "_home_v_blocks_hero_video_rotating_words_order_idx" ON "_home_v_blocks_hero_video_rotating_words" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_hero_video_rotating_words_parent_id_idx" ON "_home_v_blocks_hero_video_rotating_words" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_hero_video_order_idx" ON "_home_v_blocks_hero_video" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_hero_video_parent_id_idx" ON "_home_v_blocks_hero_video" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_hero_video_path_idx" ON "_home_v_blocks_hero_video" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_hero_video_video_idx" ON "_home_v_blocks_hero_video" USING btree ("video_id");
  CREATE INDEX "_home_v_blocks_hero_video_video_mobile_idx" ON "_home_v_blocks_hero_video" USING btree ("video_mobile_id");
  CREATE INDEX "_home_v_blocks_hero_video_poster_idx" ON "_home_v_blocks_hero_video" USING btree ("poster_id");
  CREATE INDEX "_home_v_blocks_formats_list_order_idx" ON "_home_v_blocks_formats_list" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_formats_list_parent_id_idx" ON "_home_v_blocks_formats_list" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_formats_list_path_idx" ON "_home_v_blocks_formats_list" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_statement_order_idx" ON "_home_v_blocks_statement" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_statement_parent_id_idx" ON "_home_v_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_statement_path_idx" ON "_home_v_blocks_statement" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_clients_marquee_order_idx" ON "_home_v_blocks_clients_marquee" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_clients_marquee_parent_id_idx" ON "_home_v_blocks_clients_marquee" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_clients_marquee_path_idx" ON "_home_v_blocks_clients_marquee" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_showreel_order_idx" ON "_home_v_blocks_showreel" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_showreel_parent_id_idx" ON "_home_v_blocks_showreel" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_showreel_path_idx" ON "_home_v_blocks_showreel" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_showreel_video_idx" ON "_home_v_blocks_showreel" USING btree ("video_id");
  CREATE INDEX "_home_v_blocks_showreel_poster_idx" ON "_home_v_blocks_showreel" USING btree ("poster_id");
  CREATE INDEX "_home_v_blocks_showreel_review_idx" ON "_home_v_blocks_showreel" USING btree ("review_id");
  CREATE INDEX "_home_v_blocks_process_steps_order_idx" ON "_home_v_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_process_steps_parent_id_idx" ON "_home_v_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_process_order_idx" ON "_home_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_process_parent_id_idx" ON "_home_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_process_path_idx" ON "_home_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_date_check_order_idx" ON "_home_v_blocks_date_check" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_date_check_parent_id_idx" ON "_home_v_blocks_date_check" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_date_check_path_idx" ON "_home_v_blocks_date_check" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_event_strip_order_idx" ON "_home_v_blocks_event_strip" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_event_strip_parent_id_idx" ON "_home_v_blocks_event_strip" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_event_strip_path_idx" ON "_home_v_blocks_event_strip" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_event_strip_event_idx" ON "_home_v_blocks_event_strip" USING btree ("event_id");
  CREATE INDEX "_home_v_blocks_gallery_images_order_idx" ON "_home_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_gallery_images_parent_id_idx" ON "_home_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_gallery_images_image_idx" ON "_home_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_home_v_blocks_gallery_order_idx" ON "_home_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_gallery_parent_id_idx" ON "_home_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_gallery_path_idx" ON "_home_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_hero_order_idx" ON "_home_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_hero_parent_id_idx" ON "_home_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_hero_path_idx" ON "_home_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_hero_image_idx" ON "_home_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_home_v_blocks_pains_items_order_idx" ON "_home_v_blocks_pains_items" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_pains_items_parent_id_idx" ON "_home_v_blocks_pains_items" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_pains_order_idx" ON "_home_v_blocks_pains" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_pains_parent_id_idx" ON "_home_v_blocks_pains" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_pains_path_idx" ON "_home_v_blocks_pains" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_content_order_idx" ON "_home_v_blocks_content" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_content_parent_id_idx" ON "_home_v_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_content_path_idx" ON "_home_v_blocks_content" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_video_order_idx" ON "_home_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_video_parent_id_idx" ON "_home_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_video_path_idx" ON "_home_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_video_poster_idx" ON "_home_v_blocks_video" USING btree ("poster_id");
  CREATE INDEX "_home_v_blocks_reviews_order_idx" ON "_home_v_blocks_reviews" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_reviews_parent_id_idx" ON "_home_v_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_reviews_path_idx" ON "_home_v_blocks_reviews" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_packages_order_idx" ON "_home_v_blocks_packages" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_packages_parent_id_idx" ON "_home_v_blocks_packages" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_packages_path_idx" ON "_home_v_blocks_packages" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_faq_items_order_idx" ON "_home_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_faq_items_parent_id_idx" ON "_home_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_faq_order_idx" ON "_home_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_faq_parent_id_idx" ON "_home_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_faq_path_idx" ON "_home_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_cta_order_idx" ON "_home_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_cta_parent_id_idx" ON "_home_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_cta_path_idx" ON "_home_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_home_v_rels_order_idx" ON "_home_v_rels" USING btree ("order");
  CREATE INDEX "_home_v_rels_parent_idx" ON "_home_v_rels" USING btree ("parent_id");
  CREATE INDEX "_home_v_rels_path_idx" ON "_home_v_rels" USING btree ("path");
  CREATE INDEX "_home_v_rels_pages_id_idx" ON "_home_v_rels" USING btree ("pages_id");
  CREATE INDEX "_home_v_rels_services_id_idx" ON "_home_v_rels" USING btree ("services_id");
  CREATE INDEX "_home_v_rels_events_id_idx" ON "_home_v_rels" USING btree ("events_id");
  CREATE INDEX "_home_v_rels_posts_id_idx" ON "_home_v_rels" USING btree ("posts_id");
  CREATE INDEX "_home_v_rels_clients_id_idx" ON "_home_v_rels" USING btree ("clients_id");
  CREATE INDEX "_home_v_rels_reviews_id_idx" ON "_home_v_rels" USING btree ("reviews_id");
  CREATE INDEX "_home_v_rels_packages_id_idx" ON "_home_v_rels" USING btree ("packages_id");
  CREATE INDEX "header_nav_order_idx" ON "header_nav" USING btree ("_order");
  CREATE INDEX "header_nav_parent_id_idx" ON "header_nav" USING btree ("_parent_id");
  CREATE INDEX "header_rels_order_idx" ON "header_rels" USING btree ("order");
  CREATE INDEX "header_rels_parent_idx" ON "header_rels" USING btree ("parent_id");
  CREATE INDEX "header_rels_path_idx" ON "header_rels" USING btree ("path");
  CREATE INDEX "header_rels_pages_id_idx" ON "header_rels" USING btree ("pages_id");
  CREATE INDEX "header_rels_services_id_idx" ON "header_rels" USING btree ("services_id");
  CREATE INDEX "header_rels_events_id_idx" ON "header_rels" USING btree ("events_id");
  CREATE INDEX "header_rels_posts_id_idx" ON "header_rels" USING btree ("posts_id");
  CREATE INDEX "_header_v_version_nav_order_idx" ON "_header_v_version_nav" USING btree ("_order");
  CREATE INDEX "_header_v_version_nav_parent_id_idx" ON "_header_v_version_nav" USING btree ("_parent_id");
  CREATE INDEX "_header_v_created_at_idx" ON "_header_v" USING btree ("created_at");
  CREATE INDEX "_header_v_updated_at_idx" ON "_header_v" USING btree ("updated_at");
  CREATE INDEX "_header_v_rels_order_idx" ON "_header_v_rels" USING btree ("order");
  CREATE INDEX "_header_v_rels_parent_idx" ON "_header_v_rels" USING btree ("parent_id");
  CREATE INDEX "_header_v_rels_path_idx" ON "_header_v_rels" USING btree ("path");
  CREATE INDEX "_header_v_rels_pages_id_idx" ON "_header_v_rels" USING btree ("pages_id");
  CREATE INDEX "_header_v_rels_services_id_idx" ON "_header_v_rels" USING btree ("services_id");
  CREATE INDEX "_header_v_rels_events_id_idx" ON "_header_v_rels" USING btree ("events_id");
  CREATE INDEX "_header_v_rels_posts_id_idx" ON "_header_v_rels" USING btree ("posts_id");
  CREATE INDEX "footer_links_order_idx" ON "footer_links" USING btree ("_order");
  CREATE INDEX "footer_links_parent_id_idx" ON "footer_links" USING btree ("_parent_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id");
  CREATE INDEX "footer_rels_services_id_idx" ON "footer_rels" USING btree ("services_id");
  CREATE INDEX "footer_rels_events_id_idx" ON "footer_rels" USING btree ("events_id");
  CREATE INDEX "footer_rels_posts_id_idx" ON "footer_rels" USING btree ("posts_id");
  CREATE INDEX "_footer_v_version_links_order_idx" ON "_footer_v_version_links" USING btree ("_order");
  CREATE INDEX "_footer_v_version_links_parent_id_idx" ON "_footer_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_created_at_idx" ON "_footer_v" USING btree ("created_at");
  CREATE INDEX "_footer_v_updated_at_idx" ON "_footer_v" USING btree ("updated_at");
  CREATE INDEX "_footer_v_rels_order_idx" ON "_footer_v_rels" USING btree ("order");
  CREATE INDEX "_footer_v_rels_parent_idx" ON "_footer_v_rels" USING btree ("parent_id");
  CREATE INDEX "_footer_v_rels_path_idx" ON "_footer_v_rels" USING btree ("path");
  CREATE INDEX "_footer_v_rels_pages_id_idx" ON "_footer_v_rels" USING btree ("pages_id");
  CREATE INDEX "_footer_v_rels_services_id_idx" ON "_footer_v_rels" USING btree ("services_id");
  CREATE INDEX "_footer_v_rels_events_id_idx" ON "_footer_v_rels" USING btree ("events_id");
  CREATE INDEX "_footer_v_rels_posts_id_idx" ON "_footer_v_rels" USING btree ("posts_id");
  CREATE INDEX "settings_form_event_types_order_idx" ON "settings_form_event_types" USING btree ("_order");
  CREATE INDEX "settings_form_event_types_parent_id_idx" ON "settings_form_event_types" USING btree ("_parent_id");
  CREATE INDEX "settings_contact_bar_icons_order_idx" ON "settings_contact_bar_icons" USING btree ("order");
  CREATE INDEX "settings_contact_bar_icons_parent_idx" ON "settings_contact_bar_icons" USING btree ("parent_id");
  CREATE INDEX "settings_rels_order_idx" ON "settings_rels" USING btree ("order");
  CREATE INDEX "settings_rels_parent_idx" ON "settings_rels" USING btree ("parent_id");
  CREATE INDEX "settings_rels_path_idx" ON "settings_rels" USING btree ("path");
  CREATE INDEX "settings_rels_pages_id_idx" ON "settings_rels" USING btree ("pages_id");
  CREATE INDEX "settings_rels_services_id_idx" ON "settings_rels" USING btree ("services_id");
  CREATE INDEX "settings_rels_events_id_idx" ON "settings_rels" USING btree ("events_id");
  CREATE INDEX "settings_rels_posts_id_idx" ON "settings_rels" USING btree ("posts_id");
  CREATE INDEX "_settings_v_version_form_event_types_order_idx" ON "_settings_v_version_form_event_types" USING btree ("_order");
  CREATE INDEX "_settings_v_version_form_event_types_parent_id_idx" ON "_settings_v_version_form_event_types" USING btree ("_parent_id");
  CREATE INDEX "_settings_v_version_contact_bar_icons_order_idx" ON "_settings_v_version_contact_bar_icons" USING btree ("order");
  CREATE INDEX "_settings_v_version_contact_bar_icons_parent_idx" ON "_settings_v_version_contact_bar_icons" USING btree ("parent_id");
  CREATE INDEX "_settings_v_version_form_version_form_thank_you_page_idx" ON "_settings_v" USING btree ("version_form_thank_you_page_id");
  CREATE INDEX "_settings_v_version_version_og_image_idx" ON "_settings_v" USING btree ("version_og_image_id");
  CREATE INDEX "_settings_v_created_at_idx" ON "_settings_v" USING btree ("created_at");
  CREATE INDEX "_settings_v_updated_at_idx" ON "_settings_v" USING btree ("updated_at");
  CREATE INDEX "_settings_v_rels_order_idx" ON "_settings_v_rels" USING btree ("order");
  CREATE INDEX "_settings_v_rels_parent_idx" ON "_settings_v_rels" USING btree ("parent_id");
  CREATE INDEX "_settings_v_rels_path_idx" ON "_settings_v_rels" USING btree ("path");
  CREATE INDEX "_settings_v_rels_pages_id_idx" ON "_settings_v_rels" USING btree ("pages_id");
  CREATE INDEX "_settings_v_rels_services_id_idx" ON "_settings_v_rels" USING btree ("services_id");
  CREATE INDEX "_settings_v_rels_events_id_idx" ON "_settings_v_rels" USING btree ("events_id");
  CREATE INDEX "_settings_v_rels_posts_id_idx" ON "_settings_v_rels" USING btree ("posts_id");
  ALTER TABLE "services" ADD CONSTRAINT "services_hover_image_id_media_id_fk" FOREIGN KEY ("hover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_hover_image_id_media_id_fk" FOREIGN KEY ("version_hover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_form_thank_you_page_id_pages_id_fk" FOREIGN KEY ("form_thank_you_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_og_image_id_media_id_fk" FOREIGN KEY ("og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "services_hover_image_idx" ON "services" USING btree ("hover_image_id");
  CREATE INDEX "services_rels_pages_id_idx" ON "services_rels" USING btree ("pages_id");
  CREATE INDEX "services_rels_services_id_idx" ON "services_rels" USING btree ("services_id");
  CREATE INDEX "services_rels_events_id_idx" ON "services_rels" USING btree ("events_id");
  CREATE INDEX "services_rels_posts_id_idx" ON "services_rels" USING btree ("posts_id");
  CREATE INDEX "services_rels_clients_id_idx" ON "services_rels" USING btree ("clients_id");
  CREATE INDEX "_services_v_version_version_hover_image_idx" ON "_services_v" USING btree ("version_hover_image_id");
  CREATE INDEX "_services_v_autosave_idx" ON "_services_v" USING btree ("autosave");
  CREATE INDEX "_services_v_rels_pages_id_idx" ON "_services_v_rels" USING btree ("pages_id");
  CREATE INDEX "_services_v_rels_services_id_idx" ON "_services_v_rels" USING btree ("services_id");
  CREATE INDEX "_services_v_rels_events_id_idx" ON "_services_v_rels" USING btree ("events_id");
  CREATE INDEX "_services_v_rels_posts_id_idx" ON "_services_v_rels" USING btree ("posts_id");
  CREATE INDEX "_services_v_rels_clients_id_idx" ON "_services_v_rels" USING btree ("clients_id");
  CREATE INDEX "_events_v_autosave_idx" ON "_events_v" USING btree ("autosave");
  CREATE INDEX "media_poster_idx" ON "media" USING btree ("poster_id");
  CREATE INDEX "media_sizes_thumb_avif_sizes_thumb_avif_filename_idx" ON "media" USING btree ("sizes_thumb_avif_filename");
  CREATE INDEX "media_sizes_card_avif_sizes_card_avif_filename_idx" ON "media" USING btree ("sizes_card_avif_filename");
  CREATE INDEX "media_sizes_wide_avif_sizes_wide_avif_filename_idx" ON "media" USING btree ("sizes_wide_avif_filename");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "home__status_idx" ON "home" USING btree ("_status");
  CREATE INDEX "_home_v_version_version__status_idx" ON "_home_v" USING btree ("version__status");
  CREATE INDEX "_home_v_latest_idx" ON "_home_v" USING btree ("latest");
  CREATE INDEX "_home_v_autosave_idx" ON "_home_v" USING btree ("autosave");
  CREATE INDEX "settings_form_form_thank_you_page_idx" ON "settings" USING btree ("form_thank_you_page_id");
  CREATE INDEX "settings_og_image_idx" ON "settings" USING btree ("og_image_id");
  ALTER TABLE "services_blocks_hero" DROP COLUMN IF EXISTS "cta_label";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN IF EXISTS "cta_label";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero_video_rotating_words" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_formats_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_clients_marquee" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_showreel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_process" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_date_check" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pains_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pains" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_packages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_hero_video_rotating_words" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_hero_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_formats_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_clients_marquee" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_showreel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_process" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_date_check" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pains_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pains" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_packages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_hero_video_rotating_words" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_hero_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_formats_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_clients_marquee" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_showreel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_date_check" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_event_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_hero_video_rotating_words" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_hero_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_formats_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_clients_marquee" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_showreel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_date_check" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_event_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs_log" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_hero_video_rotating_words" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_hero_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_formats_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_clients_marquee" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_showreel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_process" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_date_check" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_event_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_pains_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_pains" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_packages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_hero_video_rotating_words" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_hero_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_formats_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_clients_marquee" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_showreel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_process" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_date_check" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_event_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_pains_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_pains" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_packages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_nav" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_version_nav" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_form_event_types" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_contact_bar_icons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_settings_v_version_form_event_types" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_settings_v_version_contact_bar_icons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_settings_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_settings_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_hero_video_rotating_words" CASCADE;
  DROP TABLE "pages_blocks_hero_video" CASCADE;
  DROP TABLE "pages_blocks_formats_list" CASCADE;
  DROP TABLE "pages_blocks_statement" CASCADE;
  DROP TABLE "pages_blocks_clients_marquee" CASCADE;
  DROP TABLE "pages_blocks_showreel" CASCADE;
  DROP TABLE "pages_blocks_process_steps" CASCADE;
  DROP TABLE "pages_blocks_process" CASCADE;
  DROP TABLE "pages_blocks_date_check" CASCADE;
  DROP TABLE "pages_blocks_event_strip" CASCADE;
  DROP TABLE "pages_blocks_gallery_images" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_pains_items" CASCADE;
  DROP TABLE "pages_blocks_pains" CASCADE;
  DROP TABLE "pages_blocks_content" CASCADE;
  DROP TABLE "pages_blocks_video" CASCADE;
  DROP TABLE "pages_blocks_reviews" CASCADE;
  DROP TABLE "pages_blocks_packages" CASCADE;
  DROP TABLE "pages_blocks_faq_items" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_video_rotating_words" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_video" CASCADE;
  DROP TABLE "_pages_v_blocks_formats_list" CASCADE;
  DROP TABLE "_pages_v_blocks_statement" CASCADE;
  DROP TABLE "_pages_v_blocks_clients_marquee" CASCADE;
  DROP TABLE "_pages_v_blocks_showreel" CASCADE;
  DROP TABLE "_pages_v_blocks_process_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_process" CASCADE;
  DROP TABLE "_pages_v_blocks_date_check" CASCADE;
  DROP TABLE "_pages_v_blocks_event_strip" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_pains_items" CASCADE;
  DROP TABLE "_pages_v_blocks_pains" CASCADE;
  DROP TABLE "_pages_v_blocks_content" CASCADE;
  DROP TABLE "_pages_v_blocks_video" CASCADE;
  DROP TABLE "_pages_v_blocks_reviews" CASCADE;
  DROP TABLE "_pages_v_blocks_packages" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_cta" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "services_blocks_hero_video_rotating_words" CASCADE;
  DROP TABLE "services_blocks_hero_video" CASCADE;
  DROP TABLE "services_blocks_formats_list" CASCADE;
  DROP TABLE "services_blocks_statement" CASCADE;
  DROP TABLE "services_blocks_clients_marquee" CASCADE;
  DROP TABLE "services_blocks_showreel" CASCADE;
  DROP TABLE "services_blocks_date_check" CASCADE;
  DROP TABLE "services_blocks_event_strip" CASCADE;
  DROP TABLE "services_blocks_gallery_images" CASCADE;
  DROP TABLE "services_blocks_gallery" CASCADE;
  DROP TABLE "_services_v_blocks_hero_video_rotating_words" CASCADE;
  DROP TABLE "_services_v_blocks_hero_video" CASCADE;
  DROP TABLE "_services_v_blocks_formats_list" CASCADE;
  DROP TABLE "_services_v_blocks_statement" CASCADE;
  DROP TABLE "_services_v_blocks_clients_marquee" CASCADE;
  DROP TABLE "_services_v_blocks_showreel" CASCADE;
  DROP TABLE "_services_v_blocks_date_check" CASCADE;
  DROP TABLE "_services_v_blocks_event_strip" CASCADE;
  DROP TABLE "_services_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_services_v_blocks_gallery" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "home_blocks_hero_video_rotating_words" CASCADE;
  DROP TABLE "home_blocks_hero_video" CASCADE;
  DROP TABLE "home_blocks_formats_list" CASCADE;
  DROP TABLE "home_blocks_statement" CASCADE;
  DROP TABLE "home_blocks_clients_marquee" CASCADE;
  DROP TABLE "home_blocks_showreel" CASCADE;
  DROP TABLE "home_blocks_process_steps" CASCADE;
  DROP TABLE "home_blocks_process" CASCADE;
  DROP TABLE "home_blocks_date_check" CASCADE;
  DROP TABLE "home_blocks_event_strip" CASCADE;
  DROP TABLE "home_blocks_gallery_images" CASCADE;
  DROP TABLE "home_blocks_gallery" CASCADE;
  DROP TABLE "home_blocks_hero" CASCADE;
  DROP TABLE "home_blocks_pains_items" CASCADE;
  DROP TABLE "home_blocks_pains" CASCADE;
  DROP TABLE "home_blocks_content" CASCADE;
  DROP TABLE "home_blocks_video" CASCADE;
  DROP TABLE "home_blocks_reviews" CASCADE;
  DROP TABLE "home_blocks_packages" CASCADE;
  DROP TABLE "home_blocks_faq_items" CASCADE;
  DROP TABLE "home_blocks_faq" CASCADE;
  DROP TABLE "home_blocks_cta" CASCADE;
  DROP TABLE "home_rels" CASCADE;
  DROP TABLE "_home_v_blocks_hero_video_rotating_words" CASCADE;
  DROP TABLE "_home_v_blocks_hero_video" CASCADE;
  DROP TABLE "_home_v_blocks_formats_list" CASCADE;
  DROP TABLE "_home_v_blocks_statement" CASCADE;
  DROP TABLE "_home_v_blocks_clients_marquee" CASCADE;
  DROP TABLE "_home_v_blocks_showreel" CASCADE;
  DROP TABLE "_home_v_blocks_process_steps" CASCADE;
  DROP TABLE "_home_v_blocks_process" CASCADE;
  DROP TABLE "_home_v_blocks_date_check" CASCADE;
  DROP TABLE "_home_v_blocks_event_strip" CASCADE;
  DROP TABLE "_home_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_home_v_blocks_gallery" CASCADE;
  DROP TABLE "_home_v_blocks_hero" CASCADE;
  DROP TABLE "_home_v_blocks_pains_items" CASCADE;
  DROP TABLE "_home_v_blocks_pains" CASCADE;
  DROP TABLE "_home_v_blocks_content" CASCADE;
  DROP TABLE "_home_v_blocks_video" CASCADE;
  DROP TABLE "_home_v_blocks_reviews" CASCADE;
  DROP TABLE "_home_v_blocks_packages" CASCADE;
  DROP TABLE "_home_v_blocks_faq_items" CASCADE;
  DROP TABLE "_home_v_blocks_faq" CASCADE;
  DROP TABLE "_home_v_blocks_cta" CASCADE;
  DROP TABLE "_home_v_rels" CASCADE;
  DROP TABLE "header_nav" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_rels" CASCADE;
  DROP TABLE "_header_v_version_nav" CASCADE;
  DROP TABLE "_header_v" CASCADE;
  DROP TABLE "_header_v_rels" CASCADE;
  DROP TABLE "footer_links" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  DROP TABLE "_footer_v_version_links" CASCADE;
  DROP TABLE "_footer_v" CASCADE;
  DROP TABLE "_footer_v_rels" CASCADE;
  DROP TABLE "settings_form_event_types" CASCADE;
  DROP TABLE "settings_contact_bar_icons" CASCADE;
  DROP TABLE "settings_rels" CASCADE;
  DROP TABLE "_settings_v_version_form_event_types" CASCADE;
  DROP TABLE "_settings_v_version_contact_bar_icons" CASCADE;
  DROP TABLE "_settings_v" CASCADE;
  DROP TABLE "_settings_v_rels" CASCADE;
  ALTER TABLE "services" DROP CONSTRAINT IF EXISTS "services_hover_image_id_media_id_fk";
  
  ALTER TABLE "services_rels" DROP CONSTRAINT IF EXISTS "services_rels_pages_fk";
  
  ALTER TABLE "services_rels" DROP CONSTRAINT IF EXISTS "services_rels_services_fk";
  
  ALTER TABLE "services_rels" DROP CONSTRAINT IF EXISTS "services_rels_events_fk";
  
  ALTER TABLE "services_rels" DROP CONSTRAINT IF EXISTS "services_rels_posts_fk";
  
  ALTER TABLE "services_rels" DROP CONSTRAINT IF EXISTS "services_rels_clients_fk";
  
  ALTER TABLE "_services_v" DROP CONSTRAINT IF EXISTS "_services_v_version_hover_image_id_media_id_fk";
  
  ALTER TABLE "_services_v_rels" DROP CONSTRAINT IF EXISTS "_services_v_rels_pages_fk";
  
  ALTER TABLE "_services_v_rels" DROP CONSTRAINT IF EXISTS "_services_v_rels_services_fk";
  
  ALTER TABLE "_services_v_rels" DROP CONSTRAINT IF EXISTS "_services_v_rels_events_fk";
  
  ALTER TABLE "_services_v_rels" DROP CONSTRAINT IF EXISTS "_services_v_rels_posts_fk";
  
  ALTER TABLE "_services_v_rels" DROP CONSTRAINT IF EXISTS "_services_v_rels_clients_fk";
  
  ALTER TABLE "media" DROP CONSTRAINT IF EXISTS "media_poster_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_pages_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT IF EXISTS "settings_form_thank_you_page_id_pages_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT IF EXISTS "settings_og_image_id_media_id_fk";
  
  DROP INDEX IF EXISTS "services_hover_image_idx";
  DROP INDEX IF EXISTS "services_rels_pages_id_idx";
  DROP INDEX IF EXISTS "services_rels_services_id_idx";
  DROP INDEX IF EXISTS "services_rels_events_id_idx";
  DROP INDEX IF EXISTS "services_rels_posts_id_idx";
  DROP INDEX IF EXISTS "services_rels_clients_id_idx";
  DROP INDEX IF EXISTS "_services_v_version_version_hover_image_idx";
  DROP INDEX IF EXISTS "_services_v_autosave_idx";
  DROP INDEX IF EXISTS "_services_v_rels_pages_id_idx";
  DROP INDEX IF EXISTS "_services_v_rels_services_id_idx";
  DROP INDEX IF EXISTS "_services_v_rels_events_id_idx";
  DROP INDEX IF EXISTS "_services_v_rels_posts_id_idx";
  DROP INDEX IF EXISTS "_services_v_rels_clients_id_idx";
  DROP INDEX IF EXISTS "_events_v_autosave_idx";
  DROP INDEX IF EXISTS "media_poster_idx";
  DROP INDEX IF EXISTS "media_sizes_thumb_avif_sizes_thumb_avif_filename_idx";
  DROP INDEX IF EXISTS "media_sizes_card_avif_sizes_card_avif_filename_idx";
  DROP INDEX IF EXISTS "media_sizes_wide_avif_sizes_wide_avif_filename_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_pages_id_idx";
  DROP INDEX IF EXISTS "home__status_idx";
  DROP INDEX IF EXISTS "_home_v_version_version__status_idx";
  DROP INDEX IF EXISTS "_home_v_latest_idx";
  DROP INDEX IF EXISTS "_home_v_autosave_idx";
  DROP INDEX IF EXISTS "settings_form_form_thank_you_page_idx";
  DROP INDEX IF EXISTS "settings_og_image_idx";
  ALTER TABLE "services_blocks_process" ALTER COLUMN "heading" SET DEFAULT 'Как мы работаем';
  ALTER TABLE "services_blocks_pains" ALTER COLUMN "heading" SET DEFAULT 'Чего вы боитесь — и правильно';
  ALTER TABLE "services_blocks_reviews" ALTER COLUMN "heading" SET DEFAULT 'Что говорят после праздника';
  ALTER TABLE "services_blocks_packages" ALTER COLUMN "heading" SET DEFAULT 'Пакеты';
  ALTER TABLE "services_blocks_faq" ALTER COLUMN "heading" SET DEFAULT 'Частые вопросы';
  ALTER TABLE "services_blocks_cta" ALTER COLUMN "heading" SET DEFAULT 'Проверим, свободна ли ваша дата?';
  ALTER TABLE "_services_v_blocks_process" ALTER COLUMN "heading" SET DEFAULT 'Как мы работаем';
  ALTER TABLE "_services_v_blocks_pains" ALTER COLUMN "heading" SET DEFAULT 'Чего вы боитесь — и правильно';
  ALTER TABLE "_services_v_blocks_reviews" ALTER COLUMN "heading" SET DEFAULT 'Что говорят после праздника';
  ALTER TABLE "_services_v_blocks_packages" ALTER COLUMN "heading" SET DEFAULT 'Пакеты';
  ALTER TABLE "_services_v_blocks_faq" ALTER COLUMN "heading" SET DEFAULT 'Частые вопросы';
  ALTER TABLE "_services_v_blocks_cta" ALTER COLUMN "heading" SET DEFAULT 'Проверим, свободна ли ваша дата?';
  ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'admin';
  ALTER TABLE "home_code_words" ALTER COLUMN "word" SET NOT NULL;
  ALTER TABLE "home_code_words" ALTER COLUMN "message" SET NOT NULL;
  ALTER TABLE "home_timeline" ALTER COLUMN "time" SET NOT NULL;
  ALTER TABLE "home_timeline" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "home_process" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "_home_v_version_code_words" ALTER COLUMN "word" SET NOT NULL;
  ALTER TABLE "_home_v_version_code_words" ALTER COLUMN "message" SET NOT NULL;
  ALTER TABLE "_home_v_version_timeline" ALTER COLUMN "time" SET NOT NULL;
  ALTER TABLE "_home_v_version_timeline" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "_home_v_version_process" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "services_blocks_hero" ADD COLUMN "cta_label" varchar DEFAULT 'Проверить свободную дату';
  ALTER TABLE "_services_v_blocks_hero" ADD COLUMN "cta_label" varchar DEFAULT 'Проверить свободную дату';
  ALTER TABLE "services_blocks_process_steps" DROP COLUMN IF EXISTS "text_mobile";
  ALTER TABLE "services_blocks_process" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "services_blocks_process" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "services_blocks_process" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "services_blocks_process" DROP COLUMN IF EXISTS "highlight_last";
  ALTER TABLE "services_blocks_hero" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "services_blocks_hero" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "services_blocks_hero" DROP COLUMN IF EXISTS "primary_label";
  ALTER TABLE "services_blocks_hero" DROP COLUMN IF EXISTS "primary_type";
  ALTER TABLE "services_blocks_hero" DROP COLUMN IF EXISTS "primary_anchor";
  ALTER TABLE "services_blocks_hero" DROP COLUMN IF EXISTS "primary_route";
  ALTER TABLE "services_blocks_hero" DROP COLUMN IF EXISTS "primary_contact";
  ALTER TABLE "services_blocks_hero" DROP COLUMN IF EXISTS "primary_url";
  ALTER TABLE "services_blocks_hero" DROP COLUMN IF EXISTS "primary_new_tab";
  ALTER TABLE "services_blocks_pains" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "services_blocks_pains" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "services_blocks_pains" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "services_blocks_content" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "services_blocks_content" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "services_blocks_content" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "services_blocks_video" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "services_blocks_video" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "services_blocks_video" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "services_blocks_reviews" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "services_blocks_reviews" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "services_blocks_reviews" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "services_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_label";
  ALTER TABLE "services_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_type";
  ALTER TABLE "services_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_anchor";
  ALTER TABLE "services_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_route";
  ALTER TABLE "services_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_contact";
  ALTER TABLE "services_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_url";
  ALTER TABLE "services_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_new_tab";
  ALTER TABLE "services_blocks_packages" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "services_blocks_packages" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "services_blocks_packages" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "services_blocks_packages" DROP COLUMN IF EXISTS "note";
  ALTER TABLE "services_blocks_faq" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "services_blocks_faq" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "services_blocks_faq" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "services_blocks_cta" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "services_blocks_cta" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "services_blocks_cta" DROP COLUMN IF EXISTS "button_label";
  ALTER TABLE "services_blocks_cta" DROP COLUMN IF EXISTS "button_type";
  ALTER TABLE "services_blocks_cta" DROP COLUMN IF EXISTS "button_anchor";
  ALTER TABLE "services_blocks_cta" DROP COLUMN IF EXISTS "button_route";
  ALTER TABLE "services_blocks_cta" DROP COLUMN IF EXISTS "button_contact";
  ALTER TABLE "services_blocks_cta" DROP COLUMN IF EXISTS "button_url";
  ALTER TABLE "services_blocks_cta" DROP COLUMN IF EXISTS "button_new_tab";
  ALTER TABLE "services_blocks_cta" DROP COLUMN IF EXISTS "show_form";
  ALTER TABLE "services" DROP COLUMN IF EXISTS "list_name";
  ALTER TABLE "services" DROP COLUMN IF EXISTS "tag";
  ALTER TABLE "services" DROP COLUMN IF EXISTS "tag_short";
  ALTER TABLE "services" DROP COLUMN IF EXISTS "hover_image_id";
  ALTER TABLE "services" DROP COLUMN IF EXISTS "show_on_home";
  ALTER TABLE "services" DROP COLUMN IF EXISTS "home_order";
  ALTER TABLE "services_rels" DROP COLUMN IF EXISTS "pages_id";
  ALTER TABLE "services_rels" DROP COLUMN IF EXISTS "services_id";
  ALTER TABLE "services_rels" DROP COLUMN IF EXISTS "events_id";
  ALTER TABLE "services_rels" DROP COLUMN IF EXISTS "posts_id";
  ALTER TABLE "services_rels" DROP COLUMN IF EXISTS "clients_id";
  ALTER TABLE "_services_v_blocks_process_steps" DROP COLUMN IF EXISTS "text_mobile";
  ALTER TABLE "_services_v_blocks_process" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "_services_v_blocks_process" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "_services_v_blocks_process" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "_services_v_blocks_process" DROP COLUMN IF EXISTS "highlight_last";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN IF EXISTS "primary_label";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN IF EXISTS "primary_type";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN IF EXISTS "primary_anchor";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN IF EXISTS "primary_route";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN IF EXISTS "primary_contact";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN IF EXISTS "primary_url";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN IF EXISTS "primary_new_tab";
  ALTER TABLE "_services_v_blocks_pains" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "_services_v_blocks_pains" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "_services_v_blocks_pains" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "_services_v_blocks_content" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "_services_v_blocks_content" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "_services_v_blocks_content" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "_services_v_blocks_video" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "_services_v_blocks_video" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "_services_v_blocks_video" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "_services_v_blocks_reviews" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "_services_v_blocks_reviews" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "_services_v_blocks_reviews" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "_services_v_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_label";
  ALTER TABLE "_services_v_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_type";
  ALTER TABLE "_services_v_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_anchor";
  ALTER TABLE "_services_v_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_route";
  ALTER TABLE "_services_v_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_contact";
  ALTER TABLE "_services_v_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_url";
  ALTER TABLE "_services_v_blocks_reviews" DROP COLUMN IF EXISTS "all_reviews_new_tab";
  ALTER TABLE "_services_v_blocks_packages" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "_services_v_blocks_packages" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "_services_v_blocks_packages" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "_services_v_blocks_packages" DROP COLUMN IF EXISTS "note";
  ALTER TABLE "_services_v_blocks_faq" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "_services_v_blocks_faq" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "_services_v_blocks_faq" DROP COLUMN IF EXISTS "label";
  ALTER TABLE "_services_v_blocks_cta" DROP COLUMN IF EXISTS "hidden";
  ALTER TABLE "_services_v_blocks_cta" DROP COLUMN IF EXISTS "anchor";
  ALTER TABLE "_services_v_blocks_cta" DROP COLUMN IF EXISTS "button_label";
  ALTER TABLE "_services_v_blocks_cta" DROP COLUMN IF EXISTS "button_type";
  ALTER TABLE "_services_v_blocks_cta" DROP COLUMN IF EXISTS "button_anchor";
  ALTER TABLE "_services_v_blocks_cta" DROP COLUMN IF EXISTS "button_route";
  ALTER TABLE "_services_v_blocks_cta" DROP COLUMN IF EXISTS "button_contact";
  ALTER TABLE "_services_v_blocks_cta" DROP COLUMN IF EXISTS "button_url";
  ALTER TABLE "_services_v_blocks_cta" DROP COLUMN IF EXISTS "button_new_tab";
  ALTER TABLE "_services_v_blocks_cta" DROP COLUMN IF EXISTS "show_form";
  ALTER TABLE "_services_v" DROP COLUMN IF EXISTS "version_list_name";
  ALTER TABLE "_services_v" DROP COLUMN IF EXISTS "version_tag";
  ALTER TABLE "_services_v" DROP COLUMN IF EXISTS "version_tag_short";
  ALTER TABLE "_services_v" DROP COLUMN IF EXISTS "version_hover_image_id";
  ALTER TABLE "_services_v" DROP COLUMN IF EXISTS "version_show_on_home";
  ALTER TABLE "_services_v" DROP COLUMN IF EXISTS "version_home_order";
  ALTER TABLE "_services_v" DROP COLUMN IF EXISTS "autosave";
  ALTER TABLE "_services_v_rels" DROP COLUMN IF EXISTS "pages_id";
  ALTER TABLE "_services_v_rels" DROP COLUMN IF EXISTS "services_id";
  ALTER TABLE "_services_v_rels" DROP COLUMN IF EXISTS "events_id";
  ALTER TABLE "_services_v_rels" DROP COLUMN IF EXISTS "posts_id";
  ALTER TABLE "_services_v_rels" DROP COLUMN IF EXISTS "clients_id";
  ALTER TABLE "events" DROP COLUMN IF EXISTS "show_on_home";
  ALTER TABLE "_events_v" DROP COLUMN IF EXISTS "version_show_on_home";
  ALTER TABLE "_events_v" DROP COLUMN IF EXISTS "autosave";
  ALTER TABLE "reviews" DROP COLUMN IF EXISTS "featured";
  ALTER TABLE "reviews" DROP COLUMN IF EXISTS "quote";
  ALTER TABLE "clients" DROP COLUMN IF EXISTS "short_name";
  ALTER TABLE "clients" DROP COLUMN IF EXISTS "show_in_marquee";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "poster_id";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "credit";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_thumb_avif_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_thumb_avif_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_thumb_avif_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_thumb_avif_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_thumb_avif_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_thumb_avif_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_card_avif_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_card_avif_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_card_avif_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_card_avif_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_card_avif_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_card_avif_filename";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_wide_avif_url";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_wide_avif_width";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_wide_avif_height";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_wide_avif_mime_type";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_wide_avif_filesize";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_wide_avif_filename";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "pages_id";
  ALTER TABLE "home" DROP COLUMN IF EXISTS "_status";
  ALTER TABLE "_home_v" DROP COLUMN IF EXISTS "version__status";
  ALTER TABLE "_home_v" DROP COLUMN IF EXISTS "latest";
  ALTER TABLE "_home_v" DROP COLUMN IF EXISTS "autosave";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "accent";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_name_label";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_contact_label";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_event_type_label";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_event_type_show";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_date_label";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_date_show";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_guests_label";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_guests_show";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_message_label";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_message_show";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_consent_text";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_consent_link_text";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_submit_text";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_sending_text";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_success_title";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_success_text";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_error_text";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "form_thank_you_page_id";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "contact_bar_show";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "contact_bar_main_label";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "contact_bar_main_type";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "contact_bar_main_anchor";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "contact_bar_main_route";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "contact_bar_main_contact";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "contact_bar_main_url";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "contact_bar_main_new_tab";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "not_found_title";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "not_found_text";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "not_found_button_label";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "not_found_button_type";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "not_found_button_anchor";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "not_found_button_route";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "not_found_button_contact";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "not_found_button_url";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "not_found_button_new_tab";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "site_name";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "title_suffix";
  ALTER TABLE "settings" DROP COLUMN IF EXISTS "og_image_id";
  DROP TYPE "public"."enum_pages_blocks_hero_video_primary_type";
  DROP TYPE "public"."enum_pages_blocks_hero_video_primary_route";
  DROP TYPE "public"."enum_pages_blocks_hero_video_primary_contact";
  DROP TYPE "public"."enum_pages_blocks_hero_video_secondary_type";
  DROP TYPE "public"."enum_pages_blocks_hero_video_secondary_route";
  DROP TYPE "public"."enum_pages_blocks_hero_video_secondary_contact";
  DROP TYPE "public"."enum_pages_blocks_formats_list_source";
  DROP TYPE "public"."enum_pages_blocks_clients_marquee_source";
  DROP TYPE "public"."enum_pages_blocks_showreel_video_source";
  DROP TYPE "public"."enum_pages_blocks_showreel_review_mode";
  DROP TYPE "public"."enum_pages_blocks_showreel_all_reviews_type";
  DROP TYPE "public"."enum_pages_blocks_showreel_all_reviews_route";
  DROP TYPE "public"."enum_pages_blocks_showreel_all_reviews_contact";
  DROP TYPE "public"."enum_pages_blocks_date_check_weekday";
  DROP TYPE "public"."enum_pages_blocks_date_check_alt_link_type";
  DROP TYPE "public"."enum_pages_blocks_date_check_alt_link_route";
  DROP TYPE "public"."enum_pages_blocks_date_check_alt_link_contact";
  DROP TYPE "public"."enum_pages_blocks_event_strip_source";
  DROP TYPE "public"."enum_pages_blocks_gallery_layout";
  DROP TYPE "public"."enum_pages_blocks_hero_primary_type";
  DROP TYPE "public"."enum_pages_blocks_hero_primary_route";
  DROP TYPE "public"."enum_pages_blocks_hero_primary_contact";
  DROP TYPE "public"."enum_pages_blocks_reviews_all_reviews_type";
  DROP TYPE "public"."enum_pages_blocks_reviews_all_reviews_route";
  DROP TYPE "public"."enum_pages_blocks_reviews_all_reviews_contact";
  DROP TYPE "public"."enum_pages_blocks_cta_button_type";
  DROP TYPE "public"."enum_pages_blocks_cta_button_route";
  DROP TYPE "public"."enum_pages_blocks_cta_button_contact";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_hero_video_primary_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_video_primary_route";
  DROP TYPE "public"."enum__pages_v_blocks_hero_video_primary_contact";
  DROP TYPE "public"."enum__pages_v_blocks_hero_video_secondary_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_video_secondary_route";
  DROP TYPE "public"."enum__pages_v_blocks_hero_video_secondary_contact";
  DROP TYPE "public"."enum__pages_v_blocks_formats_list_source";
  DROP TYPE "public"."enum__pages_v_blocks_clients_marquee_source";
  DROP TYPE "public"."enum__pages_v_blocks_showreel_video_source";
  DROP TYPE "public"."enum__pages_v_blocks_showreel_review_mode";
  DROP TYPE "public"."enum__pages_v_blocks_showreel_all_reviews_type";
  DROP TYPE "public"."enum__pages_v_blocks_showreel_all_reviews_route";
  DROP TYPE "public"."enum__pages_v_blocks_showreel_all_reviews_contact";
  DROP TYPE "public"."enum__pages_v_blocks_date_check_weekday";
  DROP TYPE "public"."enum__pages_v_blocks_date_check_alt_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_date_check_alt_link_route";
  DROP TYPE "public"."enum__pages_v_blocks_date_check_alt_link_contact";
  DROP TYPE "public"."enum__pages_v_blocks_event_strip_source";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_layout";
  DROP TYPE "public"."enum__pages_v_blocks_hero_primary_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_primary_route";
  DROP TYPE "public"."enum__pages_v_blocks_hero_primary_contact";
  DROP TYPE "public"."enum__pages_v_blocks_reviews_all_reviews_type";
  DROP TYPE "public"."enum__pages_v_blocks_reviews_all_reviews_route";
  DROP TYPE "public"."enum__pages_v_blocks_reviews_all_reviews_contact";
  DROP TYPE "public"."enum__pages_v_blocks_cta_button_type";
  DROP TYPE "public"."enum__pages_v_blocks_cta_button_route";
  DROP TYPE "public"."enum__pages_v_blocks_cta_button_contact";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_services_blocks_hero_video_primary_type";
  DROP TYPE "public"."enum_services_blocks_hero_video_primary_route";
  DROP TYPE "public"."enum_services_blocks_hero_video_primary_contact";
  DROP TYPE "public"."enum_services_blocks_hero_video_secondary_type";
  DROP TYPE "public"."enum_services_blocks_hero_video_secondary_route";
  DROP TYPE "public"."enum_services_blocks_hero_video_secondary_contact";
  DROP TYPE "public"."enum_services_blocks_formats_list_source";
  DROP TYPE "public"."enum_services_blocks_clients_marquee_source";
  DROP TYPE "public"."enum_services_blocks_showreel_video_source";
  DROP TYPE "public"."enum_services_blocks_showreel_review_mode";
  DROP TYPE "public"."enum_services_blocks_showreel_all_reviews_type";
  DROP TYPE "public"."enum_services_blocks_showreel_all_reviews_route";
  DROP TYPE "public"."enum_services_blocks_showreel_all_reviews_contact";
  DROP TYPE "public"."enum_services_blocks_date_check_weekday";
  DROP TYPE "public"."enum_services_blocks_date_check_alt_link_type";
  DROP TYPE "public"."enum_services_blocks_date_check_alt_link_route";
  DROP TYPE "public"."enum_services_blocks_date_check_alt_link_contact";
  DROP TYPE "public"."enum_services_blocks_event_strip_source";
  DROP TYPE "public"."enum_services_blocks_gallery_layout";
  DROP TYPE "public"."enum_services_blocks_hero_primary_type";
  DROP TYPE "public"."enum_services_blocks_hero_primary_route";
  DROP TYPE "public"."enum_services_blocks_hero_primary_contact";
  DROP TYPE "public"."enum_services_blocks_reviews_all_reviews_type";
  DROP TYPE "public"."enum_services_blocks_reviews_all_reviews_route";
  DROP TYPE "public"."enum_services_blocks_reviews_all_reviews_contact";
  DROP TYPE "public"."enum_services_blocks_cta_button_type";
  DROP TYPE "public"."enum_services_blocks_cta_button_route";
  DROP TYPE "public"."enum_services_blocks_cta_button_contact";
  DROP TYPE "public"."enum__services_v_blocks_hero_video_primary_type";
  DROP TYPE "public"."enum__services_v_blocks_hero_video_primary_route";
  DROP TYPE "public"."enum__services_v_blocks_hero_video_primary_contact";
  DROP TYPE "public"."enum__services_v_blocks_hero_video_secondary_type";
  DROP TYPE "public"."enum__services_v_blocks_hero_video_secondary_route";
  DROP TYPE "public"."enum__services_v_blocks_hero_video_secondary_contact";
  DROP TYPE "public"."enum__services_v_blocks_formats_list_source";
  DROP TYPE "public"."enum__services_v_blocks_clients_marquee_source";
  DROP TYPE "public"."enum__services_v_blocks_showreel_video_source";
  DROP TYPE "public"."enum__services_v_blocks_showreel_review_mode";
  DROP TYPE "public"."enum__services_v_blocks_showreel_all_reviews_type";
  DROP TYPE "public"."enum__services_v_blocks_showreel_all_reviews_route";
  DROP TYPE "public"."enum__services_v_blocks_showreel_all_reviews_contact";
  DROP TYPE "public"."enum__services_v_blocks_date_check_weekday";
  DROP TYPE "public"."enum__services_v_blocks_date_check_alt_link_type";
  DROP TYPE "public"."enum__services_v_blocks_date_check_alt_link_route";
  DROP TYPE "public"."enum__services_v_blocks_date_check_alt_link_contact";
  DROP TYPE "public"."enum__services_v_blocks_event_strip_source";
  DROP TYPE "public"."enum__services_v_blocks_gallery_layout";
  DROP TYPE "public"."enum__services_v_blocks_hero_primary_type";
  DROP TYPE "public"."enum__services_v_blocks_hero_primary_route";
  DROP TYPE "public"."enum__services_v_blocks_hero_primary_contact";
  DROP TYPE "public"."enum__services_v_blocks_reviews_all_reviews_type";
  DROP TYPE "public"."enum__services_v_blocks_reviews_all_reviews_route";
  DROP TYPE "public"."enum__services_v_blocks_reviews_all_reviews_contact";
  DROP TYPE "public"."enum__services_v_blocks_cta_button_type";
  DROP TYPE "public"."enum__services_v_blocks_cta_button_route";
  DROP TYPE "public"."enum__services_v_blocks_cta_button_contact";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_home_blocks_hero_video_primary_type";
  DROP TYPE "public"."enum_home_blocks_hero_video_primary_route";
  DROP TYPE "public"."enum_home_blocks_hero_video_primary_contact";
  DROP TYPE "public"."enum_home_blocks_hero_video_secondary_type";
  DROP TYPE "public"."enum_home_blocks_hero_video_secondary_route";
  DROP TYPE "public"."enum_home_blocks_hero_video_secondary_contact";
  DROP TYPE "public"."enum_home_blocks_formats_list_source";
  DROP TYPE "public"."enum_home_blocks_clients_marquee_source";
  DROP TYPE "public"."enum_home_blocks_showreel_video_source";
  DROP TYPE "public"."enum_home_blocks_showreel_review_mode";
  DROP TYPE "public"."enum_home_blocks_showreel_all_reviews_type";
  DROP TYPE "public"."enum_home_blocks_showreel_all_reviews_route";
  DROP TYPE "public"."enum_home_blocks_showreel_all_reviews_contact";
  DROP TYPE "public"."enum_home_blocks_date_check_weekday";
  DROP TYPE "public"."enum_home_blocks_date_check_alt_link_type";
  DROP TYPE "public"."enum_home_blocks_date_check_alt_link_route";
  DROP TYPE "public"."enum_home_blocks_date_check_alt_link_contact";
  DROP TYPE "public"."enum_home_blocks_event_strip_source";
  DROP TYPE "public"."enum_home_blocks_gallery_layout";
  DROP TYPE "public"."enum_home_blocks_hero_primary_type";
  DROP TYPE "public"."enum_home_blocks_hero_primary_route";
  DROP TYPE "public"."enum_home_blocks_hero_primary_contact";
  DROP TYPE "public"."enum_home_blocks_reviews_all_reviews_type";
  DROP TYPE "public"."enum_home_blocks_reviews_all_reviews_route";
  DROP TYPE "public"."enum_home_blocks_reviews_all_reviews_contact";
  DROP TYPE "public"."enum_home_blocks_cta_button_type";
  DROP TYPE "public"."enum_home_blocks_cta_button_route";
  DROP TYPE "public"."enum_home_blocks_cta_button_contact";
  DROP TYPE "public"."enum_home_status";
  DROP TYPE "public"."enum__home_v_blocks_hero_video_primary_type";
  DROP TYPE "public"."enum__home_v_blocks_hero_video_primary_route";
  DROP TYPE "public"."enum__home_v_blocks_hero_video_primary_contact";
  DROP TYPE "public"."enum__home_v_blocks_hero_video_secondary_type";
  DROP TYPE "public"."enum__home_v_blocks_hero_video_secondary_route";
  DROP TYPE "public"."enum__home_v_blocks_hero_video_secondary_contact";
  DROP TYPE "public"."enum__home_v_blocks_formats_list_source";
  DROP TYPE "public"."enum__home_v_blocks_clients_marquee_source";
  DROP TYPE "public"."enum__home_v_blocks_showreel_video_source";
  DROP TYPE "public"."enum__home_v_blocks_showreel_review_mode";
  DROP TYPE "public"."enum__home_v_blocks_showreel_all_reviews_type";
  DROP TYPE "public"."enum__home_v_blocks_showreel_all_reviews_route";
  DROP TYPE "public"."enum__home_v_blocks_showreel_all_reviews_contact";
  DROP TYPE "public"."enum__home_v_blocks_date_check_weekday";
  DROP TYPE "public"."enum__home_v_blocks_date_check_alt_link_type";
  DROP TYPE "public"."enum__home_v_blocks_date_check_alt_link_route";
  DROP TYPE "public"."enum__home_v_blocks_date_check_alt_link_contact";
  DROP TYPE "public"."enum__home_v_blocks_event_strip_source";
  DROP TYPE "public"."enum__home_v_blocks_gallery_layout";
  DROP TYPE "public"."enum__home_v_blocks_hero_primary_type";
  DROP TYPE "public"."enum__home_v_blocks_hero_primary_route";
  DROP TYPE "public"."enum__home_v_blocks_hero_primary_contact";
  DROP TYPE "public"."enum__home_v_blocks_reviews_all_reviews_type";
  DROP TYPE "public"."enum__home_v_blocks_reviews_all_reviews_route";
  DROP TYPE "public"."enum__home_v_blocks_reviews_all_reviews_contact";
  DROP TYPE "public"."enum__home_v_blocks_cta_button_type";
  DROP TYPE "public"."enum__home_v_blocks_cta_button_route";
  DROP TYPE "public"."enum__home_v_blocks_cta_button_contact";
  DROP TYPE "public"."enum__home_v_version_status";
  DROP TYPE "public"."enum_header_nav_link_type";
  DROP TYPE "public"."enum_header_nav_link_route";
  DROP TYPE "public"."enum_header_nav_link_contact";
  DROP TYPE "public"."enum_header_cta_type";
  DROP TYPE "public"."enum_header_cta_route";
  DROP TYPE "public"."enum_header_cta_contact";
  DROP TYPE "public"."enum__header_v_version_nav_link_type";
  DROP TYPE "public"."enum__header_v_version_nav_link_route";
  DROP TYPE "public"."enum__header_v_version_nav_link_contact";
  DROP TYPE "public"."enum__header_v_version_cta_type";
  DROP TYPE "public"."enum__header_v_version_cta_route";
  DROP TYPE "public"."enum__header_v_version_cta_contact";
  DROP TYPE "public"."enum_footer_links_link_type";
  DROP TYPE "public"."enum_footer_links_link_route";
  DROP TYPE "public"."enum_footer_links_link_contact";
  DROP TYPE "public"."enum_footer_policy_type";
  DROP TYPE "public"."enum_footer_policy_route";
  DROP TYPE "public"."enum_footer_policy_contact";
  DROP TYPE "public"."enum__footer_v_version_links_link_type";
  DROP TYPE "public"."enum__footer_v_version_links_link_route";
  DROP TYPE "public"."enum__footer_v_version_links_link_contact";
  DROP TYPE "public"."enum__footer_v_version_policy_type";
  DROP TYPE "public"."enum__footer_v_version_policy_route";
  DROP TYPE "public"."enum__footer_v_version_policy_contact";
  DROP TYPE "public"."enum_settings_form_event_types_value";
  DROP TYPE "public"."enum_settings_contact_bar_icons";
  DROP TYPE "public"."enum_settings_accent";
  DROP TYPE "public"."enum_settings_contact_bar_main_type";
  DROP TYPE "public"."enum_settings_contact_bar_main_route";
  DROP TYPE "public"."enum_settings_contact_bar_main_contact";
  DROP TYPE "public"."enum_settings_not_found_button_type";
  DROP TYPE "public"."enum_settings_not_found_button_route";
  DROP TYPE "public"."enum_settings_not_found_button_contact";
  DROP TYPE "public"."enum__settings_v_version_form_event_types_value";
  DROP TYPE "public"."enum__settings_v_version_contact_bar_icons";
  DROP TYPE "public"."enum__settings_v_version_accent";
  DROP TYPE "public"."enum__settings_v_version_contact_bar_main_type";
  DROP TYPE "public"."enum__settings_v_version_contact_bar_main_route";
  DROP TYPE "public"."enum__settings_v_version_contact_bar_main_contact";
  DROP TYPE "public"."enum__settings_v_version_not_found_button_type";
  DROP TYPE "public"."enum__settings_v_version_not_found_button_route";
  DROP TYPE "public"."enum__settings_v_version_not_found_button_contact";`)
}

import * as migration_20261211_220649_initial from './20261211_220649_initial';
import * as migration_20261216_124820_v4_content_model from './20261216_124820_v4_content_model';
import * as migration_20261216_133615_v4_sections from './20261216_133615_v4_sections';
import * as migration_20261216_140041_v4_integrations from './20261216_140041_v4_integrations';
import * as migration_20261216_162659_v4_seo from './20261216_162659_v4_seo';
import * as migration_20261219_115547_v4_qa from './20261219_115547_v4_qa';
import * as migration_20261219_181321_v4_photo_color from './20261219_181321_v4_photo_color';
import * as migration_20261219_190425_v4_simple_admin from './20261219_190425_v4_simple_admin';

export const migrations = [
  {
    up: migration_20261211_220649_initial.up,
    down: migration_20261211_220649_initial.down,
    name: '20261211_220649_initial',
  },
  {
    up: migration_20261216_124820_v4_content_model.up,
    down: migration_20261216_124820_v4_content_model.down,
    name: '20261216_124820_v4_content_model',
  },
  {
    up: migration_20261216_133615_v4_sections.up,
    down: migration_20261216_133615_v4_sections.down,
    name: '20261216_133615_v4_sections',
  },
  {
    up: migration_20261216_140041_v4_integrations.up,
    down: migration_20261216_140041_v4_integrations.down,
    name: '20261216_140041_v4_integrations',
  },
  {
    up: migration_20261216_162659_v4_seo.up,
    down: migration_20261216_162659_v4_seo.down,
    name: '20261216_162659_v4_seo',
  },
  {
    up: migration_20261219_115547_v4_qa.up,
    down: migration_20261219_115547_v4_qa.down,
    name: '20261219_115547_v4_qa',
  },
  {
    up: migration_20261219_181321_v4_photo_color.up,
    down: migration_20261219_181321_v4_photo_color.down,
    name: '20261219_181321_v4_photo_color',
  },
  {
    up: migration_20261219_190425_v4_simple_admin.up,
    down: migration_20261219_190425_v4_simple_admin.down,
    name: '20261219_190425_v4_simple_admin'
  },
];

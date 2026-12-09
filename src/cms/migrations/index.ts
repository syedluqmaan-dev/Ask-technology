import * as migration_20261127_024853_initial from './20261127_024853_initial';
import * as migration_20261203_123709_editable_images from './20261203_123709_editable_images';
import * as migration_20261204_140611_logos_brochure_stats_videos from './20261204_140611_logos_brochure_stats_videos';
import * as migration_20261205_081710_product_hero_accent from './20261205_081710_product_hero_accent';
import * as migration_20261207_085253_schedule_publish from './20261207_085253_schedule_publish';
import * as migration_20261209_110550_video_toggles from './20261209_110550_video_toggles';

export const migrations = [
  {
    up: migration_20261127_024853_initial.up,
    down: migration_20261127_024853_initial.down,
    name: '20261127_024853_initial',
  },
  {
    up: migration_20261203_123709_editable_images.up,
    down: migration_20261203_123709_editable_images.down,
    name: '20261203_123709_editable_images',
  },
  {
    up: migration_20261204_140611_logos_brochure_stats_videos.up,
    down: migration_20261204_140611_logos_brochure_stats_videos.down,
    name: '20261204_140611_logos_brochure_stats_videos',
  },
  {
    up: migration_20261205_081710_product_hero_accent.up,
    down: migration_20261205_081710_product_hero_accent.down,
    name: '20261205_081710_product_hero_accent',
  },
  {
    up: migration_20261207_085253_schedule_publish.up,
    down: migration_20261207_085253_schedule_publish.down,
    name: '20261207_085253_schedule_publish',
  },
  {
    up: migration_20261209_110550_video_toggles.up,
    down: migration_20261209_110550_video_toggles.down,
    name: '20261209_110550_video_toggles'
  },
];

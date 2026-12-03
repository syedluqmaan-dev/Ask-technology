import * as migration_20261127_024853_initial from './20261127_024853_initial';
import * as migration_20261203_123709_editable_images from './20261203_123709_editable_images';

export const migrations = [
  {
    up: migration_20261127_024853_initial.up,
    down: migration_20261127_024853_initial.down,
    name: '20261127_024853_initial',
  },
  {
    up: migration_20261203_123709_editable_images.up,
    down: migration_20261203_123709_editable_images.down,
    name: '20261203_123709_editable_images'
  },
];

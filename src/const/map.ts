import { TPlace } from '../types';

export const URL_MARKER_DEFAULT = '/img/svg/pin-default.svg';
export const URL_MARKER_ACTIVE = '/img/svg/pin-active.svg';

export const DEFAULT_ZOOM = 13;

export const TILE_LAYER_URL_PATTERN = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
export const TILE_LAYER_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

export const TILE_LAYER_URL_PATTERN_2GIS = 'http://tile2.maps.2gis.com/tiles?x={x}&y={y}&z={z}';
export const TILE_LAYER_ATTRIBUTION_2GIS = '&copy; <a href="https://2gis.ru">2GIS</a>';

export const DEFAULT_PLACE: TPlace = {
  id: 'default-place',
  location: {
    address: 'Санкт-Петербург, Набережная реки Карповка, д 5П',
    coords: [59.968322, 30.317359],
  },
  slots: {
    today: [],
    tomorrow: [],
  },
};

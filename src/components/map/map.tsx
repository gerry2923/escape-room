import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { TPlace } from '../../types/booking';

import {
  URL_MARKER_ACTIVE,
  URL_MARKER_DEFAULT,
  DEFAULT_ZOOM,
  TILE_LAYER_ATTRIBUTION,
  TILE_LAYER_URL_PATTERN
} from '../../const';

const defaultMarkerIcon = new Icon({
  iconUrl: URL_MARKER_DEFAULT,
  iconSize: [27, 39],
  iconAnchor: [13, 39],
});

const activeMarkerIcon = new Icon({
  iconUrl: URL_MARKER_ACTIVE,
  iconSize: [27, 39],
  iconAnchor: [13, 39],
});

export type TMapProps = {
  places: TPlace[];
  selectedPlace: TPlace | null;
  onMarkerClick: (place: TPlace) => void;
  className?: string;
};

function Map({ places, selectedPlace, onMarkerClick, className = 'map' }: TMapProps): JSX.Element {
  // ИЗМЕНЕНО: Координаты теперь берутся из places[0].location.coords
  const initialCenter: [number, number] = places.length > 0
    ? [places[0].location.coords[0], places[0].location.coords[1]]
    : [59.9386, 30.3141]; // Дефолтные координаты (СПб)

  return (
      <MapContainer
        center={initialCenter}
        zoom={DEFAULT_ZOOM}
        className={className}
        scrollWheelZoom={false}
        attributionControl={false}
      >
        <TileLayer
          url={TILE_LAYER_URL_PATTERN}
          attribution={TILE_LAYER_ATTRIBUTION}
        />

        {places.map((place) => {
          const isSelected = selectedPlace?.id === place.id;

          return (

            <Marker
              key={place.id}
              position={[place.location.coords[0], place.location.coords[1]]}
              icon={isSelected ? activeMarkerIcon : defaultMarkerIcon}
              eventHandlers={{
                click: () => onMarkerClick(place),
              }}
            >
              <Popup>{place.location.address}</Popup>
            </Marker>
          );
        })}
      </MapContainer>

  );
}

export default Map;

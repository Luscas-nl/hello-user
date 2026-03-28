import type { LatLngExpression } from "leaflet";
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet";
import { useEffect } from "react"

type ClickHandlerProps = {
  onClick: (lat: number, lng: number) => void
}

type MapProps = {
  coords: LatLngExpression
  onClick: (lat: number, lng: number) => void
}

function ClickHandler({ onClick }: ClickHandlerProps) {
  useMapEvents({
    click(e) {
      onClick(e.latlng.lat, e.latlng.lng)
    }
  })

  return null
}

function ChangeView({ coords }: { coords: LatLngExpression }) {
  const map = useMap()

  useEffect(() => {
    if (coords && map) {
      map.setView(coords, map.getZoom(), {
        animate: true,
      })
    }
  }, [coords, map])

  return null
}

export default function Map({ coords, onClick }: MapProps) {
  return (
    <MapContainer center={coords} zoom={3} className="w-full h-full">
      <TileLayer
        className="w-full h-full"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={coords} />
      <ClickHandler onClick={onClick} />
      <ChangeView coords={coords} />
    </MapContainer>
  )
}
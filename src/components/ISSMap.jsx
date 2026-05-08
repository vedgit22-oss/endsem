import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
} from "react-leaflet";

export default function ISSMap({ position, path }) {
  return (
    <MapContainer
      center={position}
      zoom={3}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={position} />

      <Polyline positions={path} color="red" />
    </MapContainer>
  );
}
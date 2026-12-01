"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  CircleMarker,
  MapContainer,
  Popup,
  Tooltip,
} from "react-leaflet";
import FitMapToRooms from "@/components/catalog/FitMapToRooms";
import MapTiles from "@/components/catalog/MapTiles";
import "leaflet/dist/leaflet.css";
import { roomCoordinates } from "@/data/room-coordinates";
import type { Room } from "@/types/room";

interface InteractiveRoomMapProps {
  rooms: Room[];
}

interface MapPoint {
  room: Room;
  position: [number, number];
}

const priceFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const InteractiveRoomMap = ({ rooms }: InteractiveRoomMapProps) => {
  const points = useMemo<MapPoint[]>(
    () =>
      rooms.flatMap((room) => {
        const coordinates = roomCoordinates[room.id];
        return coordinates
          ? [{
              room,
              position: [coordinates.latitude, coordinates.longitude] as [number, number],
            }]
          : [];
      }),
    [rooms],
  );
  const positions = useMemo(() => points.map((point) => point.position), [points]);

  return (
    <MapContainer
      center={[40.4168, -3.7038]}
      zoom={5}
      minZoom={1}
      scrollWheelZoom={false}
      className="z-0 h-full w-full"
    >
      <MapTiles />
      <FitMapToRooms positions={positions} />
      {points.map(({ room, position }) => (
        <CircleMarker
          key={room.id}
          center={position}
          radius={9}
          pathOptions={{ color: "#fff", weight: 2, fillColor: "#e11d48", fillOpacity: 1 }}
        >
          <Tooltip permanent direction="top" offset={[0, -8]}>
            {priceFormatter.format(room.pricePerNight)}
          </Tooltip>
          <Popup>
            <div className="space-y-1">
              <p className="font-semibold">{room.title}</p>
              <p>{room.location} · Ubicación aproximada</p>
              <p>{priceFormatter.format(room.pricePerNight)} por noche</p>
              <Link href={`/rooms/${room.id}`} className="font-medium text-rose-600 underline">
                Ver alojamiento
              </Link>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
};

export default InteractiveRoomMap;
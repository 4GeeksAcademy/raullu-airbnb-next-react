"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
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

const FitMapToRooms = ({ points }: { points: MapPoint[] }) => {
  const map = useMap();

  useEffect(() => {
    if (points.length === 0) {
      map.setView([40.4168, -3.7038], 5);
      return;
    }

    if (points.length === 1) {
      map.setView(points[0].position, 12);
      return;
    }

    map.fitBounds(points.map((point) => point.position), {
      padding: [32, 32],
      maxZoom: 7,
    });
  }, [map, points]);

  return null;
};

const InteractiveRoomMap = ({ rooms }: InteractiveRoomMapProps) => {
  const points = useMemo(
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

  return (
    <MapContainer
      center={[40.4168, -3.7038]}
      zoom={5}
      minZoom={3}
      scrollWheelZoom={false}
      className="z-0 h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitMapToRooms points={points} />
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
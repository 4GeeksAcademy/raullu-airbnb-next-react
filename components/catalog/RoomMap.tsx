"use client";

import dynamic from "next/dynamic";
import type { Room } from "@/types/room";

interface RoomMapProps {
  rooms: Room[];
}

const InteractiveRoomMap = dynamic(
  () => import("@/components/catalog/InteractiveRoomMap"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-72 items-center justify-center bg-zinc-100 text-sm text-zinc-600">
        Cargando mapa...
      </div>
    ),
  },
);

const RoomMap = ({ rooms }: RoomMapProps) => (
  <aside
    aria-label="Mapa de alojamientos"
    className="min-w-0 md:sticky md:top-6 md:col-start-2 md:row-start-1 md:row-span-2 md:self-start"
  >
    <div className="aspect-[4/3] min-h-72 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 md:aspect-auto md:h-[calc(100vh-12rem)] md:min-h-96">
      <InteractiveRoomMap rooms={rooms} />
    </div>
    <p className="mt-2 text-xs text-zinc-500">
      Las ubicaciones son aproximadas. Mapa © OpenStreetMap contributors.
    </p>
  </aside>
);

export default RoomMap;
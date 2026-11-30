"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getRoomById } from "@/data/rooms";
import Amenities from "@/components/room/Amenities";
import HostInfo from "@/components/room/HostInfo";
import PhotoGallery from "@/components/room/PhotoGallery";
import RoomHeader from "@/components/room/RoomHeader";
import EmptyState from "@/components/shared/EmptyState";
import LoadingIndicator from "@/components/shared/LoadingIndicator";
import type { Room } from "@/types/room";

const RoomDetailContent = () => {
  const { id: roomId } = useParams<{ id: string }>();
  const [room, setRoom] = useState<Room | null>(null);
  const [loadedRoomId, setLoadedRoomId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const isCurrentRoom = loadedRoomId === roomId;

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setRoom(getRoomById(roomId) ?? null);
      setLoadedRoomId(roomId);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [roomId]);

  return (
    <main className="min-h-screen bg-white px-4 py-6 text-zinc-900 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-600"
        >
          <span aria-hidden="true">&larr;</span>
          Volver al catálogo
        </Link>

        <section className="mt-6">
          {isLoading || !isCurrentRoom ? (
            <LoadingIndicator label="Cargando alojamiento..." />
          ) : room ? (
            <div>
              <PhotoGallery key={room.id} photos={room.photos} />
              <RoomHeader
                title={room.title}
                location={room.location}
                rating={room.rating}
                reviewCount={room.reviewCount}
                guestCapacity={room.maxGuests}
              />
              <HostInfo host={room.host} />
              <Amenities amenities={room.amenities} />
            </div>
          ) : (
            <div>
              <EmptyState
                title="Alojamiento no encontrado"
                message="No encontramos un alojamiento con ese identificador."
              />
              <div className="text-center">
                <Link
                  href="/catalog"
                  className="text-sm font-medium text-zinc-900 underline underline-offset-4"
                >
                  Volver al catálogo
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default RoomDetailContent;
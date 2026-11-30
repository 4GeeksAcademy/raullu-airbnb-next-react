import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/types/room";

interface RoomCardProps {
  room: Room;
}

const priceFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const RoomCard = ({ room }: RoomCardProps) => {
  const photo = room.photos[0];

  return (
    <Link
      href={`/rooms/${room.id}`}
      className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-600"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            role="img"
            aria-label={`Fotografía no disponible para ${room.title}`}
            className="flex h-full items-center justify-center bg-zinc-100 text-sm text-zinc-500"
          >
            Fotografía no disponible
          </div>
        )}
      </div>

      <div className="mt-3 space-y-1">
        <div className="flex items-start justify-between gap-3">
          <h2 className="truncate text-sm font-medium text-zinc-900">
            {room.title}
          </h2>
          <span
            role="img"
            aria-label={`Valoración: ${room.rating} de 5`}
            className="flex shrink-0 items-center gap-1 text-sm text-zinc-900"
          >
            <span aria-hidden="true">★</span>
            {room.rating}
          </span>
        </div>
        <p className="truncate text-sm text-zinc-500">{room.location}</p>
        <p className="pt-1 text-sm text-zinc-900">
          <span className="font-semibold">
            {priceFormatter.format(room.pricePerNight)}
          </span>{" "}
          <span>por noche</span>
        </p>
      </div>
    </Link>
  );
};

export default RoomCard;
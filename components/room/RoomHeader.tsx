interface RoomHeaderProps {
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  guestCapacity?: number;
}

const RoomHeader = ({
  title,
  location,
  rating,
  reviewCount,
  guestCapacity,
}: RoomHeaderProps) => (
  <section className="space-y-3 border-y border-zinc-200 py-6">
    <h1 className="text-2xl font-semibold text-zinc-900 sm:text-3xl">{title}</h1>
    <p className="text-sm text-zinc-600">{location}</p>
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-700">
      <span
        role="img"
        aria-label={`Valoración: ${rating} de 5`}
        className="inline-flex items-center gap-1 font-medium text-zinc-900"
      >
        <span aria-hidden="true">★</span>
        {rating}
      </span>
      <span aria-hidden="true" className="text-zinc-400">·</span>
      <span>{reviewCount} reseñas</span>
      {guestCapacity !== undefined && (
        <>
          <span aria-hidden="true" className="text-zinc-400">·</span>
          <span>Hasta {guestCapacity} huéspedes</span>
        </>
      )}
    </div>
  </section>
);

export default RoomHeader;
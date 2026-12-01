import type { Room } from "@/types/room";

interface RoomHighlightsProps {
  room: Room;
}

const RoomHighlights = ({ room }: RoomHighlightsProps) => {
  const highlights = [
    {
      id: "location",
      icon: "⌖",
      title: `En ${room.location}`,
      description: room.category.label,
    },
    {
      id: "capacity",
      icon: "⌂",
      title: `Hasta ${room.maxGuests} huéspedes`,
      description: `${room.bedroomCount} dormitorios · ${room.bedCount} camas · ${room.bathroomCount} baños`,
    },
    {
      id: "host",
      icon: "♡",
      title: room.host.isSuperhost ? "Anfitrión Superhost" : "Anfitrión local",
      description: `${room.host.name} lleva ${room.host.yearsExperience} años recibiendo huéspedes.`,
    },
    {
      id: "amenities",
      icon: "✓",
      title: "Comodidades destacadas",
      description: room.amenities.slice(0, 3).map((amenity) => amenity.label).join(" · "),
    },
  ];

  return (
    <section aria-label="Información destacada" className="border-b border-zinc-200 py-6">
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {highlights.map((highlight) => (
          <li key={highlight.id} className="flex min-w-0 gap-4">
            <span aria-hidden="true" className="w-6 shrink-0 text-center text-2xl leading-7 text-zinc-700">
              {highlight.icon}
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-zinc-900">{highlight.title}</h2>
              <p className="mt-1 text-sm leading-5 text-zinc-600">{highlight.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default RoomHighlights;
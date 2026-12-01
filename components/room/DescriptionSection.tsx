import { useState } from "react";
import type { Room } from "@/types/room";

interface DescriptionSectionProps {
  room: Room;
}

const DescriptionSection = ({ room }: DescriptionSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const amenitiesText = room.amenities.map((amenity) => amenity.label).join(", ");

  return (
    <section className="border-b border-zinc-200 py-7">
      <h2 className="text-lg font-semibold text-zinc-900">El espacio</h2>
      <div className="mt-3 space-y-3 text-sm leading-6 text-zinc-700">
        <p>{room.description}</p>
        {isExpanded && (
          <>
            <p>
              El alojamiento está preparado para hasta {room.maxGuests} huéspedes y cuenta con {room.bedroomCount} dormitorios, {room.bedCount} camas y {room.bathroomCount} baños.
            </p>
            {amenitiesText && <p>Entre las comodidades disponibles se encuentran {amenitiesText}.</p>}
          </>
        )}
      </div>
      <button
        type="button"
        aria-expanded={isExpanded}
        onClick={() => setIsExpanded((expanded) => !expanded)}
        className="mt-4 rounded-lg bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
      >
        {isExpanded ? "Mostrar menos" : "Mostrar más"}
      </button>
    </section>
  );
};

export default DescriptionSection;
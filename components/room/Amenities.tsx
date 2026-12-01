import AmenityIcon from "@/components/room/AmenityIcon";
import type { Amenity } from "@/types/room";

interface AmenitiesProps {
  amenities: Amenity[];
}

const Amenities = ({ amenities }: AmenitiesProps) => (
  <section className="border-b border-zinc-200 py-6">
    <h2 className="text-lg font-semibold text-zinc-900">
      Qué ofrece este alojamiento
    </h2>
    {amenities.length > 0 ? (
      <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
        {amenities.map((amenity) => (
          <li key={amenity.id} className="flex min-w-0 items-center gap-3 text-sm text-zinc-700">
            <AmenityIcon name={amenity.icon} />
            <span>{amenity.label}</span>
          </li>
        ))}
      </ul>
    ) : (
      <p className="mt-4 text-sm text-zinc-600">
        No hay servicios indicados para este alojamiento.
      </p>
    )}
  </section>
);

export default Amenities;
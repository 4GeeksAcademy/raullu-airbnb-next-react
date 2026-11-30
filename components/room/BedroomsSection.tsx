import type { Room } from "@/types/room";

interface BedroomsSectionProps {
  room: Room;
}

const BedroomsSection = ({ room }: BedroomsSectionProps) => {
  const bedroomCount = room.bedroomCount;
  const baseBeds = bedroomCount > 0 ? Math.floor(room.bedCount / bedroomCount) : 0;
  const extraBeds = bedroomCount > 0 ? room.bedCount % bedroomCount : 0;

  return (
    <section className="border-b border-zinc-200 py-7">
      <h2 className="text-lg font-semibold text-zinc-900">¿Dónde dormirás?</h2>
      {bedroomCount > 0 ? (
        <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {Array.from({ length: bedroomCount }, (_, index) => {
            const beds = baseBeds + (index < extraBeds ? 1 : 0);

            return (
              <li key={index} className="rounded-lg border border-zinc-200 p-4">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 text-zinc-700" fill="none">
                  <path d="M3 19V8m18 11V12a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2m0 4h18M7 10V7a2 2 0 0 1 2-2h3v5m0-3h4a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h3 className="mt-3 text-sm font-medium text-zinc-900">Dormitorio {index + 1}</h3>
                <p className="mt-1 text-sm text-zinc-600">
                  {beds} {beds === 1 ? "cama" : "camas"}
                </p>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-zinc-600">No hay información de dormitorios disponible.</p>
      )}
    </section>
  );
};

export default BedroomsSection;
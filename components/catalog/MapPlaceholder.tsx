import type { Room } from "@/types/room";

interface MapPlaceholderProps {
  rooms: Room[];
}

const markerPositions = [
  "left-[13%] top-[24%]",
  "left-[34%] top-[18%]",
  "left-[55%] top-[30%]",
  "left-[76%] top-[22%]",
  "left-[22%] top-[48%]",
  "left-[45%] top-[52%]",
  "left-[68%] top-[47%]",
  "left-[84%] top-[60%]",
  "left-[14%] top-[74%]",
  "left-[38%] top-[79%]",
  "left-[60%] top-[72%]",
  "left-[78%] top-[83%]",
];

const MapPlaceholder = ({ rooms }: MapPlaceholderProps) => (
  <aside
    aria-label="Área reservada para el mapa"
    className="min-w-0 md:sticky md:top-6 md:col-start-2 md:row-start-1 md:row-span-2 md:self-start"
  >
    <div className="relative aspect-[4/3] min-h-72 overflow-hidden rounded-2xl border border-zinc-200 bg-[#f1f0eb] md:aspect-auto md:h-[calc(100vh-12rem)] md:min-h-96">
      <svg
        aria-hidden="true"
        viewBox="0 0 800 600"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <rect width="800" height="600" fill="#f1f0eb" />
        <path d="M0 75 800 485M-40 370 760 40M170 0 430 600M650 0 400 600" stroke="#dcebd8" strokeWidth="72" />
        <path d="M0 75 800 485M-40 370 760 40M170 0 430 600M650 0 400 600" stroke="#fff" strokeWidth="8" />
        <path d="M0 185 800 70M0 520 800 285M90 0 730 600M760 0 80 600M0 285 800 570" stroke="#fff" strokeWidth="18" />
        <path d="M0 185 800 70M0 520 800 285M90 0 730 600M760 0 80 600M0 285 800 570" stroke="#dedbd4" strokeWidth="2" />
        <path d="M370 0c-45 100 48 170 6 260s-35 177 12 340" fill="none" stroke="#b9dce1" strokeWidth="24" />
        <path d="M370 0c-45 100 48 170 6 260s-35 177 12 340" fill="none" stroke="#fff" strokeWidth="3" />
      </svg>

      {rooms.length > 0 ? (
        <ul aria-label="Alojamientos en el mapa esquemático" className="absolute inset-0">
          {rooms.slice(0, markerPositions.length).map((room, index) => (
            <li
              key={room.id}
              aria-label={`${room.title}, ${room.location}, ${room.pricePerNight} euros por noche`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 shadow-md ring-1 ring-zinc-900/10 ${markerPositions[index]}`}
            >
              {room.pricePerNight} €
            </li>
          ))}
        </ul>
      ) : (
        <p className="absolute inset-x-4 bottom-4 rounded-lg bg-white/90 p-3 text-center text-sm text-zinc-600">
          No hay alojamientos para mostrar en el mapa.
        </p>
      )}

      <span className="absolute bottom-3 left-3 rounded-md bg-white/90 px-2 py-1 text-[10px] text-zinc-600">
        Mapa esquemático · ubicaciones ilustrativas
      </span>
    </div>
  </aside>
);

export default MapPlaceholder;
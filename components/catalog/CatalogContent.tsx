import { rooms } from "@/data/rooms";
import Navbar from "@/components/shared/Navbar";
import RoomGrid from "@/components/shared/RoomGrid";

const CatalogContent = () => (
  <div className="min-h-screen bg-white">
    <Navbar />
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-zinc-500">Explora opciones para tu viaje</p>
          <h1 className="mt-1 text-xl font-semibold text-zinc-900 sm:text-2xl">
            {rooms.length} alojamientos disponibles
          </h1>
        </div>
        <div className="flex items-center gap-3 text-sm text-zinc-700">
          <span>Ordenar por</span>
          <button
            type="button"
            aria-label="Ordenación de alojamientos, próximamente"
            disabled
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-4 py-2 font-medium text-zinc-500"
          >
            Recomendados
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
              <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </header>

      <div className="grid min-w-0 grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] md:gap-6 lg:gap-8">
        <section aria-label="Resultados de alojamientos" className="min-w-0">
          <RoomGrid rooms={rooms} />
        </section>

        <aside aria-labelledby="map-placeholder-title" className="min-w-0 md:sticky md:top-6 md:self-start">
          <h2 id="map-placeholder-title" className="text-base font-semibold text-zinc-900">
            Mapa
          </h2>
          <div className="mt-3 flex aspect-[4/3] min-h-72 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-100 px-6 text-center text-zinc-600 md:aspect-auto md:h-[calc(100vh-12rem)] md:min-h-96">
            <div>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="mx-auto h-8 w-8 text-rose-500" fill="none">
                <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
              </svg>
              <p className="mt-3 font-medium text-zinc-800">Mapa próximamente</p>
              <p className="mt-1 text-sm">Aquí se mostrará la ubicación de los alojamientos.</p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  </div>
);

export default CatalogContent;
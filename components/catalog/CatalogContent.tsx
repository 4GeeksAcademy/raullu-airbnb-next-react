"use client";

import { useState } from "react";
import { rooms } from "@/data/rooms";
import ResultsHeader, { type SortOrder } from "@/components/catalog/ResultsHeader";
import Navbar from "@/components/shared/Navbar";
import RoomGrid from "@/components/shared/RoomGrid";

const CatalogContent = () => {
  const [sortOrder, setSortOrder] = useState<SortOrder>("price-asc");
  const sortedRooms = [...rooms].sort((firstRoom, secondRoom) =>
    sortOrder === "price-asc"
      ? firstRoom.pricePerNight - secondRoom.pricePerNight
      : secondRoom.pricePerNight - firstRoom.pricePerNight,
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <ResultsHeader
          resultCount={rooms.length}
          sortOrder={sortOrder}
          onChange={setSortOrder}
        />
      <div className="grid min-w-0 grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] md:gap-6 lg:gap-8">
        <section aria-label="Resultados de alojamientos" className="min-w-0">
          <RoomGrid rooms={sortedRooms} />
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
};

export default CatalogContent;
"use client";

import { useState } from "react";
import { rooms } from "@/data/rooms";
import MapPlaceholder from "@/components/catalog/MapPlaceholder";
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

          <MapPlaceholder />
        </div>
      </main>
    </div>
  );
};

export default CatalogContent;
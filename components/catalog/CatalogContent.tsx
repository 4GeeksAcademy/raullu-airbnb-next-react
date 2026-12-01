"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { rooms } from "@/data/room-inventory";
import { filterRooms } from "@/lib/room-filters";
import RoomMap from "@/components/catalog/RoomMap";
import ResultsHeader, { type SortOrder } from "@/components/catalog/ResultsHeader";
import EmptyState from "@/components/shared/EmptyState";
import RoomGrid from "@/components/shared/RoomGrid";

const CatalogContent = () => {
  const [sortOrder, setSortOrder] = useState<SortOrder>("price-asc");
  const [pagination, setPagination] = useState({ filterKey: "", page: 1 });
  const searchParams = useSearchParams();
  const destination = searchParams.get("destination") ?? "";
  const requestedGuests = Number(searchParams.get("guests") ?? 1);
  const guests = Number.isFinite(requestedGuests) ? Math.max(1, requestedGuests) : 1;
  const categoryId = searchParams.get("category") ?? undefined;
  const matchingRooms = filterRooms(rooms, { destination, guests, categoryId });
  const sortedRooms = [...matchingRooms].sort((firstRoom, secondRoom) =>
    sortOrder === "price-asc"
      ? firstRoom.pricePerNight - secondRoom.pricePerNight
      : secondRoom.pricePerNight - firstRoom.pricePerNight,
  );
  const pageSize = 15;
  const totalPages = Math.ceil(sortedRooms.length / pageSize);
  const filterKey = `${destination.trim().toLowerCase()}:${guests}:${sortOrder}:${categoryId ?? ""}`;
  const currentPage = pagination.filterKey === filterKey ? pagination.page : 1;
  const pageRooms = sortedRooms.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const firstResult = sortedRooms.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastResult = Math.min(currentPage * pageSize, sortedRooms.length);

  const changePage = (page: number) => setPagination({ filterKey, page });
  const changeSortOrder = (nextSortOrder: SortOrder) => {
    setSortOrder(nextSortOrder);
    setPagination({
      filterKey: `${destination.trim().toLowerCase()}:${guests}:${nextSortOrder}:${categoryId ?? ""}`,
      page: 1,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid min-w-0 grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] md:gap-6 lg:gap-8">
          <RoomMap rooms={sortedRooms} />
          <section aria-label="Resultados de alojamientos" className="min-w-0 md:col-start-1 md:row-start-1">
            <ResultsHeader
              resultCount={sortedRooms.length}
              sortOrder={sortOrder}
              onChange={changeSortOrder}
            />
            {pageRooms.length > 0 ? (
              <>
                <RoomGrid rooms={pageRooms} />
                {totalPages > 1 && (
                  <div className="mt-8 flex flex-col items-center gap-3">
                    <p className="text-sm text-zinc-600">
                      Mostrando {firstResult}-{lastResult} de {sortedRooms.length}
                    </p>
                    <nav aria-label="Paginación del catálogo" className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => changePage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="rounded-full border border-zinc-300 px-4 py-2 text-sm text-zinc-800 hover:border-zinc-900 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Anterior
                      </button>
                      {Array.from({ length: totalPages }, (_, index) => {
                        const page = index + 1;

                        return (
                          <button
                            key={page}
                            type="button"
                            aria-label={`Página ${page}`}
                            aria-current={currentPage === page ? "page" : undefined}
                            onClick={() => changePage(page)}
                            className={`h-10 min-w-10 rounded-full px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 ${
                              currentPage === page
                                ? "bg-zinc-900 text-white"
                                : "text-zinc-800 hover:bg-zinc-100"
                            }`}
                          >
                            {page}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => changePage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="rounded-full border border-zinc-300 px-4 py-2 text-sm text-zinc-800 hover:border-zinc-900 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Siguiente
                      </button>
                    </nav>
                  </div>
                )}
              </>
            ) : (
              <EmptyState
                title="No encontramos alojamientos"
                message="Prueba con otro destino o borra la búsqueda para ver todas las opciones."
              />
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default CatalogContent;
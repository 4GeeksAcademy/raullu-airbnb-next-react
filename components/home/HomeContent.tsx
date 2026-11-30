"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, rooms as initialRooms } from "@/data/room-inventory";
import { filterRooms } from "@/lib/room-filters";
import CategoryFilter, {
  ALL_CATEGORIES_ID,
} from "@/components/home/CategoryFilter";
import EmptyState from "@/components/shared/EmptyState";
import LoadingIndicator from "@/components/shared/LoadingIndicator";
import RoomGrid from "@/components/shared/RoomGrid";
import { useSearchContext } from "@/components/shared/SearchContext";
import type { Room } from "@/types/room";

const HomeContent = () => {
  const { destination, guests } = useSearchContext();
  const [allRooms, setAllRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    ALL_CATEGORIES_ID,
  );
  const visibleRooms = useMemo(
    () =>
      filterRooms(allRooms, {
        destination,
        guests,
        categoryId:
          selectedCategoryId === ALL_CATEGORIES_ID
            ? undefined
            : selectedCategoryId,
      }),
    [allRooms, destination, guests, selectedCategoryId],
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setAllRooms(initialRooms);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, []);

  const handleCategorySelect = (categoryId: string) =>
    setSelectedCategoryId(categoryId);

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto max-w-7xl px-4 pb-12 pt-5 sm:px-6 sm:pt-8 lg:px-8">
        <CategoryFilter
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onSelect={handleCategorySelect}
        />

        <section className="mt-7" aria-label="Alojamientos disponibles">
          <h1 className="mb-5 text-xl font-semibold text-zinc-900">
            Alojamientos para tu próxima escapada
          </h1>
          {isLoading ? (
            <LoadingIndicator />
          ) : visibleRooms.length > 0 ? (
            <RoomGrid rooms={visibleRooms} />
          ) : (
            <EmptyState
              title="No hay alojamientos disponibles"
              message="Prueba más tarde para descubrir nuevas opciones."
            />
          )}
        </section>
      </main>
    </div>
  );
};

export default HomeContent;
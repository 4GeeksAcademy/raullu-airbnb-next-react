"use client";

import { useEffect, useRef, useState } from "react";
import { categories, rooms as initialRooms } from "@/data/rooms";
import CategoryFilter, {
  ALL_CATEGORIES_ID,
} from "@/components/home/CategoryFilter";
import EmptyState from "@/components/shared/EmptyState";
import LoadingIndicator from "@/components/shared/LoadingIndicator";
import Navbar from "@/components/shared/Navbar";
import RoomGrid from "@/components/shared/RoomGrid";
import SearchBar from "@/components/shared/SearchBar";
import type { Room } from "@/types/room";

const filterRooms = (
  sourceRooms: Room[],
  searchText: string,
  selectedCategoryId: string,
): Room[] => {
  const query = searchText.trim().toLowerCase();

  return sourceRooms.filter((room) => {
    const matchesSearch =
      !query ||
      room.title.toLowerCase().includes(query) ||
      room.location.toLowerCase().includes(query);
    const matchesCategory =
      selectedCategoryId === ALL_CATEGORIES_ID ||
      room.category.id === selectedCategoryId;

    return matchesSearch && matchesCategory;
  });
};

const HomeContent = () => {
  const [searchText, setSearchText] = useState("");
  const [allRooms, setAllRooms] = useState<Room[]>([]);
  const [visibleRooms, setVisibleRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const searchTextRef = useRef("");
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    ALL_CATEGORIES_ID,
  );
  const selectedCategoryIdRef = useRef(ALL_CATEGORIES_ID);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setAllRooms(initialRooms);
      setVisibleRooms(
        filterRooms(
          initialRooms,
          searchTextRef.current,
          selectedCategoryIdRef.current,
        ),
      );
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, []);

  const handleSearchChange = (value: string) => {
    searchTextRef.current = value;
    setSearchText(value);
    setVisibleRooms(filterRooms(allRooms, value, selectedCategoryId));
  };

  const handleCategorySelect = (categoryId: string) => {
    selectedCategoryIdRef.current = categoryId;
    setSelectedCategoryId(categoryId);
    setVisibleRooms(filterRooms(allRooms, searchText, categoryId));
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-12 pt-5 sm:px-6 sm:pt-8 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <SearchBar value={searchText} onChange={handleSearchChange} />
        </div>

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
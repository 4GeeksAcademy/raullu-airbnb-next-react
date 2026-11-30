"use client";

import { useEffect, useRef, useState } from "react";
import { categories, rooms as initialRooms } from "@/data/rooms";
import EmptyState from "@/components/shared/EmptyState";
import LoadingIndicator from "@/components/shared/LoadingIndicator";
import Navbar from "@/components/shared/Navbar";
import RoomGrid from "@/components/shared/RoomGrid";
import SearchBar from "@/components/shared/SearchBar";
import type { Room } from "@/types/room";

const categoryIcons: Record<string, string> = {
  playa: "M2 12c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2M2 17c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2",
  montana: "m3 20 7-14 4 8 3-5 4 11H3Z",
  mansiones: "m3 11 9-7 9 7M5 10v10h14V10M9 20v-6h6v6",
  tendencias: "M3 17 9 11l4 4 8-9M15 6h6v6",
  cabanas: "m3 11 9-7 9 7M5 10v10h14V10M9 20v-6h6v6",
  piscinas: "M3 5v13m6-13v13m6-13v13m6-13v13M2 10h20M2 16c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1",
};

const filterRoomsBySearch = (sourceRooms: Room[], searchText: string): Room[] => {
  const query = searchText.trim().toLowerCase();

  if (!query) {
    return sourceRooms;
  }

  return sourceRooms.filter(
    (room) =>
      room.title.toLowerCase().includes(query) ||
      room.location.toLowerCase().includes(query),
  );
};

const HomeContent = () => {
  const [searchText, setSearchText] = useState("");
  const [allRooms, setAllRooms] = useState<Room[]>([]);
  const [visibleRooms, setVisibleRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const searchTextRef = useRef("");

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setAllRooms(initialRooms);
      setVisibleRooms(filterRoomsBySearch(initialRooms, searchTextRef.current));
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, []);

  const handleSearchChange = (value: string) => {
    searchTextRef.current = value;
    setSearchText(value);
    setVisibleRooms(filterRoomsBySearch(allRooms, value));
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-12 pt-5 sm:px-6 sm:pt-8 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <SearchBar value={searchText} onChange={handleSearchChange} />
        </div>

        <div className="-mx-4 mt-6 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div
            role="group"
            aria-label="Categorías de alojamientos"
            className="flex min-w-max items-start gap-7"
          >
            <span
              aria-current="true"
              className="flex min-w-14 flex-col items-center gap-2 border-b-2 border-zinc-900 pb-3 text-xs font-medium text-zinc-900"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                <path d="m12 3 1.6 6.4L20 11l-6.4 1.6L12 19l-1.6-6.4L4 11l6.4-1.6L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              Todo
            </span>
            {categories.map((category) => (
              <span
                key={category.id}
                className="flex min-w-14 flex-col items-center gap-2 border-b-2 border-transparent pb-3 text-xs font-medium text-zinc-500"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                  <path
                    d={categoryIcons[category.id]}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {category.label}
              </span>
            ))}
          </div>
        </div>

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
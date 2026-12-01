import type { Room } from "@/types/room";
import { getRoomCountry } from "@/lib/home-sections";

export interface RoomFilters {
  destination?: string;
  categoryId?: string;
  guests?: number;
}

const normalizeText = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();

export const filterRooms = (rooms: Room[], filters: RoomFilters): Room[] => {
  const destination = normalizeText(filters.destination ?? "");
  const guests = Math.max(1, filters.guests ?? 1);

  return rooms.filter((room) => {
    const matchesDestination =
      !destination ||
      normalizeText(room.title).includes(destination) ||
      normalizeText(room.location).includes(destination) ||
      normalizeText(getRoomCountry(room)).includes(destination);
    const matchesCategory =
      !filters.categoryId || room.category.id === filters.categoryId;
    const matchesCapacity = room.maxGuests >= guests;

    return matchesDestination && matchesCategory && matchesCapacity;
  });
};
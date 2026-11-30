import type { Room } from "@/types/room";

export interface RoomFilters {
  destination?: string;
  categoryId?: string;
}

const normalizeText = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();

export const filterRooms = (rooms: Room[], filters: RoomFilters): Room[] => {
  const destination = normalizeText(filters.destination ?? "");

  return rooms.filter((room) => {
    const matchesDestination =
      !destination ||
      normalizeText(room.title).includes(destination) ||
      normalizeText(room.location).includes(destination);
    const matchesCategory =
      !filters.categoryId || room.category.id === filters.categoryId;

    return matchesDestination && matchesCategory;
  });
};
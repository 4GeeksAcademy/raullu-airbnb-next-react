import type { Category, Room } from "@/types/room";

export interface HomeSectionData {
  id: string;
  title: string;
  href: string;
  rooms: Room[];
}

export const getRoomCountry = (room: Room): string => {
  const region = room.location.split(",").at(-1)?.trim() ?? "";
  return ["Cantabria", "Gran Canaria"].includes(region) ? "España" : region;
};

export const getHomeSections = (
  rooms: Room[],
  categories: Category[],
): HomeSectionData[] => {
  const countries = Array.from(new Set(rooms.map(getRoomCountry)));
  const themes = categories.filter((category) =>
    ["playa", "montana"].includes(category.id),
  );

  return countries.flatMap((country, index) => {
    const sections: HomeSectionData[] = [{
      id: `country-${country}`,
      title: `Alojamientos en ${country}`,
      href: `/catalog?destination=${encodeURIComponent(country)}`,
      rooms: rooms.filter((room) => getRoomCountry(room) === country),
    }];
    const theme = themes[index];
    const themeRooms = theme ? rooms.filter((room) => room.category.id === theme.id) : [];

    if (theme && themeRooms.length > 0) {
      sections.push({
        id: `theme-${theme.id}`,
        title: `Escapadas de ${theme.label.toLocaleLowerCase("es")}`,
        href: `/catalog?category=${encodeURIComponent(theme.id)}`,
        rooms: themeRooms,
      });
    }
    return sections;
  });
};
import RoomGrid from "@/components/shared/RoomGrid";
import type { Room } from "@/types/room";

interface NearbyRoomsSectionProps {
  currentRoom: Room;
  rooms: Room[];
}

const NearbyRoomsSection = ({ currentRoom, rooms }: NearbyRoomsSectionProps) => {
  const nearbyRooms = rooms
    .filter(
      (room) =>
        room.id !== currentRoom.id &&
        (room.category.id === currentRoom.category.id || room.location === currentRoom.location),
    )
    .slice(0, 4);

  if (nearbyRooms.length === 0) return null;

  return (
    <section className="border-b border-zinc-200 py-7">
      <h2 className="mb-5 text-lg font-semibold text-zinc-900">Más alojamientos para explorar</h2>
      <RoomGrid rooms={nearbyRooms} />
    </section>
  );
};

export default NearbyRoomsSection;
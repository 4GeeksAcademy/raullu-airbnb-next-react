import type { Room } from "@/types/room";
import RoomCard from "@/components/shared/RoomCard";

interface RoomGridProps {
  rooms: Room[];
}

const RoomGrid = ({ rooms }: RoomGridProps) => (
  <div className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
    {rooms.map((room) => (
      <RoomCard key={room.id} room={room} />
    ))}
  </div>
);

export default RoomGrid;
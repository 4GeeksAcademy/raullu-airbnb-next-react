import type { Room } from "@/types/room";
import RoomCard from "@/components/shared/RoomCard";

interface RoomGridProps {
  rooms: Room[];
}

const RoomGrid = ({ rooms }: RoomGridProps) => (
  <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-x-6 gap-y-8">
    {rooms.map((room) => (
      <RoomCard key={room.id} room={room} />
    ))}
  </div>
);

export default RoomGrid;
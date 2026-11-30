import Amenities from "@/components/room/Amenities";
import BookingCard from "@/components/room/BookingCard";
import HostInfo from "@/components/room/HostInfo";
import PhotoGallery from "@/components/room/PhotoGallery";
import RoomHeader from "@/components/room/RoomHeader";
import type { Room } from "@/types/room";

interface RoomDetailViewProps {
  room: Room;
}

const RoomDetailView = ({ room }: RoomDetailViewProps) => (
  <div>
    <PhotoGallery photos={room.photos} />
    <div className="grid min-w-0 grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] md:gap-10">
      <div className="min-w-0">
        <RoomHeader
          title={room.title}
          location={room.location}
          rating={room.rating}
          reviewCount={room.reviewCount}
          guestCapacity={room.maxGuests}
        />
        <HostInfo host={room.host} />
        <Amenities amenities={room.amenities} />
      </div>
      <aside className="min-w-0 md:sticky md:top-6 md:self-start">
        <BookingCard
          pricePerNight={room.pricePerNight}
          maxGuests={room.maxGuests}
        />
      </aside>
    </div>
  </div>
);

export default RoomDetailView;
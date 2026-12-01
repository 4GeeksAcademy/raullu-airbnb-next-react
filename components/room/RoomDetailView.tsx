import Amenities from "@/components/room/Amenities";
import BookingCard from "@/components/room/BookingCard";
import BedroomsSection from "@/components/room/BedroomsSection";
import DescriptionSection from "@/components/room/DescriptionSection";
import HostInfo from "@/components/room/HostInfo";
import HostProfileSection from "@/components/room/HostProfileSection";
import LocationSection from "@/components/room/LocationSection";
import NearbyRoomsSection from "@/components/room/NearbyRoomsSection";
import PhotoGallery from "@/components/room/PhotoGallery";
import ReviewsSection from "@/components/room/ReviewsSection";
import RoomHighlights from "@/components/room/RoomHighlights";
import RoomHeader from "@/components/room/RoomHeader";
import { rooms } from "@/data/room-inventory";
import type { Room } from "@/types/room";

interface RoomDetailViewProps {
  room: Room;
}

const RoomDetailView = ({ room }: RoomDetailViewProps) => (
  <div className="flex min-w-0 flex-col">
    <div className="order-2 md:order-1">
      <RoomHeader
        title={room.title}
        location={room.location}
        rating={room.rating}
        reviewCount={room.reviewCount}
        guestCapacity={room.maxGuests}
      />
    </div>
    <div className="order-1 md:order-2">
      <PhotoGallery photos={room.photos} />
    </div>
    <div className="order-3 grid min-w-0 grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] md:gap-10">
      <div className="min-w-0">
        <HostInfo host={room.host} />
          <RoomHighlights room={room} />
          <DescriptionSection room={room} />
          <ReviewsSection room={room} />
        <Amenities amenities={room.amenities} />
          <BedroomsSection room={room} />
          <LocationSection location={room.location} />
          <HostProfileSection host={room.host} />
          <NearbyRoomsSection currentRoom={room} rooms={rooms} />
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
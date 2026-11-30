export interface Category {
  id: string;
  label: string;
  icon?: string;
}

export interface Amenity {
  id: string;
  label: string;
  icon: string;
}

export interface Host {
  id: string;
  name: string;
  avatar: string;
  yearsExperience: number;
  isSuperhost: boolean;
  bio: string;
}

export interface RoomPhoto {
  src: string;
  alt: string;
}

export interface Room {
  id: string;
  title: string;
  location: string;
  category: Category;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  description: string;
  photos: RoomPhoto[];
  maxGuests: number;
  host: Host;
  amenities: Amenity[];
  bedroomCount: number;
  bedCount: number;
  bathroomCount: number;
}
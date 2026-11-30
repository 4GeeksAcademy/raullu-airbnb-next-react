import {
  categories as baseCategories,
  rooms as baseRooms,
} from "@/data/rooms";
import type { Amenity, Category, Host, Room, RoomPhoto } from "@/types/room";

interface RoomSeed {
  id: string;
  title: string;
  location: string;
  categoryId: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  description: string;
  maxGuests: number;
  hostId: string;
  amenityIds: string[];
  bedroomCount: number;
  bedCount: number;
  bathroomCount: number;
  photoColors: [string, string];
}

const categoryById = new Map<string, Category>(baseCategories.map((item) => [item.id, item]));
const hostById = new Map<string, Host>(baseRooms.map((room) => [room.host.id, room.host]));
const amenityById = new Map<string, Amenity>(
  baseRooms.flatMap((room) => room.amenities).map((item) => [item.id, item]),
);

const requireEntry = <T,>(entries: Map<string, T>, id: string, type: string): T => {
  const entry = entries.get(id);
  if (!entry) throw new Error(`Unknown ${type} reference: ${id}`);
  return entry;
};

const createPhoto = (room: RoomSeed, index: number): RoomPhoto => {
  const [skyColor, landscapeColor] = room.photoColors;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="${skyColor}"/><circle cx="${600 - index * 75}" cy="145" r="58" fill="#fff" fill-opacity=".65"/><path d="M0 390 Q170 300 340 390 T800 350 V600 H0Z" fill="${landscapeColor}"/><path d="M0 465 Q180 390 360 470 T800 420 V600 H0Z" fill="#fff" fill-opacity=".35"/><text x="400" y="555" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#334155">VISTA ${index + 1}</text></svg>`;

  return {
    src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
    alt: `${room.title}, fotografía de muestra ${index + 1}`,
  };
};

const createRoom = (seed: RoomSeed): Room => ({
  id: seed.id,
  title: seed.title,
  location: seed.location,
  category: requireEntry(categoryById, seed.categoryId, "category"),
  pricePerNight: seed.pricePerNight,
  rating: seed.rating,
  reviewCount: seed.reviewCount,
  description: seed.description,
  photos: [0, 1, 2].map((index) => createPhoto(seed, index)),
  maxGuests: seed.maxGuests,
  host: requireEntry(hostById, seed.hostId, "host"),
  amenities: seed.amenityIds.map((id) => requireEntry(amenityById, id, "amenity")),
  bedroomCount: seed.bedroomCount,
  bedCount: seed.bedCount,
  bathroomCount: seed.bathroomCount,
});

const additionalRoomSeeds: RoomSeed[] = [
  { id: "casita-marea-turquesa", title: "Casita Marea Turquesa", location: "Formentera, España", categoryId: "playa", pricePerNight: 220, rating: 4.95, reviewCount: 91, description: "Casa isleña con terraza luminosa, cerca de calas tranquilas y senderos junto al mar.", maxGuests: 4, hostId: "sofia-martin", amenityIds: ["wifi", "kitchen", "ocean-view", "air-conditioning"], bedroomCount: 2, bedCount: 3, bathroomCount: 1, photoColors: ["#d7edf0", "#77aebb"] },
  { id: "piso-balcon-marina", title: "Piso Balcón de la Marina", location: "A Coruña, España", categoryId: "playa", pricePerNight: 138, rating: 4.88, reviewCount: 67, description: "Apartamento acogedor con vistas al puerto y restaurantes locales a pocos pasos.", maxGuests: 3, hostId: "diego-ruiz", amenityIds: ["wifi", "kitchen", "washer", "workspace"], bedroomCount: 1, bedCount: 2, bathroomCount: 1, photoColors: ["#e0edf0", "#7799a3"] },
  { id: "refugio-piedra-azul", title: "Refugio Piedra Azul", location: "Aínsa, España", categoryId: "montana", pricePerNight: 132, rating: 4.92, reviewCount: 58, description: "Casa de montaña restaurada con vistas al valle y rutas naturales desde el pueblo.", maxGuests: 5, hostId: "lucia-vidal", amenityIds: ["wifi", "kitchen", "fireplace", "parking"], bedroomCount: 2, bedCount: 3, bathroomCount: 2, photoColors: ["#dbe7ee", "#829eae"] },
  { id: "casa-nieve-serena", title: "Casa Nieve Serena", location: "Cerler, España", categoryId: "montana", pricePerNight: 198, rating: 4.96, reviewCount: 104, description: "Alojamiento de madera con chimenea, balcón panorámico y espacio para guardar equipo.", maxGuests: 6, hostId: "mateo-santos", amenityIds: ["wifi", "kitchen", "fireplace", "parking", "washer"], bedroomCount: 3, bedCount: 4, bathroomCount: 2, photoColors: ["#e5e9ec", "#8394a0"] },
  { id: "palacio-patio-verde", title: "Palacio del Patio Verde", location: "Córdoba, España", categoryId: "mansiones", pricePerNight: 475, rating: 4.94, reviewCount: 43, description: "Residencia histórica con patio sombreado, techos altos y habitaciones llenas de luz.", maxGuests: 9, hostId: "alex-molina", amenityIds: ["wifi", "kitchen", "garden", "air-conditioning", "pool"], bedroomCount: 5, bedCount: 6, bathroomCount: 4, photoColors: ["#e8dfd5", "#a8876e"] },
  { id: "villa-olivar-antiguo", title: "Villa del Olivar Antiguo", location: "Ronda, España", categoryId: "mansiones", pricePerNight: 620, rating: 4.99, reviewCount: 36, description: "Villa privada entre olivos con piscina, comedor exterior y vistas a la sierra.", maxGuests: 11, hostId: "sofia-martin", amenityIds: ["wifi", "kitchen", "pool", "garden", "bbq"], bedroomCount: 5, bedCount: 7, bathroomCount: 4, photoColors: ["#e7dfd1", "#8c9877"] },
  { id: "cabana-niebla-verde", title: "Cabaña Niebla Verde", location: "Liébana, Cantabria", categoryId: "cabanas", pricePerNight: 102, rating: 4.91, reviewCount: 75, description: "Cabaña entre árboles con porche cubierto y chimenea para tardes tranquilas.", maxGuests: 4, hostId: "ines-costa", amenityIds: ["wifi", "kitchen", "fireplace", "garden"], bedroomCount: 2, bedCount: 3, bathroomCount: 1, photoColors: ["#e8dfcc", "#a78961"] },
  { id: "refugio-lago-escondido", title: "Refugio del Lago Escondido", location: "Banyoles, España", categoryId: "cabanas", pricePerNight: 126, rating: 4.9, reviewCount: 52, description: "Pequeña casa de campo con jardín privado y acceso fácil a paseos junto al lago.", maxGuests: 4, hostId: "diego-ruiz", amenityIds: ["wifi", "kitchen", "garden", "parking", "bbq"], bedroomCount: 2, bedCount: 2, bathroomCount: 1, photoColors: ["#d7e1d3", "#7d987a"] },
  { id: "villa-agua-esmeralda", title: "Villa Agua Esmeralda", location: "Jávea, España", categoryId: "piscinas", pricePerNight: 295, rating: 4.97, reviewCount: 112, description: "Casa mediterránea con piscina privada, sombra natural y terraza para cenas al aire libre.", maxGuests: 7, hostId: "mateo-santos", amenityIds: ["wifi", "kitchen", "pool", "ocean-view", "bbq"], bedroomCount: 3, bedCount: 5, bathroomCount: 2, photoColors: ["#d9eef0", "#61aab3"] },
  { id: "casa-patio-limon", title: "Casa Patio Limón", location: "Cádiz, España", categoryId: "piscinas", pricePerNight: 188, rating: 4.89, reviewCount: 64, description: "Casa luminosa con patio privado, pequeña piscina y cocina abierta para compartir.", maxGuests: 5, hostId: "lucia-vidal", amenityIds: ["wifi", "kitchen", "pool", "air-conditioning", "washer"], bedroomCount: 2, bedCount: 3, bathroomCount: 2, photoColors: ["#eadfcd", "#bd946a"] },
  { id: "loft-arte-porto", title: "Loft Arte do Porto", location: "Oporto, Portugal", categoryId: "tendencias", pricePerNight: 149, rating: 4.93, reviewCount: 137, description: "Loft contemporáneo en un edificio histórico, rodeado de cafés, galerías y librerías.", maxGuests: 3, hostId: "ines-costa", amenityIds: ["wifi", "kitchen", "workspace", "air-conditioning"], bedroomCount: 1, bedCount: 2, bathroomCount: 1, photoColors: ["#e6dce5", "#a1849c"] },
  { id: "estudio-jardin-lisboa", title: "Estudio Jardín de Lisboa", location: "Lisboa, Portugal", categoryId: "tendencias", pricePerNight: 172, rating: 4.96, reviewCount: 98, description: "Estudio de diseño con patio verde, luz de mañana y una zona cómoda para trabajar.", maxGuests: 2, hostId: "alex-molina", amenityIds: ["wifi", "kitchen", "workspace", "garden", "washer"], bedroomCount: 1, bedCount: 1, bathroomCount: 1, photoColors: ["#dbe5e8", "#7f9da8"] },
  { id: "loft-canal-copenhague", title: "Loft del Canal", location: "Copenhague, Dinamarca", categoryId: "tendencias", pricePerNight: 230, rating: 4.9, reviewCount: 81, description: "Apartamento minimalista junto al canal con cocina amplia y diseño local.", maxGuests: 4, hostId: "diego-ruiz", amenityIds: ["wifi", "kitchen", "workspace", "washer"], bedroomCount: 2, bedCount: 2, bathroomCount: 1, photoColors: ["#e4e9ec", "#849ca5"] },
  { id: "casa-arcilla-marrakech", title: "Casa de Arcilla y Luz", location: "Marrakech, Marruecos", categoryId: "mansiones", pricePerNight: 340, rating: 4.92, reviewCount: 57, description: "Riad sereno con patio interior, detalles artesanales y terraza privada sobre la medina.", maxGuests: 8, hostId: "sofia-martin", amenityIds: ["wifi", "kitchen", "pool", "air-conditioning", "garden"], bedroomCount: 4, bedCount: 5, bathroomCount: 3, photoColors: ["#eadccd", "#b48661"] },
  { id: "chalet-cedro-alpino", title: "Chalet Cedro Alpino", location: "Innsbruck, Austria", categoryId: "montana", pricePerNight: 245, rating: 4.98, reviewCount: 126, description: "Chalet cálido con vistas a los Alpes, chimenea y espacio para descansar tras las rutas.", maxGuests: 6, hostId: "mateo-santos", amenityIds: ["wifi", "kitchen", "fireplace", "hot-tub", "parking"], bedroomCount: 3, bedCount: 4, bathroomCount: 2, photoColors: ["#dbe7ee", "#829eae"] },
  { id: "bungalow-duna-dorada", title: "Bungalow Duna Dorada", location: "Maspalomas, Gran Canaria", categoryId: "playa", pricePerNight: 158, rating: 4.87, reviewCount: 73, description: "Bungalow privado cerca de las dunas, con terraza soleada y piscina compartida.", maxGuests: 4, hostId: "lucia-vidal", amenityIds: ["wifi", "kitchen", "pool", "air-conditioning", "parking"], bedroomCount: 2, bedCount: 3, bathroomCount: 1, photoColors: ["#f0dfc7", "#c98e69"] },
  { id: "villa-acantilado-blanco", title: "Villa del Acantilado Blanco", location: "Lagos, Portugal", categoryId: "piscinas", pricePerNight: 390, rating: 4.97, reviewCount: 89, description: "Villa abierta al Atlántico con piscina, grandes ventanales y terraza sobre la costa.", maxGuests: 8, hostId: "alex-molina", amenityIds: ["wifi", "kitchen", "pool", "ocean-view", "bbq"], bedroomCount: 4, bedCount: 5, bathroomCount: 3, photoColors: ["#d9eef0", "#61aab3"] },
  { id: "casa-hiedra-antigua", title: "Casa de la Hiedra Antigua", location: "Girona, España", categoryId: "cabanas", pricePerNight: 118, rating: 4.94, reviewCount: 69, description: "Casa de piedra con patio cubierto de hiedra, junto a las calles del casco antiguo.", maxGuests: 4, hostId: "ines-costa", amenityIds: ["wifi", "kitchen", "garden", "washer", "workspace"], bedroomCount: 2, bedCount: 2, bathroomCount: 1, photoColors: ["#d5e0d2", "#829a78"] },
];

const additionalRooms = additionalRoomSeeds.map(createRoom);

export const categories = baseCategories;
export const rooms: Room[] = [...baseRooms, ...additionalRooms];

export const getRoomById = (id: string): Room | undefined =>
  rooms.find((room) => room.id === id);
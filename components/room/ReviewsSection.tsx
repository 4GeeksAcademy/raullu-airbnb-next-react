import type { Room } from "@/types/room";

interface ReviewsSectionProps {
  room: Room;
}

interface ReviewPreview {
  name: string;
  location: string;
  text: string;
}

const reviewPreviews: Record<string, ReviewPreview[]> = {
  playa: [
    { name: "Marina", location: "Barcelona", text: "Una estancia muy agradable, con todo lo necesario para disfrutar de la zona." },
    { name: "Pablo", location: "Madrid", text: "El alojamiento estaba cuidado y fue fácil organizar la llegada." },
  ],
  montana: [
    { name: "Clara", location: "Valencia", text: "Un lugar tranquilo para descansar y recorrer el entorno." },
    { name: "Javier", location: "Bilbao", text: "La casa estaba bien equipada y la estancia fue muy cómoda." },
  ],
  mansiones: [
    { name: "Elena", location: "Sevilla", text: "Un espacio especial, amplio y muy agradable para compartir." },
    { name: "Nicolás", location: "Zaragoza", text: "La estancia fue cómoda y el alojamiento tenía mucho encanto." },
  ],
  tendencias: [
    { name: "Aina", location: "Palma", text: "Un alojamiento luminoso, cómodo y bien pensado." },
    { name: "Tomás", location: "Madrid", text: "Todo estaba preparado para disfrutar de unos días en la ciudad." },
  ],
  cabanas: [
    { name: "Inés", location: "Oviedo", text: "Un rincón tranquilo y acogedor para desconectar." },
    { name: "Raúl", location: "Santander", text: "La casa estaba limpia, equipada y rodeada de calma." },
  ],
  piscinas: [
    { name: "Carla", location: "Málaga", text: "Disfrutamos mucho del espacio y de la zona exterior." },
    { name: "Sergio", location: "Alicante", text: "Una estancia cómoda, con buenas comodidades para descansar." },
  ],
};

const ReviewsSection = ({ room }: ReviewsSectionProps) => {
  const previews = reviewPreviews[room.category.id] ?? reviewPreviews.tendencias;

  return (
    <section className="border-b border-zinc-200 py-7">
      <h2 className="text-lg font-semibold text-zinc-900">
        <span aria-hidden="true">★ </span>
        {room.rating.toFixed(2)} · {room.reviewCount} reseñas
      </h2>
      <p className="mt-1 text-sm text-zinc-500">Opiniones destacadas de huéspedes</p>
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {previews.map((review) => (
          <article key={review.name} className="min-w-0 rounded-lg border border-zinc-200 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-zinc-900">{review.name}</h3>
                <p className="text-xs text-zinc-500">{review.location}</p>
              </div>
              <span aria-label="5 de 5 estrellas" className="shrink-0 text-sm text-zinc-900">
                ★★★★★
              </span>
            </div>
            <p className="mt-4 text-sm leading-6 text-zinc-700">{review.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ReviewsSection;
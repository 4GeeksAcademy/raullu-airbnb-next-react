"use client";

import { useState } from "react";
import GuestCounter from "@/components/room/GuestCounter";

interface BookingCardProps {
  pricePerNight: number;
  maxGuests: number;
}

const priceFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const BookingCard = ({ pricePerNight, maxGuests }: BookingCardProps) => {
  const [guestCount, setGuestCount] = useState(1);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const handleReserve = () => {
    const guestLabel = guestCount === 1 ? "1 huésped" : `${guestCount} huéspedes`;
    setConfirmation(
      `Solicitud simulada para ${guestLabel}. No se ha realizado ninguna reserva ni pago.`,
    );
  };

  return (
    <section
      aria-label="Reserva simulada"
      className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm"
    >
      <p className="text-sm text-zinc-600">
        <span className="text-xl font-semibold text-zinc-900">
          {priceFormatter.format(pricePerNight)}
        </span>{" "}
        por noche
      </p>

      <div className="my-5 border-y border-zinc-200 py-4">
        <GuestCounter
          value={guestCount}
          min={1}
          max={maxGuests}
          onChange={(value) => {
            setGuestCount(value);
            setConfirmation(null);
          }}
        />
      </div>

      <button
        type="button"
        onClick={handleReserve}
        className="w-full rounded-lg bg-rose-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
      >
        Reservar
      </button>
      <p className="mt-3 text-center text-xs text-zinc-500">
        Acción de demostración. No se procesan reservas ni pagos.
      </p>
      {confirmation && (
        <p role="status" aria-live="polite" className="mt-3 text-sm text-zinc-700">
          {confirmation}
        </p>
      )}
    </section>
  );
};

export default BookingCard;
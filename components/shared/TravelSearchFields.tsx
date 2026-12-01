import Link from "next/link";
import type { MouseEvent } from "react";
import type { SearchCriteria } from "@/components/shared/SearchContext";

interface TravelSearchFieldsProps {
  criteria: SearchCriteria;
  searchHref: string;
  onDestinationChange: (value: string) => void;
  onCheckInChange: (value: string) => void;
  onCheckOutChange: (value: string) => void;
  onGuestsChange: (value: number) => void;
  onNavigate?: () => void;
  compact?: boolean;
}

const TravelSearchFields = ({
  criteria,
  searchHref,
  onDestinationChange,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
  onNavigate,
  compact = false,
}: TravelSearchFieldsProps) => {
  const openDatePicker = (event: MouseEvent<HTMLLabelElement>) => {
    if (event.target instanceof HTMLInputElement) return;

    const input = event.currentTarget.querySelector<HTMLInputElement>(
      'input[type="date"]',
    );
    if (!input) return;

    try {
      input.showPicker();
    } catch {
      input.focus();
    }
  };

  const labelClass = compact
    ? "block min-w-0 rounded-xl border border-zinc-200 px-4 py-3"
    : "min-w-0 flex-1 px-4 py-2";
  const inputClass = "mt-1 block w-full min-w-0 truncate bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-500";

  return (
    <div
      className={
        compact
          ? "grid gap-3 rounded-2xl border border-zinc-200 bg-white p-3 shadow-lg"
          : "flex min-w-0 items-center rounded-full border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md"
      }
    >
      <label className={labelClass}>
        <span className="block text-xs font-semibold text-zinc-800">Destino</span>
        <input
          type="search"
          value={criteria.destination}
          onChange={(event) => onDestinationChange(event.target.value)}
          placeholder="Buscar destinos"
          aria-label="Destino"
          className={inputClass}
        />
      </label>
      {!compact && <span aria-hidden="true" className="h-9 border-l border-zinc-200" />}
      <label className={labelClass} onClick={openDatePicker}>
        <span className="block text-xs font-semibold text-zinc-800">Llegada</span>
        <input
          type="date"
          value={criteria.checkIn}
          max={criteria.checkOut || undefined}
          onChange={(event) => onCheckInChange(event.target.value)}
          aria-label="Fecha de llegada"
          className={inputClass}
        />
      </label>
      {!compact && <span aria-hidden="true" className="h-9 border-l border-zinc-200" />}
      <label className={labelClass} onClick={openDatePicker}>
        <span className="block text-xs font-semibold text-zinc-800">Salida</span>
        <input
          type="date"
          value={criteria.checkOut}
          min={criteria.checkIn || undefined}
          onChange={(event) => onCheckOutChange(event.target.value)}
          aria-label="Fecha de salida"
          className={inputClass}
        />
      </label>
      {!compact && <span aria-hidden="true" className="h-9 border-l border-zinc-200" />}
      <label className={compact ? labelClass : "min-w-24 px-4 py-2"}>
        <span className="block text-xs font-semibold text-zinc-800">Viajeros</span>
        <select
          value={criteria.guests}
          onChange={(event) => onGuestsChange(Number(event.target.value))}
          aria-label="Número de viajeros"
          className={`${inputClass} cursor-pointer`}
        >
          {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => (
            <option key={count} value={count}>
              {count} {count === 1 ? "viajero" : "viajeros"}
            </option>
          ))}
        </select>
      </label>
      <Link
        href={searchHref}
        onClick={onNavigate}
        aria-label="Buscar alojamientos"
        className={`flex shrink-0 items-center justify-center gap-2 bg-rose-500 font-medium text-white transition-colors hover:bg-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 ${
          compact
            ? "min-h-11 rounded-xl px-5 text-sm"
            : "m-2 h-11 w-11 rounded-full"
        }`}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" strokeWidth="2" />
          <path d="m15.5 15.5 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        {compact && <span>Buscar alojamientos</span>}
      </Link>
    </div>
  );
};

export default TravelSearchFields;
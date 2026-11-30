"use client";

import { useState } from "react";
import TravelSearchFields from "@/components/shared/TravelSearchFields";
import { useSearchContext } from "@/components/shared/SearchContext";

const SearchBar = () => {
  const search = useSearchContext();
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);
  const parameters = new URLSearchParams();

  if (search.destination.trim()) parameters.set("destination", search.destination.trim());
  if (search.checkIn) parameters.set("checkIn", search.checkIn);
  if (search.checkOut) parameters.set("checkOut", search.checkOut);
  parameters.set("guests", String(search.guests));

  const query = parameters.toString();
  const searchHref = query ? `/catalog?${query}` : "/catalog";
  const dateSummary = search.checkIn && search.checkOut
    ? `${search.checkIn} · ${search.checkOut}`
    : "Cualquier fecha";

  return (
    <div className="relative min-w-0">
      <div className="hidden lg:block">
        <TravelSearchFields
          criteria={search}
          searchHref={searchHref}
          onDestinationChange={search.setDestination}
          onCheckInChange={search.setCheckIn}
          onCheckOutChange={search.setCheckOut}
          onGuestsChange={search.setGuests}
        />
      </div>
      <div className="lg:hidden">
        <button
          type="button"
          aria-expanded={isMobileExpanded}
          aria-controls="mobile-travel-search"
          onClick={() => setIsMobileExpanded((expanded) => !expanded)}
          className="flex min-h-12 w-full items-center justify-between gap-3 rounded-full border border-zinc-200 bg-white px-4 text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
        >
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium text-zinc-900">
              {search.destination || "¿Adónde vas?"}
            </span>
            <span className="block truncate text-xs text-zinc-500">
              {dateSummary} · {search.guests} {search.guests === 1 ? "viajero" : "viajeros"}
            </span>
          </span>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-zinc-600" fill="none">
            <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" strokeWidth="2" />
            <path d="m15.5 15.5 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        {isMobileExpanded && (
          <div id="mobile-travel-search" className="absolute left-0 right-0 z-40 mt-2">
            <TravelSearchFields
              compact
              criteria={search}
              searchHref={searchHref}
              onDestinationChange={search.setDestination}
              onCheckInChange={search.setCheckIn}
              onCheckOutChange={search.setCheckOut}
              onGuestsChange={search.setGuests}
              onNavigate={() => setIsMobileExpanded(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
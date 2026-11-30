"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export interface SearchCriteria {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

interface SearchContextValue extends SearchCriteria {
  setDestination: (value: string) => void;
  setCheckIn: (value: string) => void;
  setCheckOut: (value: string) => void;
  setGuests: (value: number) => void;
}

const SearchContext = createContext<SearchContextValue | null>(null);

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  return (
    <SearchContext.Provider
      value={{
        destination,
        checkIn,
        checkOut,
        guests,
        setDestination,
        setCheckIn,
        setCheckOut,
        setGuests,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export const useSearchContext = (): SearchContextValue => {
  const context = useContext(SearchContext);

  if (!context) {
    throw new Error("useSearchContext debe usarse dentro de SearchProvider");
  }

  return context;
};
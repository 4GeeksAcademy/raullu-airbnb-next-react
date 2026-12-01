"use client";

import { useState } from "react";
import { TileLayer } from "react-leaflet";

const MapTiles = () => {
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  return (
    <>
      <TileLayer
        key={attempt}
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        eventHandlers={{ tileerror: () => setHasError(true) }}
      />
      {hasError && (
        <div role="status" className="absolute inset-x-3 bottom-8 z-[1000] rounded-lg bg-white p-3 text-sm text-zinc-900 shadow-md">
          No se pudo cargar el fondo del mapa. Las ubicaciones siguen disponibles.
          <button
            type="button"
            onClick={() => { setHasError(false); setAttempt(attempt + 1); }}
            className="ml-2 underline focus-visible:outline-2"
          >
            Reintentar
          </button>
        </div>
      )}
    </>
  );
};

export default MapTiles;
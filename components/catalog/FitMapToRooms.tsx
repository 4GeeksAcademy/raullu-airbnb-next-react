"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";

interface FitMapToRoomsProps {
  positions: [number, number][];
}

const FitMapToRooms = ({ positions }: FitMapToRoomsProps) => {
  const map = useMap();

  useEffect(() => {
    const fitResults = () => {
      map.invalidateSize({ pan: false });
      if (positions.length === 0) {
        map.setView([40.4168, -3.7038], 5);
      } else if (positions.length === 1) {
        map.setView(positions[0], 13);
      } else {
        map.fitBounds(positions, { padding: [48, 48], maxZoom: 13 });
      }
    };

    fitResults();
    const observer = new ResizeObserver(fitResults);
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map, positions]);

  return null;
};

export default FitMapToRooms;
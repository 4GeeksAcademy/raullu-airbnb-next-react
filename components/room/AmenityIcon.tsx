interface AmenityIconProps {
  name: string;
}

const iconPaths: Record<string, string> = {
  wifi: "M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0M12 19v.01",
  "cooking-pot": "M3 10h18M5 10v10h14V10M8 6h8M11 3h2",
  car: "M5 11 7 5h10l2 6M3 12h18v7H3zM7 16h.01M17 16h.01",
  waves: "M2 9c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2",
  sun: "M3 18h18M5 18a7 7 0 0 1 14 0M12 3v2M4.9 6l1.5 1.5M19.1 6l-1.5 1.5",
  flame: "M12 22a7 7 0 0 0 7-7c0-3-2-5-3-8-1 3-2 4-4 5 0-3-2-6-4-8 0 4-3 6-3 11a7 7 0 0 0 7 7Z",
  bath: "M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-3ZM7 12V6a3 3 0 0 1 6 0",
  wind: "M3 8h13a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h8a3 3 0 1 1-3 3",
  "briefcase-business": "M3 8h18v12H3zM8 8V5h8v3M3 13h18M10 13v2h4v-2",
  trees: "M12 21v-8M8 21h8M12 3 7 12h10L12 3ZM5 8 2 14h6L5 8ZM19 8l-3 6h6l-3-6Z",
  utensils: "M6 3v7M3 3v4a3 3 0 0 0 6 0V3M6 10v11M16 3v18M16 3c3 2 4 5 4 8h-4",
  "washing-machine": "M4 3h16v18H4zM7 7h.01M10 7h.01M12 14a4 4 0 1 0 0-.01",
  default: "M5 12h14M12 5v14",
};

const AmenityIcon = ({ name }: AmenityIconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-5 w-5 shrink-0 text-zinc-700"
    fill="none"
  >
    <path
      d={iconPaths[name] ?? iconPaths.default}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default AmenityIcon;
interface GuestCounterProps {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

const GuestCounter = ({ value, min, max, onChange }: GuestCounterProps) => (
  <div className="flex items-center justify-between gap-4">
    <div>
      <p className="text-sm font-medium text-zinc-900">Huéspedes</p>
      <p className="mt-1 text-xs text-zinc-500">Máximo {max}</p>
    </div>
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label="Reducir huéspedes"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition-colors hover:border-zinc-900 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
          <path d="M4 10h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </button>
      <output aria-live="polite" className="min-w-5 text-center text-sm font-medium text-zinc-900">
        {value}
      </output>
      <button
        type="button"
        aria-label="Aumentar huéspedes"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition-colors hover:border-zinc-900 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
          <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  </div>
);

export default GuestCounter;
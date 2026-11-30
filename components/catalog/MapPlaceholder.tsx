const MapPlaceholder = () => (
  <aside
    aria-label="Área reservada para el mapa"
    className="min-w-0 md:sticky md:top-6 md:self-start"
  >
    <div className="flex aspect-[4/3] min-h-72 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-100 px-6 text-center text-zinc-600 md:aspect-auto md:h-[calc(100vh-12rem)] md:min-h-96">
      <div>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="mx-auto h-8 w-8 text-rose-500"
          fill="none"
        >
          <path
            d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        </svg>
        <p className="mt-3 font-medium text-zinc-800">Mapa</p>
      </div>
    </div>
  </aside>
);

export default MapPlaceholder;
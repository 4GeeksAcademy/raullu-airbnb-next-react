interface LocationSectionProps {
  location: string;
}

const LocationSection = ({ location }: LocationSectionProps) => (
  <section className="border-b border-zinc-200 py-7">
    <h2 className="text-lg font-semibold text-zinc-900">¿Dónde me voy a quedar?</h2>
    <p className="mt-2 text-sm text-zinc-600">{location}</p>
    <div className="relative mt-4 aspect-[16/8] overflow-hidden rounded-xl bg-[#edf0e7]">
      <svg aria-hidden="true" viewBox="0 0 800 400" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M-30 70 220 145 390 35 850 125M-20 300 180 230 380 360 820 245M150-20 265 420M540-20 470 420M730-20 610 420" fill="none" stroke="#fff" strokeWidth="22" />
        <path d="M-30 70 220 145 390 35 850 125M-20 300 180 230 380 360 820 245M150-20 265 420M540-20 470 420M730-20 610 420" fill="none" stroke="#d7dcd1" strokeWidth="2" />
        <path d="M360-20 410 420" fill="none" stroke="#b8dce2" strokeWidth="34" />
        <path d="M40 190h120m370-130h120M300 75h55m130 240h90" fill="none" stroke="#dce8d3" strokeWidth="42" strokeLinecap="round" />
      </svg>
      <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-zinc-900 text-white shadow-md">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      </div>
      <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs text-zinc-700">
        Ubicación aproximada
      </span>
    </div>
    <p className="mt-4 text-sm leading-6 text-zinc-700">
      La dirección exacta se comparte después de confirmar una reserva. Este mapa es ilustrativo y no representa coordenadas reales.
    </p>
  </section>
);

export default LocationSection;
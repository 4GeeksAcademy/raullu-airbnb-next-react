import Link from "next/link";

const Navbar = () => (
  <header className="border-b border-zinc-100 bg-white">
    <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-4 py-4 sm:grid-cols-[1fr_auto_1fr] sm:px-6 lg:px-8">
      <Link
        href="/"
        aria-label="Airbnb, ir al inicio"
        className="col-start-1 row-start-1 flex items-center gap-2 text-rose-500"
      >
        <svg aria-hidden="true" viewBox="0 0 36 36" className="h-9 w-9" fill="none">
          <path d="M18 3.75c-1.7 0-3.3 1.1-4.2 3.1L6.7 22.1c-1.4 3.2.3 6.4 3.6 6.4 1.8 0 3.2-1.2 4.7-3.2l3-4.4 3 4.4c1.5 2 2.9 3.2 4.7 3.2 3.3 0 5-3.2 3.6-6.4L22.2 6.85c-.9-2-2.5-3.1-4.2-3.1Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="11.3" cy="23" r="2" fill="currentColor" />
          <circle cx="24.7" cy="23" r="2" fill="currentColor" />
        </svg>
        <span className="hidden text-xl font-semibold sm:inline">airbnb</span>
      </Link>

      <Link
        href="/catalog"
        aria-label="Buscar alojamientos"
        className="col-span-2 row-start-2 flex min-w-0 items-center justify-between rounded-full border border-zinc-200 px-4 py-2 shadow-sm transition-shadow hover:shadow-md sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:gap-3 sm:py-2 sm:pl-5 sm:pr-2"
      >
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-zinc-800">
            ¿Adónde vas?
          </span>
          <span className="mt-0.5 block truncate text-xs text-zinc-500 sm:hidden">
            Cualquier semana · Añade viajeros
          </span>
        </span>
        <span className="hidden truncate text-sm text-zinc-500 sm:inline">
          Cualquier semana · Añade viajeros
        </span>
        <span className="ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-500 text-white">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" strokeWidth="2" />
            <path d="m15.5 15.5 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
      </Link>

      <div className="col-start-2 row-start-1 flex items-center justify-end gap-3 sm:col-start-3">
        <Link
          href="/catalog"
          className="hidden rounded-full px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 lg:inline-flex"
        >
          Conviértete en anfitrión
        </Link>
        <span
          role="img"
          aria-label="Menú de usuario"
          className="flex items-center gap-3 rounded-full border border-zinc-200 p-1.5 pl-3 text-zinc-700 shadow-sm"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
            <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-500">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.6" />
              <path d="M5.5 20c.5-3.4 2.8-5.3 6.5-5.3s6 1.9 6.5 5.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
        </span>
      </div>
    </div>
  </header>
);

export default Navbar;
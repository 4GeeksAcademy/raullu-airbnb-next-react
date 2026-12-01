import Link from "next/link";
import SearchBar from "@/components/shared/SearchBar";

const Navbar = () => (
  <header className="border-b border-zinc-100 bg-white">
    <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-4 py-4 sm:px-6 lg:grid-cols-[auto_minmax(0,2fr)_auto] lg:px-8">
      <Link
        href="/"
        aria-label="Airbnb, ir al inicio"
        className="col-start-1 row-start-1 flex items-center gap-2 rounded-sm text-rose-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-600"
      >
        <svg aria-hidden="true" viewBox="0 0 36 36" className="h-9 w-9" fill="none">
          <path d="M18 3.75c-1.7 0-3.3 1.1-4.2 3.1L6.7 22.1c-1.4 3.2.3 6.4 3.6 6.4 1.8 0 3.2-1.2 4.7-3.2l3-4.4 3 4.4c1.5 2 2.9 3.2 4.7 3.2 3.3 0 5-3.2 3.6-6.4L22.2 6.85c-.9-2-2.5-3.1-4.2-3.1Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="11.3" cy="23" r="2" fill="currentColor" />
          <circle cx="24.7" cy="23" r="2" fill="currentColor" />
        </svg>
        <span className="hidden text-xl font-semibold lg:inline">airbnb</span>
      </Link>

      <div className="col-span-2 row-start-2 min-w-0 lg:col-span-1 lg:col-start-2 lg:row-start-1">
        <SearchBar />
      </div>

      <div className="col-start-2 row-start-1 flex items-center justify-end gap-3 lg:col-start-3">
        <span className="hidden text-sm font-medium text-zinc-700 lg:inline">
          Hazte anfitrión
        </span>
        <span aria-hidden="true" className="flex items-center gap-3 rounded-full border border-zinc-200 p-1.5 pl-3 text-zinc-700 shadow-sm">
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
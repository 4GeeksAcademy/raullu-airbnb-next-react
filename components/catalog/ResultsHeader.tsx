export type SortOrder = "price-asc" | "price-desc";

interface ResultsHeaderProps {
  resultCount: number;
  sortOrder: SortOrder;
  onChange: (sortOrder: SortOrder) => void;
}

const ResultsHeader = ({
  resultCount,
  sortOrder,
  onChange,
}: ResultsHeaderProps) => (
  <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p className="text-sm text-zinc-500">Explora opciones para tu viaje</p>
      <h1 className="mt-1 text-xl font-semibold text-zinc-900 sm:text-2xl">
        {resultCount} alojamientos disponibles
      </h1>
    </div>
    <label className="flex flex-wrap items-center gap-3 text-sm text-zinc-700">
      <span>Ordenar por</span>
      <select
        value={sortOrder}
        onChange={(event) =>
          onChange(
            event.currentTarget.value === "price-desc"
              ? "price-desc"
              : "price-asc",
          )
        }
        className="min-w-0 rounded-full border border-zinc-200 bg-white px-4 py-2 font-medium text-zinc-900 outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
      >
        <option value="price-asc">Precio: de menor a mayor</option>
        <option value="price-desc">Precio: de mayor a menor</option>
      </select>
    </label>
  </header>
);

export default ResultsHeader;
import type { Category } from "@/types/room";

export const ALL_CATEGORIES_ID = "all";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategoryId: string;
  onSelect: (categoryId: string) => void;
}

const categoryIconPaths: Record<string, string> = {
  all: "m12 3 1.6 6.4L20 11l-6.4 1.6L12 19l-1.6-6.4L4 11l6.4-1.6L12 3Z",
  waves: "M2 12c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 17c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2",
  mountain: "m3 20 7-14 4 8 3-5 4 11H3Z",
  castle: "m3 11 9-7 9 7M5 10v10h14V10M9 20v-6h6v6",
  "trending-up": "M3 17 9 11l4 4 8-9M15 6h6v6",
  cabin: "m3 11 9-7 9 7M5 10v10h14V10M9 20v-6h6v6",
  pool: "M3 5v13m6-13v13m6-13v13m6-13v13M2 10h20M2 16c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1",
};

const CategoryFilter = ({
  categories,
  selectedCategoryId,
  onSelect,
}: CategoryFilterProps) => {
  const options = [
    { id: ALL_CATEGORIES_ID, label: "Todas", icon: "all" },
    ...categories.map((category) => ({
      id: category.id,
      label: category.label,
      icon: category.icon ?? "all",
    })),
  ];

  return (
    <div className="-mx-4 mt-6 w-[calc(100%+2rem)] min-w-0 max-w-[100vw] overflow-x-auto overscroll-x-contain px-4 sm:mx-0 sm:w-full sm:max-w-full sm:px-0">
      <div
        role="group"
        aria-label="Categorías de alojamientos"
        className="flex w-max min-w-full items-start gap-6"
      >
        {options.map((category) => {
          const isSelected = selectedCategoryId === category.id;

          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(category.id)}
              className={`flex min-w-[4.5rem] shrink-0 flex-col items-center gap-2 border-b-2 pb-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 ${
                isSelected
                  ? "border-zinc-900 text-zinc-900"
                  : "border-transparent text-zinc-500 hover:text-zinc-800"
              }`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                <path
                  d={categoryIconPaths[category.icon] ?? categoryIconPaths.all}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {category.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilter;
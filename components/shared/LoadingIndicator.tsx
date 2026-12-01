interface LoadingIndicatorProps {
  label?: string;
}

const LoadingIndicator = ({
  label = "Cargando alojamientos...",
}: LoadingIndicatorProps) => (
  <div
    role="status"
    aria-live="polite"
    className="flex items-center justify-center gap-3 py-10 text-sm text-zinc-600"
  >
    <span
      aria-hidden="true"
      className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-200 border-t-rose-500"
    />
    <span>{label}</span>
  </div>
);

export default LoadingIndicator;
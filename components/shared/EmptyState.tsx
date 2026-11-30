interface EmptyStateProps {
  title: string;
  message: string;
}

const EmptyState = ({ title, message }: EmptyStateProps) => (
  <section
    role="status"
    className="mx-auto flex max-w-md flex-col items-center px-6 py-14 text-center"
  >
    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-500">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" strokeWidth="1.8" />
        <path d="m15.5 15.5 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
    <h2 className="text-base font-semibold text-zinc-900">{title}</h2>
    <p className="mt-2 text-sm leading-6 text-zinc-600">{message}</p>
  </section>
);

export default EmptyState;
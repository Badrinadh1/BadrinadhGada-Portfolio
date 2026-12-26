interface LiveProjectButtonProps {
  label: string;
  url: string;
  /** Read out by screen readers when the label alone is unclear. */
  description?: string;
}

/** Outline pill link that opens in a new tab. */
export default function LiveProjectButton({ label, url, description }: LiveProjectButtonProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label={description ? `${label}: ${description}` : undefined}
      className="inline-block whitespace-nowrap rounded-full border-2 border-ink px-6 py-3 text-sm font-medium uppercase tracking-widest text-ink transition-colors duration-200 hover:bg-ink/10 sm:px-6 sm:py-3.5 lg:px-10 lg:text-base"
    >
      {label}
    </a>
  );
}

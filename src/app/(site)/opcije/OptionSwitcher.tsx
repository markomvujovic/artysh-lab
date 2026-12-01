import Link from "next/link";

/* Plutajući prekidač za privremene stranice sa opcijama dizajna. */

type Option = { key: string; label: string; href: string };

export function OptionSwitcher({ label, options, current }: { label: string; options: Option[]; current: string }) {
  return (
    <nav
      aria-label={label}
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full bg-ink p-1.5 text-base shadow-xl"
    >
      {options.map((option) => (
        <Link
          key={option.key}
          href={option.href}
          aria-current={option.key === current ? "page" : undefined}
          className={`rounded-full px-4 py-2 whitespace-nowrap transition-colors ${
            option.key === current ? "bg-yellow font-bold text-ink" : "text-paper hover:bg-paper/15"
          }`}
        >
          {option.key.toUpperCase()}
          <span className="hidden sm:inline"> · {option.label}</span>
        </Link>
      ))}
    </nav>
  );
}

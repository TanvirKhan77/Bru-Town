"use client";

type MenuSearchProps = {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
};

export function MenuSearch({ value, onChange, resultCount }: MenuSearchProps) {
  return (
    <div className="relative w-full px-1">
      <label className="sr-only" htmlFor="menu-search">
        Search menu
      </label>
      <span className="material-symbols-outlined pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[22px] text-cafe-ink/70">
        search
      </span>
      <input
        id="menu-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search pasta, coffee, cheesecake..."
        className="h-11 w-full rounded-full border border-cafe-ink/18 bg-cafe-cream/97 px-12 pr-24 font-menu-item-description text-[13px] text-cafe-ink placeholder:text-cafe-ink/55 outline-none shadow-[0_14px_32px_-28px_rgba(31,23,17,0.75)] transition focus:border-cafe-gold focus:bg-white focus:shadow-[0_0_0_3px_rgba(247,165,30,0.25)]"
      />
      <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
        {value ? (
          <button
            aria-label="Clear menu search"
            type="button"
            onClick={() => onChange("")}
            className="flex h-7 w-7 items-center justify-center rounded-full text-cafe-ink/75 transition hover:bg-cafe-ink/10 hover:text-cafe-ink"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        ) : null}
        <span className="rounded-full bg-cafe-gold/30 px-3 py-1 font-label-caps text-[11px] uppercase text-primary">
          {resultCount}
        </span>
      </div>
    </div>
  );
}

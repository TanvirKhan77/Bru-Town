export default function Pagination({
  page,
  totalPages,
  total,
  pageSize,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  total: number;
  pageSize: number;
  onPageChange: (p: number) => void;
}) {
  if (totalPages <= 1) return null;

  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  function PageBtn({ p }: { p: number }) {
    return (
      <button
        onClick={() => onPageChange(p)}
        className={`min-w-[2rem] h-8 text-xs font-medium rounded-lg transition-colors ${
          p === page
            ? "bg-primary text-on-primary"
            : "text-secondary hover:bg-surface-variant"
        }`}
      >
        {p}
      </button>
    );
  }

  function range() {
    const pages: number[] = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }

  return (
    <div className="flex items-center justify-between border-t border-outline/20 pt-sm mt-sm">
      <span className="text-xs text-secondary">
        Showing {from}–{to} of {total}
      </span>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(1)}
          disabled={page <= 1}
          className="h-8 w-8 flex items-center justify-center text-xs text-secondary hover:text-primary rounded-lg disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span className="material-symbols-outlined text-lg">first_page</span>
        </button>
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="h-8 w-8 flex items-center justify-center text-xs text-secondary hover:text-primary rounded-lg disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span className="material-symbols-outlined text-lg">chevron_left</span>
        </button>
        {range()[0] > 1 && <span className="text-xs text-secondary px-1">…</span>}
        {range().map((p) => <PageBtn key={p} p={p} />)}
        {range()[range().length - 1] < totalPages && <span className="text-xs text-secondary px-1">…</span>}
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="h-8 w-8 flex items-center justify-center text-xs text-secondary hover:text-primary rounded-lg disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span className="material-symbols-outlined text-lg">chevron_right</span>
        </button>
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={page >= totalPages}
          className="h-8 w-8 flex items-center justify-center text-xs text-secondary hover:text-primary rounded-lg disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span className="material-symbols-outlined text-lg">last_page</span>
        </button>
      </div>
    </div>
  );
}

export function getPageList(
  page: number,
  totalPages: number,
): (number | "...")[] {
  const pages: (number | "...")[] = [];
  const add = (p: number | "...") => pages.push(p);

  add(1);
  if (page > 3) add("...");
  for (
    let p = Math.max(2, page - 1);
    p <= Math.min(totalPages - 1, page + 1);
    p++
  ) {
    add(p);
  }
  if (page < totalPages - 2) add("...");
  if (totalPages > 1) add(totalPages);

  return pages;
}

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  onChange: (p: number) => void;
  /** Nhãn cho đơn vị đang đếm, mặc định "hồ sơ" */
  itemLabel?: string;
}

export default function Pagination({
  page,
  totalPages,
  total,
  onChange,
  itemLabel = "hồ sơ",
}: PaginationProps) {
  const pages = getPageList(page, totalPages);

  return (
    <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
      <span>
        {total} {itemLabel}
      </span>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="rounded-md border border-gray-300 bg-white px-2.5 py-1.5 font-medium disabled:opacity-40"
        >
          &lt;
        </button>
        {pages.map((p, i) =>
          p === "..." ? (
            <span key={`ellipsis-${i}`} className="px-2 text-gray-400">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onChange(p)}
              className={`min-w-[2.25rem] rounded-md border px-2.5 py-1.5 font-medium ${
                p === page
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {p}
            </button>
          ),
        )}
        <button
          onClick={() => onChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="rounded-md border border-gray-300 bg-white px-2.5 py-1.5 font-medium disabled:opacity-40"
        >
          &gt;
        </button>
      </div>
    </div>
  );
}

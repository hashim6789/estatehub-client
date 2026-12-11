import { SHARED_UI } from "@/src/constants";

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
};

export function Pagination({ page, totalPages, onPageChange, className = "" }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className={`mt-10 flex items-center justify-center gap-4 ${className}`}>
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="rounded-lg border px-4 py-2 disabled:opacity-40"
      >
        {SHARED_UI.PREVIOUS}
      </button>
      <span className="text-sm text-gray-700">
        {SHARED_UI.PAGE} {page} {SHARED_UI.OF} {totalPages}
      </span>
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="rounded-lg border px-4 py-2 disabled:opacity-40"
      >
        {SHARED_UI.NEXT}
      </button>
    </div>
  );
}

import { AlertCircle } from "lucide-react";
import { SHARED_UI } from "@/src/constants";

type ErrorStateProps = {
  title?: string;
  message?: string | null;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
  children?: React.ReactNode;
};

export function ErrorState({
  title = SHARED_UI.SOMETHING_WENT_WRONG,
  message,
  onRetry,
  retryLabel = SHARED_UI.TRY_AGAIN,
  className = "",
  children,
}: ErrorStateProps) {
  return (
    <div role="alert" className={`rounded-xl border border-red-100 bg-red-50 p-6 text-center ${className}`}>
      <AlertCircle className="mx-auto text-red-500" size={28} />
      <h2 className="mt-3 text-lg font-semibold text-red-700">{title}</h2>
      {message ? <p className="mt-1 text-sm text-red-600">{message}</p> : null}
      {children ? <div className="mt-4">{children}</div> : null}
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          {retryLabel}
        </button>
      ) : null}
    </div>
  );
}

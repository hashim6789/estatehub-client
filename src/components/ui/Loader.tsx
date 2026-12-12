import { SHARED_UI } from "@/src/constants";

type LoaderProps = {
  text?: string;
  className?: string;
};

export function Loader({ text = SHARED_UI.LOADING, className = "" }: LoaderProps) {
  return (
    <div role="status" aria-live="polite" className={`flex flex-col items-center justify-center gap-3 p-10 text-center ${className}`}>
      <span className="h-9 w-9 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" aria-hidden="true" />
      {text ? <p className="text-sm font-medium text-gray-600">{text}</p> : null}
    </div>
  );
}

import { cn } from "@/lib/utils";

export function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block font-mono text-xs uppercase tracking-wider text-steel">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

const fieldClasses =
  "focus-ring w-full rounded-sm border border-line bg-void-soft px-4 py-3 text-sm text-ink placeholder:text-steel/70 transition-colors";

export function inputClasses(hasError?: boolean) {
  return cn(fieldClasses, hasError && "border-red-400/60");
}

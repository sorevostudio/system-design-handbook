import type { ReactNode } from "react";

export function CompareDiagrams({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-4 my-6 items-stretch">
      {children}
    </div>
  );
}

export function CompareCol({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border bg-fd-card p-4 flex flex-col gap-3">
      <p className="font-semibold text-fd-foreground text-sm">{label}</p>
      <div className="flex-1 flex items-center justify-center overflow-x-auto">
        {children}
      </div>
    </div>
  );
}

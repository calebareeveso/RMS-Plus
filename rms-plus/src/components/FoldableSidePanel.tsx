import type { ReactNode } from "react";
import { useFoldState } from "@/hooks/useFoldState";

type FoldableSidePanelProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function FoldableSidePanel({
  title,
  subtitle,
  children,
}: FoldableSidePanelProps) {
  const { collapsed, toggle, hydrated } = useFoldState();

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="flex shrink-0 items-center gap-2 border-b border-zinc-200/80 bg-white/90 px-3 py-2 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-sm font-semibold tracking-tight">{title}</h1>
          {subtitle ? (
            <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
              {hydrated ? subtitle : "…"}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={toggle}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:bg-zinc-50 active:scale-95 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand panel" : "Collapse panel"}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-transform duration-200 ${collapsed ? "-rotate-90" : "rotate-0"}`}
            aria-hidden
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </header>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none ${
          collapsed ? "grid-rows-[0fr]" : "grid-rows-[1fr]"
        }`}
      >
        <div className="overflow-hidden">
          <main className="border-b border-zinc-200/80 px-3 py-3 dark:border-zinc-800">
            {children}
          </main>
        </div>
      </div>

      {collapsed ? (
        <footer className="mt-auto px-3 py-2 text-center text-[11px] text-zinc-400 dark:text-zinc-500">
          Folded — expand for content
        </footer>
      ) : null}
    </div>
  );
}

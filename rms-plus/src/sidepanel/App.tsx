import { useExtensionMeta } from "@/hooks/useExtensionMeta";
import { FoldableSidePanel } from "@/components/FoldableSidePanel";

export default function App() {
  const meta = useExtensionMeta();

  return (
    <FoldableSidePanel
      title="RMS+"
      subtitle={
        meta.isPending
          ? "Loading…"
          : meta.data
            ? `v${meta.data.version}`
            : meta.isError
              ? "Could not read manifest"
              : ""
      }
    >
      <section className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <p>
          This template uses Chrome&apos;s{" "}
          <span className="font-medium text-slate-900 dark:text-white">
            Side Panel API
          </span>{" "}
          (<code className="rounded bg-slate-200/80 px-1 py-0.5 text-xs dark:bg-slate-700">
            side_panel.default_path
          </code>
          ) with the toolbar action opening the panel via{" "}
          <code className="rounded bg-slate-200/80 px-1 py-0.5 text-xs dark:bg-slate-700">
            setPanelBehavior
          </code>
          .
        </p>
        <p>
          The fold state persists in{" "}
          <code className="rounded bg-slate-200/80 px-1 py-0.5 text-xs dark:bg-slate-700">
            chrome.storage.local
          </code>
          . TanStack Query loads extension metadata as a sample query.
        </p>
      </section>
    </FoldableSidePanel>
  );
}

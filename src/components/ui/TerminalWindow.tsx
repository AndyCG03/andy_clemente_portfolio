import type { ReactNode } from "react";

type TerminalWindowProps = { title: string; children: ReactNode; className?: string; bodyClassName?: string };

/** macOS-style window chrome — a recurring motif of the andy.dev identity. */
export function TerminalWindow({ title, children, className = "", bodyClassName = "" }: TerminalWindowProps) {
  return (
    <div className={`overflow-hidden rounded-xl ghost-border bg-ink-800/90 shadow-2xl shadow-black/40 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-white/5 bg-ink-700/80 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f56]" />
        <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="size-2.5 rounded-full bg-[#27c93f]" />
        <span className="ml-3 truncate font-mono text-xs text-fg-subtle">{title}</span>
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

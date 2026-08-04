import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ---------- page chrome ---------- */

export function PageHeader({
  title,
  description,
  breadcrumb,
  actions,
}: {
  title: string;
  description?: string;
  breadcrumb?: string[];
  actions?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        {breadcrumb ? (
          <p className="mb-1.5 flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
            {breadcrumb.map((c, i) => (
              <span key={c} className="flex items-center gap-1.5">
                {i > 0 ? <span className="text-border-strong">/</span> : null}
                <span className={i === breadcrumb.length - 1 ? "text-foreground" : undefined}>{c}</span>
              </span>
            ))}
          </p>
        ) : null}
        <h1 className="text-[19px] font-semibold tracking-tight">{title}</h1>
        {description ? (
          <p className="mt-1 max-w-2xl text-[13px] text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function Card({
  title,
  description,
  actions,
  children,
  className,
  bodyClassName,
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={cn("erp-card", className)}>
      {title ? (
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
          <div>
            <h2 className="text-[13.5px] font-semibold tracking-tight">{title}</h2>
            {description ? (
              <p className="mt-0.5 text-[11.5px] text-muted-foreground">{description}</p>
            ) : null}
          </div>
          {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
        </header>
      ) : null}
      <div className={cn("p-4", bodyClassName)}>{children}</div>
    </section>
  );
}

/* ---------- controls ---------- */

export function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 disabled:opacity-50",
        size === "sm" ? "h-8 px-2.5 text-[12px]" : "h-9 px-3.5 text-[13px]",
        variant === "primary" && "bg-primary text-primary-foreground hover:bg-primary/92",
        variant === "secondary" &&
          "border border-primary bg-surface text-foreground hover:bg-primary-softer",
        variant === "ghost" && "border border-border bg-surface text-foreground hover:bg-muted",
        className,
      )}
    >
      {Icon ? <Icon className="size-[15px]" strokeWidth={1.75} /> : null}
      {children}
    </button>
  );
}

export function SearchInput({
  placeholder = "Search…",
  className,
  value,
  onChange,
}: {
  placeholder?: string;
  className?: string;
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <div className={cn("relative w-full sm:w-64", className)}>
      <Search
        className="pointer-events-none absolute left-2.5 top-1/2 size-[15px] -translate-y-1/2 text-muted-foreground"
        strokeWidth={1.75}
      />
      <input
        type="search"
        placeholder={placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        className="h-9 w-full rounded-sm border border-input bg-surface pl-8 pr-3 text-[13px] outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
      />
    </div>
  );
}

export function Select({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label?: string;
  value: string;
  options?: string[];
  onChange?: (v: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const opts = options ?? [value];
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex h-9 items-center gap-2 rounded-sm border border-input bg-surface px-2.5 text-[13px] hover:bg-muted",
          className,
        )}
      >
        {label ? <span className="text-muted-foreground">{label}:</span> : null}
        <span className="font-medium">{value}</span>
        <ChevronDown className="size-3.5 text-muted-foreground" strokeWidth={2} />
      </button>
      {open && opts.length > 1 && (
        <div className="absolute left-0 top-full z-50 mt-1 min-w-[140px] rounded-sm border border-border bg-surface shadow-erp-md">
          {opts.map((o) => (
            <button
              key={o}
              onClick={() => { onChange?.(o); setOpen(false); }}
              className={cn(
                "block w-full px-3 py-2 text-left text-[13px] hover:bg-muted",
                o === value && "font-semibold text-primary",
              )}
            >
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Toolbar({
  searchPlaceholder,
  filters = [],
  search,
  onSearch,
  children,
}: {
  searchPlaceholder?: string;
  filters?: { label?: string; value: string; options?: string[]; onChange?: (v: string) => void }[];
  search?: string;
  onSearch?: (v: string) => void;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3">
      <SearchInput placeholder={searchPlaceholder} value={search} onChange={onSearch} />
      {filters.map((f) => (
        <Select
          key={(f.label ?? "") + f.value}
          label={f.label}
          value={f.value}
          options={f.options}
          onChange={f.onChange}
        />
      ))}
      <div className="ml-auto flex items-center gap-2">{children}</div>
    </div>
  );
}

/* ---------- status ---------- */

type Tone = "pending" | "approved" | "rejected" | "neutral" | "info";

const toneClass: Record<Tone, string> = {
  pending: "border-primary-soft bg-primary-softer text-primary",
  approved: "border-primary bg-primary text-primary-foreground",
  rejected: "border-foreground/25 bg-surface text-foreground",
  neutral: "border-border bg-muted text-muted-foreground",
  info: "border-border-strong bg-surface text-foreground",
};

export function StatusBadge({ children, tone = "neutral" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm border px-1.5 py-[2px] text-[11px] font-semibold whitespace-nowrap",
        toneClass[tone],
      )}
    >
      {children}
    </span>
  );
}

/* ---------- stats ---------- */

export function StatCard({
  label,
  value,
  meta,
  icon: Icon,
  emphasis: _emphasis,
}: {
  label: string;
  value: string | number;
  meta?: string;
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  emphasis?: boolean;
}) {
  return (
    <div className="erp-card flex items-start gap-3 p-3.5">
      {Icon ? (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-primary">
          <Icon className="size-4 text-primary-foreground" strokeWidth={1.75} />
        </span>
      ) : null}
      <div className="min-w-0">
        <p className="erp-label leading-[1.15]">{label}</p>
        <p className="erp-num mt-1 text-[22px] font-semibold leading-none tracking-tight">{value}</p>
        {meta ? <p className="mt-1.5 text-[11.5px] text-muted-foreground">{meta}</p> : null}
      </div>
    </div>
  );
}

/* ---------- table ---------- */

export function Table({
  columns,
  rows,
  sortKey,
  sortDir,
  onSort,
  onRowClick,
  emptyMessage = "No records found.",
}: {
  columns: string[];
  rows: ReactNode[][];
  sortKey?: number;
  sortDir?: "asc" | "desc";
  onSort?: (colIndex: number) => void;
  onRowClick?: (rowIndex: number) => void;
  emptyMessage?: string;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[540px] border-collapse text-[13px]">
        <thead>
          <tr className="border-y border-border bg-muted/70">
            {columns.map((c, ci) => (
              <th
                key={c || ci}
                onClick={() => onSort && c ? onSort(ci) : undefined}
                className={cn(
                  "whitespace-nowrap px-4 py-2.5 text-left text-[11.5px] uppercase tracking-wide text-muted-foreground",
                  onSort && c ? "cursor-pointer select-none hover:text-foreground" : "",
                )}
              >
                <span className="inline-flex items-center gap-1">
                  {c}
                  {onSort && c ? (
                    sortKey === ci ? (
                      sortDir === "asc" ? (
                        <ChevronUp className="size-3" strokeWidth={2.5} />
                      ) : (
                        <ChevronDown className="size-3" strokeWidth={2.5} />
                      )
                    ) : (
                      <ChevronDown className="size-3 opacity-30" strokeWidth={2.5} />
                    )
                  ) : null}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-10 text-center text-[13px] text-muted-foreground"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr
                key={i}
                onClick={() => onRowClick?.(i)}
                className={cn(
                  "border-b border-border last:border-b-0 hover:bg-accent/60",
                  i % 2 === 1 && "bg-muted/40",
                  onRowClick && "cursor-pointer",
                )}
              >
                {row.map((cell, j) => (
                  <td key={j} className="px-4 py-2.5 align-middle">
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export function Pagination({
  total,
  pageSize = 10,
  page = 1,
  onPage,
  onPageSize,
}: {
  total: number;
  pageSize?: number;
  page?: number;
  onPage?: (p: number) => void;
  onPageSize?: (s: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  const pages: number[] = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (page > 3) pages.push(-1);
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i);
    if (page < totalPages - 2) pages.push(-1);
    pages.push(totalPages);
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-2.5">
      <p className="erp-num text-[12px] text-muted-foreground">
        {total === 0 ? "No records" : `Showing ${start}–${end} of ${total} records`}
      </p>
      <div className="flex items-center gap-1">
        <Select
          label="Rows"
          value={String(pageSize)}
          options={["5", "10", "20", "50"]}
          onChange={(v) => onPageSize?.(Number(v))}
          className="h-8"
        />
        <button
          disabled={page <= 1}
          onClick={() => onPage?.(page - 1)}
          className="rounded-sm border border-border bg-surface p-1.5 text-muted-foreground hover:bg-muted disabled:opacity-40"
        >
          <ChevronLeft className="size-3.5" strokeWidth={2} />
        </button>
        {pages.map((p, i) =>
          p === -1 ? (
            <span key={`ellipsis-${i}`} className="px-1 text-muted-foreground">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPage?.(p)}
              className={cn(
                "erp-num size-8 rounded-full border text-[12px] font-medium",
                p === page
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface hover:bg-muted",
              )}
            >
              {p}
            </button>
          ),
        )}
        <button
          disabled={page >= totalPages}
          onClick={() => onPage?.(page + 1)}
          className="rounded-sm border border-border bg-surface p-1.5 text-muted-foreground hover:bg-muted disabled:opacity-40"
        >
          <ChevronRight className="size-3.5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

/* ---------- tabs ---------- */

export function Tabs({
  tabs,
  active = 0,
  onChange,
}: {
  tabs: { label: string; count?: number }[];
  active?: number;
  onChange?: (i: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-5 border-b border-border px-4">
      {tabs.map((t, i) => (
        <button
          key={t.label}
          onClick={() => onChange?.(i)}
          className={cn(
            "-mb-px flex items-center gap-1.5 border-b-2 py-2.5 text-[13px] transition-colors",
            i === active
              ? "border-primary font-semibold text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground",
          )}
        >
          {t.label}
          {t.count !== undefined ? (
            <span
              className={cn(
                "erp-num inline-flex min-w-[18px] items-center justify-center rounded-full px-1 py-px text-[10.5px] font-semibold",
                i === active ? "bg-primary-softer text-primary" : "bg-muted text-muted-foreground",
              )}
            >
              {t.count}
            </span>
          ) : null}
        </button>
      ))}
    </div>
  );
}

/* ---------- timeline ---------- */

export function Timeline({
  steps,
}: {
  steps: { title: string; meta?: string; note?: string; state: "done" | "current" | "todo" }[];
}) {
  return (
    <ol className="relative space-y-4 pl-5">
      <span className="absolute left-[5px] top-1.5 bottom-1.5 w-px bg-border" />
      {steps.map((s) => (
        <li key={s.title} className="relative">
          <span
            className={cn(
              "absolute -left-5 top-1 size-[11px] rounded-full border-2 bg-surface",
              s.state === "done" && "border-primary bg-primary",
              s.state === "current" && "border-primary",
              s.state === "todo" && "border-border-strong",
            )}
          />
          <p
            className={cn(
              "text-[13px] leading-tight",
              s.state === "todo" ? "text-muted-foreground" : "font-medium",
            )}
          >
            {s.title}
          </p>
          {s.meta ? <p className="mt-0.5 text-[11.5px] text-muted-foreground">{s.meta}</p> : null}
          {s.note ? (
            <p className="mt-1.5 rounded-sm border border-border bg-muted/60 px-2.5 py-1.5 text-[12px]">
              {s.note}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

/* ---------- form primitives ---------- */

export function Field({
  label,
  children,
  hint,
  className,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label className="block text-[12.5px] font-medium">{label}</label>
      {children}
      {hint ? <p className="text-[11.5px] text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function Input({
  placeholder,
  value,
  onChange,
  required,
  type = "text",
}: {
  placeholder?: string;
  value?: string;
  onChange?: (v: string) => void;
  required?: boolean;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value ?? ""}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      required={required}
      className="h-9 w-full rounded-sm border border-input bg-surface px-2.5 text-[13px] outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
    />
  );
}

export function Textarea({
  placeholder,
  rows = 4,
  value,
  onChange,
}: {
  placeholder?: string;
  rows?: number;
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <textarea
      rows={rows}
      placeholder={placeholder}
      value={value ?? ""}
      onChange={(e) => onChange?.(e.target.value)}
      className="w-full rounded-sm border border-input bg-surface px-2.5 py-2 text-[13px] outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
    />
  );
}

export function SelectField({
  value,
  options,
  onChange,
}: {
  value: string;
  options?: string[];
  onChange?: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const opts = options ?? [value];
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 w-full items-center justify-between rounded-sm border border-input bg-surface px-2.5 text-[13px] hover:bg-muted"
      >
        <span>{value}</span>
        <ChevronDown className="size-3.5 text-muted-foreground" strokeWidth={2} />
      </button>
      {open && opts.length > 0 && (
        <div className="absolute left-0 top-full z-50 mt-1 w-full rounded-sm border border-border bg-surface shadow-erp-md">
          {opts.map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => { onChange?.(o); setOpen(false); }}
              className={cn(
                "block w-full px-3 py-2 text-left text-[13px] hover:bg-muted",
                o === value && "font-semibold text-primary",
              )}
            >
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function KeyValue({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-border">
      {items.map((it) => (
        <div key={it.label} className="flex items-start justify-between gap-4 py-2 first:pt-0 last:pb-0">
          <dt className="text-[12.5px] text-muted-foreground">{it.label}</dt>
          <dd className="text-right text-[12.5px] font-medium">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
      <div className="h-full rounded-full bg-primary" style={{ width: `${value}%` }} />
    </div>
  );
}

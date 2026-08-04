import { Check, Download, FileText, RotateCcw, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import {
  Button,
  Card,
  KeyValue,
  PageHeader,
  Pagination,
  StatCard,
  Table,
  Tabs,
  Textarea,
  Toolbar,
} from "./ui";
import { toast } from "./toast";

export type ApprovalStat = { label: string; value: string | number; meta: string };

export type ApprovalDetail = {
  title: string;
  subtitle: string;
  items: { label: string; value: ReactNode }[];
  purpose: { label: string; text: string };
  attachments: { name: string; size?: string }[];
  /** @deprecated timeline is no longer rendered — field kept for backward compat only */
  timeline?: unknown[];
  primaryLabel: string;
  secondaryLabel: string;
  tertiaryLabel?: string;
};

export function ApprovalWorkspace({
  title,
  description,
  breadcrumb,
  stats,
  tabs,
  columns,
  rows,
  total,
  searchPlaceholder,
  filters,
  detail,
}: {
  title: string;
  description: string;
  breadcrumb: string[];
  stats: ApprovalStat[];
  tabs: { label: string; count?: number }[];
  columns: string[];
  rows: ReactNode[][];
  total: number;
  searchPlaceholder: string;
  filters: { label: string; value: string }[];
  detail: ApprovalDetail;
}) {
  const [remarks, setRemarks] = useState("");

  function handleApprove() {
    toast("success", `${detail.title} Approved`, `${detail.subtitle} has been approved.`);
    setRemarks("");
  }

  function handleReject() {
    if (!remarks.trim()) { toast("error", "Remarks Required", "Please enter a remark before rejecting."); return; }
    toast("info", `${detail.title} Rejected`, `${detail.subtitle} has been rejected.`);
    setRemarks("");
  }

  function handleTertiary() {
    toast("info", detail.tertiaryLabel ?? "Action", `${detail.title} sent back for revision.`);
    setRemarks("");
  }

  return (
    <>
      <PageHeader
        title={title}
        description={description}
        breadcrumb={breadcrumb}
        actions={
          <>
            <Button variant="ghost" icon={Download} onClick={() => toast("success", "Export Ready", "List downloaded successfully.")}>
              Export
            </Button>
            <Button variant="secondary" icon={X} onClick={() => toast("info", "Bulk Rejected", "All pending items rejected.")}>
              Bulk reject
            </Button>
            <Button variant="primary" icon={Check} onClick={() => toast("success", "Bulk Approved", "All pending items approved.")}>
              Bulk approve
            </Button>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} meta={s.meta} />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2" bodyClassName="p-0">
          <Tabs tabs={tabs} />
          <Toolbar searchPlaceholder={searchPlaceholder} filters={filters} />
          <Table columns={columns} rows={rows} />
          <Pagination total={total} />
        </Card>

        {/* Right detail panel — no workflow section */}
        <div className="erp-card flex flex-col divide-y divide-border overflow-hidden">

          {/* Section 1 — Summary */}
          <div className="px-4 py-4">
            <p className="text-[13.5px] font-semibold">{detail.title}</p>
            <p className="mt-0.5 text-[11.5px] text-muted-foreground">{detail.subtitle}</p>
            <div className="mt-3">
              <KeyValue items={detail.items} />
            </div>
          </div>

          {/* Section 2 — Purpose */}
          <div className="px-4 py-4">
            <p className="erp-label mb-2">{detail.purpose.label}</p>
            <p className="text-[12.5px] leading-relaxed">
              {detail.purpose.text}
            </p>
          </div>

          {/* Section 3 — Supporting Documents */}
          <div className="px-4 py-4">
            <p className="erp-label mb-2">Supporting Documents</p>
            <ul className="space-y-1.5">
              {detail.attachments.map((a) => (
                <li key={a.name} className="flex items-center gap-2 text-[12.5px]">
                  <FileText className="size-3.5 shrink-0 text-primary" strokeWidth={1.75} />
                  <button className="truncate hover:underline" onClick={() => toast("info", "Document Preview", `Opening ${a.name}…`)}>
                    {a.name}
                  </button>
                  {a.size ? <span className="ml-auto text-[11px] text-muted-foreground">{a.size}</span> : null}
                </li>
              ))}
            </ul>
          </div>

          {/* Section 4 — Remarks */}
          <div className="px-4 py-4">
            <p className="erp-label mb-2">Remarks</p>
            <Textarea placeholder="Add a remark for the requester…" rows={3} value={remarks} onChange={setRemarks} />
          </div>

          {/* Section 5 — Actions */}
          <div className="px-4 py-4">
            <div className="flex gap-2">
              <Button variant="primary" icon={Check} className="flex-1" onClick={handleApprove}>
                {detail.primaryLabel}
              </Button>
              <Button variant="secondary" icon={X} className="flex-1" onClick={handleReject}>
                {detail.secondaryLabel}
              </Button>
            </div>
            {detail.tertiaryLabel ? (
              <Button variant="ghost" icon={RotateCcw} className="mt-2 w-full" onClick={handleTertiary}>
                {detail.tertiaryLabel}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}

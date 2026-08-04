import { createFileRoute } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { useState, useMemo } from "react";
import {
  Button,
  Card,
  PageHeader,
  StatusBadge,
  Table,
  Textarea,
  Toolbar,
} from "@/components/erp/ui";
import { toast } from "@/components/erp/toast";

export const Route = createFileRoute("/purchase-proposal")({
  head: () => ({
    meta: [{ title: "Proposals Approval · AI & DS Department ERP" }],
  }),
  component: ProposalsApproval,
});

type PStatus = "Pending" | "Approved" | "Rejected";
type SStatus = "Pending" | "Approved" | "Rejected";

interface PurchaseItem {
  id: string;
  productName: string;
  quantity: string;
  purpose: string;
  status: PStatus;
}

interface ServiceItem {
  id: string;
  serviceName: string;
  purpose: string;
  status: SStatus;
}

const PURCHASE_SEED: PurchaseItem[] = [
  { id: "POP-2291", productName: "GPU Workstation",          quantity: "1",  purpose: "AI project lab — deep learning research",              status: "Pending"  },
  { id: "POP-2290", productName: "Jetson Orin Developer Kit", quantity: "4",  purpose: "Embedded AI lab for final-year project work",           status: "Pending"  },
  { id: "POP-2289", productName: "Lab Furniture Set",         quantity: "1",  purpose: "Replacement of worn-out chairs and tables in AI Lab 2", status: "Pending"  },
  { id: "POP-2288", productName: "JetBrains All Products Pack",quantity: "40", purpose: "Annual IDE licence renewal for faculty and students",   status: "Approved" },
  { id: "POP-2287", productName: "Printer Cartridges & Stationery", quantity: "Bulk", purpose: "Monthly office replenishment",                  status: "Approved" },
  { id: "POP-2286", productName: "Conference Travel Kit",     quantity: "1",  purpose: "IEEE ICCCI 2026 faculty travel reimbursement",          status: "Rejected" },
];

const SERVICE_SEED: ServiceItem[] = [
  { id: "SOP-1142", serviceName: "AC Servicing",                purpose: "Preventive servicing of six split AC units in AI Lab 1 & 2",       status: "Pending"  },
  { id: "SOP-1141", serviceName: "Projector Lamp Replacement",  purpose: "Replacement of projector lamps in six classrooms",                  status: "Pending"  },
  { id: "SOP-1140", serviceName: "Network Switch Reconfiguration", purpose: "Resolve VLAN issues affecting lab connectivity",                  status: "Pending"  },
  { id: "SOP-1139", serviceName: "Annual UPS Maintenance",      purpose: "AMC renewal for all UPS units in the department",                   status: "Approved" },
  { id: "SOP-1138", serviceName: "Furniture Repair",            purpose: "Repair of broken chairs and tables in the seminar hall",            status: "Approved" },
  { id: "SOP-1137", serviceName: "External Website Audit",      purpose: "Security audit of department website — out of scope for dept budget", status: "Rejected" },
];

function tone(s: string) {
  if (s === "Approved") return "approved" as const;
  if (s === "Rejected") return "rejected" as const;
  return "pending" as const;
}

function ProposalsApproval() {
  const [purchases, setPurchases] = useState<PurchaseItem[]>(PURCHASE_SEED);
  const [services, setServices]   = useState<ServiceItem[]>(SERVICE_SEED);
  const [activeTab, setActiveTab] = useState(0);
  const [historyType, setHistoryType] = useState("All");

  /* modal state */
  const [purchaseModal, setPurchaseModal] = useState<string | null>(null);
  const [serviceModal, setServiceModal]   = useState<string | null>(null);
  const [remarks, setRemarks] = useState("");

  const pModal = purchases.find((p) => p.id === purchaseModal) ?? null;
  const sModal = services.find((s) => s.id === serviceModal) ?? null;

  const pendingPurchases = useMemo(() => purchases.filter((p) => p.status === "Pending"), [purchases]);
  const pendingServices  = useMemo(() => services.filter((s) => s.status === "Pending"),  [services]);

  const historyRows = useMemo(() => {
    const pRows = purchases
      .filter((p) => p.status !== "Pending")
      .map((p) => ({ id: p.id, name: p.productName, detail: `Qty: ${p.quantity}`, type: "Purchase" as const, status: p.status }));
    const sRows = services
      .filter((s) => s.status !== "Pending")
      .map((s) => ({ id: s.id, name: s.serviceName, detail: s.purpose, type: "Service" as const, status: s.status }));
    let combined = [...pRows, ...sRows];
    if (historyType !== "All") combined = combined.filter((r) => r.type === historyType);
    return combined;
  }, [purchases, services, historyType]);

  function approvePurchase() {
    if (!pModal) return;
    setPurchases((prev) => prev.map((p) => p.id === pModal.id ? { ...p, status: "Approved" } : p));
    toast("success", "Approved", `${pModal.id} has been approved.`);
    setRemarks(""); setPurchaseModal(null);
  }

  function rejectPurchase() {
    if (!pModal) return;
    if (!remarks.trim()) { toast("error", "Remarks Required", "Please enter a remark before rejecting."); return; }
    setPurchases((prev) => prev.map((p) => p.id === pModal.id ? { ...p, status: "Rejected" } : p));
    toast("info", "Rejected", `${pModal.id} has been rejected.`);
    setRemarks(""); setPurchaseModal(null);
  }

  function approveService() {
    if (!sModal) return;
    setServices((prev) => prev.map((s) => s.id === sModal.id ? { ...s, status: "Approved" } : s));
    toast("success", "Approved", `${sModal.id} has been approved.`);
    setRemarks(""); setServiceModal(null);
  }

  function rejectService() {
    if (!sModal) return;
    if (!remarks.trim()) { toast("error", "Remarks Required", "Please enter a remark before rejecting."); return; }
    setServices((prev) => prev.map((s) => s.id === sModal.id ? { ...s, status: "Rejected" } : s));
    toast("info", "Rejected", `${sModal.id} has been rejected.`);
    setRemarks(""); setServiceModal(null);
  }

  return (
    <>
      <PageHeader title="Proposals Approval" />

      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-2">
          {([{ label: "Purchase Proposals", count: pendingPurchases.length }, { label: "Service Proposals", count: pendingServices.length }] as const).map((t, i) => (
            <button
              key={t.label}
              onClick={() => setActiveTab(i)}
              className={[
                "rounded-lg px-4 py-2 text-[13px] font-medium transition-all duration-150",
                activeTab === i
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-border bg-surface text-foreground hover:bg-muted",
              ].join(" ")}
            >
              {t.label} <span className="ml-1 text-[11px] opacity-75">{t.count}</span>
            </button>
          ))}
        </div>
        <button
          onClick={() => setActiveTab(2)}
          className="rounded-lg border border-border bg-surface px-4 py-2 text-[13px] font-medium text-muted-foreground transition-all duration-150 hover:bg-muted"
        >
          History
        </button>
      </div>

      <Card bodyClassName="p-0">

        {/* ── Purchase Proposals ── */}
        {activeTab === 0 && (
          <>
            <Toolbar searchPlaceholder="Search product name or ID…" />
            <Table
              columns={["Product Name", "Quantity", "Purpose", ""]}
              emptyMessage="No pending purchase proposals."
              rows={pendingPurchases.map((r) => [
                <span className="font-medium">{r.productName}</span>,
                <span className="erp-num">{r.quantity}</span>,
                <span className="text-muted-foreground text-[12.5px]">{r.purpose}</span>,
                <div className="flex justify-end">
                  <Button variant="secondary" size="sm" onClick={() => { setPurchaseModal(r.id); setRemarks(""); }}>
                    Review
                  </Button>
                </div>,
              ])}
            />
          </>
        )}

        {/* ── Service Proposals ── */}
        {activeTab === 1 && (
          <>
            <Toolbar searchPlaceholder="Search service name or ID…" />
            <Table
              columns={["Service Name", "Purpose", ""]}
              emptyMessage="No pending service proposals."
              rows={pendingServices.map((r) => [
                <span className="font-medium">{r.serviceName}</span>,
                <span className="text-muted-foreground text-[12.5px]">{r.purpose}</span>,
                <div className="flex justify-end">
                  <Button variant="secondary" size="sm" onClick={() => { setServiceModal(r.id); setRemarks(""); }}>
                    Review
                  </Button>
                </div>,
              ])}
            />
          </>
        )}

        {/* ── History ── */}
        {activeTab === 2 && (
          <>
            <Toolbar
              searchPlaceholder="Search name or ID…"
              filters={[
                { label: "Type", value: historyType, options: ["All", "Purchase", "Service"], onChange: setHistoryType },
              ]}
            />
            <Table
              columns={["Name", "ID", "Type", "Status"]}
              emptyMessage="No actioned proposals yet."
              rows={historyRows.map((r) => [
                <span className="font-medium">{r.name}</span>,
                <span className="erp-num text-muted-foreground">{r.id}</span>,
                <span className="text-[12px] text-muted-foreground">{r.type}</span>,
                <div className="flex justify-end">
                  <StatusBadge tone={tone(r.status)}>{r.status}</StatusBadge>
                </div>,
              ])}
            />
          </>
        )}
      </Card>

      {/* ── Purchase Review Modal ── */}
      {pModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4">
          <div className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-white shadow-xl">
            <div className="flex items-start justify-between border-b border-border px-5 py-4">
              <div>
                <p className="text-[14px] font-semibold">{pModal.productName}</p>
                <p className="mt-0.5 text-[11.5px] text-muted-foreground">{pModal.id}</p>
              </div>
              <button onClick={() => setPurchaseModal(null)} className="ml-4 flex size-7 shrink-0 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100">
                <X className="size-4" strokeWidth={2} />
              </button>
            </div>
            <div className="px-5 py-4 space-y-3">
              <dl className="divide-y divide-border">
                {[["Quantity", pModal.quantity], ["Purpose", pModal.purpose]].map(([l, v]) => (
                  <div key={l} className="flex items-center justify-between gap-4 py-2 first:pt-0 last:pb-0">
                    <dt className="text-[12px] text-muted-foreground">{l}</dt>
                    <dd className="text-right text-[12px] font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <p className="erp-label mb-1.5">Remarks</p>
                <Textarea placeholder="Enter remarks…" rows={3} value={remarks} onChange={setRemarks} />
              </div>
            </div>
            <div className="flex gap-2 border-t border-border px-5 py-4">
              <Button variant="primary"   icon={Check} className="flex-1" onClick={approvePurchase}>Approve</Button>
              <Button variant="secondary" icon={X}     className="flex-1" onClick={rejectPurchase}>Reject</Button>
            </div>
          </div>
        </div>
      )}

      {/* ── Service Review Modal ── */}
      {sModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4">
          <div className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-white shadow-xl">
            <div className="flex items-start justify-between border-b border-border px-5 py-4">
              <div>
                <p className="text-[14px] font-semibold">{sModal.serviceName}</p>
                <p className="mt-0.5 text-[11.5px] text-muted-foreground">{sModal.id}</p>
              </div>
              <button onClick={() => setServiceModal(null)} className="ml-4 flex size-7 shrink-0 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100">
                <X className="size-4" strokeWidth={2} />
              </button>
            </div>
            <div className="px-5 py-4 space-y-3">
              <dl className="divide-y divide-border">
                {[["Purpose", sModal.purpose]].map(([l, v]) => (
                  <div key={l} className="flex items-center justify-between gap-4 py-2 first:pt-0 last:pb-0">
                    <dt className="text-[12px] text-muted-foreground">{l}</dt>
                    <dd className="text-right text-[12px] font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <p className="erp-label mb-1.5">Remarks</p>
                <Textarea placeholder="Enter remarks…" rows={3} value={remarks} onChange={setRemarks} />
              </div>
            </div>
            <div className="flex gap-2 border-t border-border px-5 py-4">
              <Button variant="primary"   icon={Check} className="flex-1" onClick={approveService}>Approve</Button>
              <Button variant="secondary" icon={X}     className="flex-1" onClick={rejectService}>Reject</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

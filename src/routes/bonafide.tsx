import { createFileRoute } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { useState, useMemo } from "react";
import {
  Button,
  Card,
  PageHeader,
  StatusBadge,
  Table,
  Toolbar,
} from "@/components/erp/ui";
import { toast } from "@/components/erp/toast";

export const Route = createFileRoute("/bonafide")({
  head: () => ({
    meta: [{ title: "Bonafide Approval · AI & DS Department ERP" }],
  }),
  component: Bonafide,
});

type Status = "Pending" | "Approved" | "Rejected";

interface BonafideReq {
  id: string; student: string; rollNo: string; classSection: string;
  purpose: string; requested: string; status: Status;
  mentor: string; attendance: string; feeStatus: string;
  copies: string; requiredBy: string; purposeText: string;
  docs: string[];
}

const SEED: BonafideReq[] = [
  { id: "BF-2210", student: "Sneha Ramanathan",  rollNo: "23AD044", classSection: "III Yr / B", purpose: "Passport application",    requested: "02 Aug 2026", status: "Pending",  mentor: "Ms. B. Lavanya", attendance: "94.2%", feeStatus: "No dues", copies: "2", requiredBy: "06 Aug 2026", purposeText: "Bonafide certificate required for a fresh passport application at the Regional Passport Office, Coimbatore.", docs: ["passport-application-form.pdf", "aadhaar-copy.pdf"] },
  { id: "BF-2209", student: "Aravind Kumar S",   rollNo: "23AD012", classSection: "III Yr / A", purpose: "Education loan",          requested: "02 Aug 2026", status: "Pending",  mentor: "Dr. V. Ramesh",  attendance: "91.5%", feeStatus: "No dues", copies: "1", requiredBy: "08 Aug 2026", purposeText: "Required for education loan processing at State Bank of India, Erode branch.", docs: ["loan-application.pdf"] },
  { id: "BF-2208", student: "Mohammed Irfan",    rollNo: "22AD107", classSection: "IV Yr / A",  purpose: "Internship joining",      requested: "01 Aug 2026", status: "Pending",  mentor: "Dr. P. Gowtham", attendance: "88.6%", feeStatus: "No dues", copies: "1", requiredBy: "05 Aug 2026", purposeText: "Joining letter requires bonafide certificate for internship at Zoho Corporation, Chennai.", docs: ["offer-letter.pdf"] },
  { id: "BF-2207", student: "Divya Bharathi M",  rollNo: "24AD066", classSection: "II Yr / A",  purpose: "Bus pass renewal",        requested: "31 Jul 2026", status: "Approved", mentor: "Ms. S. Divya",   attendance: "96.0%", feeStatus: "No dues", copies: "1", requiredBy: "03 Aug 2026", purposeText: "Annual bus pass renewal for government transport.", docs: ["bus-pass-form.pdf"] },
  { id: "BF-2206", student: "Karthik Raja P",    rollNo: "25AD019", classSection: "I Yr / A",   purpose: "Scholarship application", requested: "30 Jul 2026", status: "Approved", mentor: "Mr. T. Karthik", attendance: "97.2%", feeStatus: "No dues", copies: "2", requiredBy: "04 Aug 2026", purposeText: "State government merit scholarship application requires bonafide certificate.", docs: ["scholarship-form.pdf"] },
  { id: "BF-2205", student: "Nithya Shree V",    rollNo: "24AD081", classSection: "II Yr / B",  purpose: "Visa documentation",      requested: "29 Jul 2026", status: "Rejected", mentor: "Ms. B. Lavanya", attendance: "72.1%", feeStatus: "Dues pending", copies: "1", requiredBy: "02 Aug 2026", purposeText: "Visa application for student exchange program. Rejected due to fee dues.", docs: ["visa-form.pdf"] },
];

function statusTone(s: Status) {
  if (s === "Approved") return "approved" as const;
  if (s === "Pending")  return "pending"  as const;
  return "rejected" as const;
}

function Bonafide() {
  const [requests, setRequests] = useState<BonafideReq[]>(SEED);
  const [activeTab, setActiveTab]       = useState(0);
  const [search, setSearch]             = useState("");
  const [modalId, setModalId]           = useState<string | null>(null);
  const [historyFilter, setHistoryFilter] = useState("All");

  const modal = requests.find((r) => r.id === modalId) ?? null;
  const pending = useMemo(() => requests.filter((r) => r.status === "Pending"), [requests]);
  const history = useMemo(() => requests.filter((r) => r.status !== "Pending"), [requests]);

  const filteredPending = useMemo(() => {
    if (!search.trim()) return pending;
    const q = search.toLowerCase();
    return pending.filter((r) => r.student.toLowerCase().includes(q) || r.rollNo.toLowerCase().includes(q));
  }, [pending, search]);

  const filteredHistory = useMemo(() => {
    let list = history;
    if (historyFilter !== "All") list = list.filter((r) => r.status === historyFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((r) => r.student.toLowerCase().includes(q) || r.rollNo.toLowerCase().includes(q));
    }
    return list;
  }, [history, historyFilter, search]);

  function updateStatus(id: string, status: Status) {
    setRequests((prev) => prev.map((r) => r.id === id ? { ...r, status } : r));
  }

  function handleApprove() {
    if (!modal) return;
    updateStatus(modal.id, "Approved");
    toast("success", "Approved", `Bonafide for ${modal.student} approved.`);
    setModalId(null);
  }

  function handleReject() {
    if (!modal) return;
    updateStatus(modal.id, "Rejected");
    toast("info", "Rejected", `Bonafide for ${modal.student} rejected.`);
    setModalId(null);
  }

  return (
    <>
      <PageHeader title="Bonafide Approval" />

      <div className="mb-4 flex items-center gap-2">
        {([{ label: "Pending", count: pending.length }, { label: "History", count: history.length }] as const).map((t, i) => (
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

      <Card bodyClassName="p-0">

        {activeTab === 0 && (
          <>
            <Toolbar searchPlaceholder="Search student name or roll number…" search={search} onSearch={setSearch} />
            <Table
              columns={["Roll No", "Student", "Class", "Purpose", "Requested", ""]}
              emptyMessage="No pending bonafide requests."
              rows={filteredPending.map((r) => [
                <span className="erp-num text-muted-foreground">{r.rollNo}</span>,
                <span className="font-medium">{r.student}</span>,
                r.classSection, r.purpose,
                <span className="erp-num">{r.requested}</span>,
                <div className="flex justify-end">
                  <Button variant="secondary" size="sm" onClick={() => setModalId(r.id)}>Review</Button>
                </div>,
              ])}
            />
          </>
        )}

        {activeTab === 1 && (
          <>
            <Toolbar
              searchPlaceholder="Search student name or roll number…"
              search={search} onSearch={setSearch}
              filters={[{ label: "Status", value: historyFilter, options: ["All", "Approved", "Rejected"], onChange: setHistoryFilter }]}
            />
            <Table
              columns={["Roll No", "Student", "Class", "Purpose", "Requested", "Status"]}
              emptyMessage="No actioned bonafide requests yet."
              rows={filteredHistory.map((r) => [
                <span className="erp-num text-muted-foreground">{r.rollNo}</span>,
                <span className="font-medium">{r.student}</span>,
                r.classSection, r.purpose,
                <span className="erp-num">{r.requested}</span>,
                <StatusBadge tone={statusTone(r.status)}>{r.status}</StatusBadge>,
              ])}
            />
          </>
        )}
      </Card>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-white shadow-xl">
            <div className="flex items-start justify-between border-b border-border px-5 py-4">
              <div>
                <p className="text-[14px] font-semibold">{modal.student}</p>
                <p className="mt-0.5 text-[11.5px] text-muted-foreground">{modal.rollNo} · {modal.classSection}</p>
              </div>
              <button onClick={() => setModalId(null)} className="ml-4 flex size-7 shrink-0 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100">
                <X className="size-4" strokeWidth={2} />
              </button>
            </div>
            <div className="px-5 py-4 space-y-3">
              <dl className="divide-y divide-border">
                {([["Mentor", modal.mentor], ["Required By", modal.requiredBy]] as const).map(([l, v]) => (
                  <div key={l} className="flex items-center justify-between gap-4 py-2 first:pt-0 last:pb-0">
                    <dt className="text-[12px] text-muted-foreground">{l}</dt>
                    <dd className="text-right text-[12px] font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <p className="erp-label mb-1">Purpose</p>
                <p className="text-[12.5px] leading-relaxed">{modal.purposeText}</p>
              </div>
            </div>
            <div className="flex gap-2 border-t border-border px-5 py-4">
              <Button variant="primary"   icon={Check} className="flex-1" onClick={handleApprove}>Approve</Button>
              <Button variant="secondary" icon={X}     className="flex-1" onClick={handleReject}>Reject</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

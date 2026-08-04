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

export const Route = createFileRoute("/no-due")({
  head: () => ({ meta: [{ title: "No Due Request · AI & DS Department ERP" }] }),
  component: NoDuePage,
});

type Status = "Pending" | "Approved" | "Rejected";

interface NoDueReq {
  id: string;
  student: string;
  rollNo: string;
  classSection: string;
  purpose: string;
  requested: string;
  status: Status;
}

const SEED: NoDueReq[] = [
  { id: "ND-001", student: "Aarav Menon",      rollNo: "21AD101", classSection: "IV Yr / A",  purpose: "Bonafide Certificate", requested: "01 Jul 2026", status: "Pending"  },
  { id: "ND-002", student: "Divya Bharathi",   rollNo: "22AD066", classSection: "III Yr / A", purpose: "Scholarship",          requested: "28 Jun 2026", status: "Pending"  },
  { id: "ND-003", student: "Karthik Raja",     rollNo: "23AD019", classSection: "II Yr / B",  purpose: "Bank Loan",            requested: "25 Jun 2026", status: "Pending"  },
  { id: "ND-004", student: "Vishal Anand",     rollNo: "23AD055", classSection: "II Yr / A",  purpose: "Bank Loan",            requested: "10 Jun 2026", status: "Pending"  },
  { id: "ND-005", student: "Priyadarshini K",  rollNo: "23AD022", classSection: "II Yr / A",  purpose: "Visa / Travel",        requested: "05 Jun 2026", status: "Pending"  },
  { id: "ND-006", student: "Nithya Shree",     rollNo: "22AD081", classSection: "III Yr / B", purpose: "Passport",             requested: "20 Jun 2026", status: "Approved" },
  { id: "ND-007", student: "Sneha Ramanathan", rollNo: "22AD044", classSection: "III Yr / A", purpose: "Scholarship",          requested: "15 Jun 2026", status: "Approved" },
  { id: "ND-008", student: "Mohammed Irfan",   rollNo: "21AD107", classSection: "IV Yr / A",  purpose: "Bonafide Certificate", requested: "18 Jun 2026", status: "Rejected" },
];

function statusTone(s: Status) {
  if (s === "Approved") return "approved" as const;
  if (s === "Pending")  return "pending"  as const;
  return "rejected" as const;
}

function NoDuePage() {
  const [requests, setRequests]         = useState<NoDueReq[]>(SEED);
  const [activeTab, setActiveTab]       = useState(0);
  const [search, setSearch]             = useState("");
  const [historyFilter, setHistoryFilter] = useState("All");

  const pending = useMemo(() => requests.filter(r => r.status === "Pending"),     [requests]);
  const history = useMemo(() => requests.filter(r => r.status !== "Pending"),     [requests]);

  const filteredPending = useMemo(() => {
    if (!search.trim()) return pending;
    const q = search.toLowerCase();
    return pending.filter(r => r.student.toLowerCase().includes(q) || r.rollNo.toLowerCase().includes(q));
  }, [pending, search]);

  const filteredHistory = useMemo(() => {
    let list = history;
    if (historyFilter !== "All") list = list.filter(r => r.status === historyFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(r => r.student.toLowerCase().includes(q) || r.rollNo.toLowerCase().includes(q));
    }
    return list;
  }, [history, historyFilter, search]);

  function approve(id: string, name: string) {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: "Approved" } : r));
    toast("success", "Approved", `No due request for ${name} approved.`);
  }

  function reject(id: string, name: string) {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: "Rejected" } : r));
    toast("info", "Rejected", `No due request for ${name} rejected.`);
  }

  return (
    <>
      <PageHeader title="No Due Request" />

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
            <Toolbar
              searchPlaceholder="Search student name or roll number…"
              search={search}
              onSearch={setSearch}
            />
            <Table
              columns={["Roll No", "Student", "Class", "Requested", ""]}
              emptyMessage="No pending no-due requests."
              rows={filteredPending.map(r => [
                <span className="erp-num text-muted-foreground">{r.rollNo}</span>,
                <span className="font-medium">{r.student}</span>,
                r.classSection,
                <span className="erp-num">{r.requested}</span>,
                <div className="flex justify-end gap-1.5">
                  <Button variant="secondary" size="sm" onClick={() => reject(r.id, r.student)}>
                    <X className="size-3.5" strokeWidth={2} /> Reject
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => approve(r.id, r.student)}>
                    <Check className="size-3.5" strokeWidth={2} /> Approve
                  </Button>
                </div>,
              ])}
            />
          </>
        )}

        {activeTab === 1 && (
          <>
            <Toolbar
              searchPlaceholder="Search student name or roll number…"
              search={search}
              onSearch={setSearch}
              filters={[{ label: "Status", value: historyFilter, options: ["All", "Approved", "Rejected"], onChange: setHistoryFilter }]}
            />
            <Table
              columns={["Roll No", "Student", "Class", "Requested", "Status"]}
              emptyMessage="No actioned no-due requests yet."
              rows={filteredHistory.map(r => [
                <span className="erp-num text-muted-foreground">{r.rollNo}</span>,
                <span className="font-medium">{r.student}</span>,
                r.classSection,
                <span className="erp-num">{r.requested}</span>,
                <StatusBadge tone={statusTone(r.status)}>{r.status}</StatusBadge>,
              ])}
            />
          </>
        )}
      </Card>
    </>
  );
}

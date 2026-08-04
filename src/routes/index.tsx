import { createFileRoute } from "@tanstack/react-router";
import { Card, PageHeader } from "@/components/erp/ui";

export const Route = createFileRoute("/")(({
  head: () => ({
    meta: [
      { title: "HoD Dashboard · AI & DS Department ERP" },
      { name: "description", content: "Head of Department dashboard: key stats and recent approvals." },
    ],
  }),
  component: Dashboard,
}));

const STATS = [
  { label: "Faculty Present",     value: 36 },
  { label: "Faculty Absent",      value: 4  },
  { label: "Faculty On Duty",     value: 2  },
  { label: "Students Present",    value: 468 },
  { label: "Students Absent",     value: 31  },
  { label: "Students On Duty",    value: 13  },
];

interface Approval {
  action: string;
  timestamp: string;
}

const APPROVALS: Approval[] = [
  { action: "Approved Aravind Kumar S's Leave Request",          timestamp: "2 hours ago" },
  { action: "Approved Mohammed Irfan's On Duty Request",         timestamp: "5 hours ago" },
  { action: "Approved Sneha Ramanathan's No Due Certificate",    timestamp: "Yesterday" },
  { action: "Approved Dr. M. Kalpana's Appraisal Submission",   timestamp: "02 Aug 2026" },
  { action: "Approved GPU Workstation Purchase Proposal",        timestamp: "01 Aug 2026" },
];

function Dashboard() {
  return (
    <>
      <PageHeader
        title="Department Dashboard"
      />

      {/* Key Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {STATS.map(({ label, value }) => (
          <div key={label} className="flex flex-col items-start rounded-xl border border-border bg-white px-5 py-4 shadow-sm">
            <p className="text-[28px] font-bold leading-none tracking-tight text-foreground">{value}</p>
            <p className="mt-2 text-[12px] text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent Approvals */}
      <Card title="Recent Approvals" className="mt-6" bodyClassName="p-0">
        <ul className="divide-y divide-border">
          {APPROVALS.map((a, i) => (
            <li key={i} className="flex items-center justify-between gap-4 px-5 py-3.5">
              <p className="text-[13px] font-medium text-foreground">{a.action}</p>
              <span className="shrink-0 text-[12px] text-muted-foreground">{a.timestamp}</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

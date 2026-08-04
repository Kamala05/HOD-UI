import { createFileRoute } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { useState } from "react";
import {
  Button,
  Card,
  PageHeader,
  StatusBadge,
  Table,
  Toolbar,
} from "@/components/erp/ui";
import { toast } from "@/components/erp/toast";

export const Route = createFileRoute("/on-duty")({
  head: () => ({
    meta: [
      { title: "On Duty Approval · AI & DS Department ERP" },
      { name: "description", content: "Approve faculty and student on-duty requests." },
    ],
  }),
  component: OnDuty,
});

function tone(status: string) {
  if (status === "Approved") return "approved" as const;
  if (status.startsWith("Pending")) return "pending" as const;
  return "rejected" as const;
}

type OdRow = string[];

function OnDuty() {
  const [facultyData, setFacultyData] = useState<OdRow[]>([
    ["FOD-201", "Dr. M. Kalpana",  "AD1088", "AICTE FDP, Chennai",          "08 – 10 Aug 2026", "Pending"],
    ["FOD-200", "Mr. T. Karthik",  "AD1189", "Paper presentation, Trichy",  "06 Aug 2026",      "Pending"],
    ["FOD-199", "Ms. S. Divya",    "AD1174", "Board of Studies meeting",    "05 Aug 2026",      "Pending"],
    ["FOD-198", "Dr. K. Anitha",   "AD1126", "Anna University inspection",  "01 Aug 2026",      "Approved"],
    ["FOD-197", "Dr. V. Ramesh",   "AD1101", "Industry visit coordination", "28 Jul 2026",      "Rejected"],
  ]);

  const [studentData, setStudentData] = useState<OdRow[]>([
    ["SOD-1187", "Mohammed Irfan",   "22AD107", "IV Yr / A",  "Smart India Hackathon, Chennai", "08 – 10 Aug 2026", "Pending"],
    ["SOD-1186", "Sneha Ramanathan", "23AD044", "III Yr / B", "IEEE paper presentation, Trichy","06 Aug 2026",      "Pending"],
    ["SOD-1185", "Vishal Anand R",   "23AD055", "III Yr / A", "Inter-college sports meet",      "07 – 08 Aug 2026", "Pending"],
    ["SOD-1184", "Priyadarshini K",  "24AD022", "II Yr / A",  "NSS blood donation camp",        "02 Aug 2026",      "Approved"],
    ["SOD-1183", "Ajay Kannan T",    "22AD094", "IV Yr / B",  "Internship interview, Bengaluru","30 Jul 2026",      "Approved"],
    ["SOD-1182", "Harini S",         "25AD031", "I Yr / B",   "Cultural fest — external",       "28 Jul 2026",      "Rejected"],
  ]);

  const [activeTab, setActiveTab] = useState(0);

  function handleFacultyApprove(id: string, name: string) {
    setFacultyData((prev) => prev.map((r) => r[0] === id ? [...r.slice(0, 5), "Approved"] : r));
    toast("success", "Approved", `${id} for ${name} has been approved.`);
  }

  function handleFacultyReject(id: string, name: string) {
    setFacultyData((prev) => prev.map((r) => r[0] === id ? [...r.slice(0, 5), "Rejected"] : r));
    toast("info", "Rejected", `${id} for ${name} has been rejected.`);
  }

  function handleStudentApprove(id: string, name: string) {
    setStudentData((prev) => prev.map((r) => r[0] === id ? [...r.slice(0, 6), "Approved"] : r));
    toast("success", "Approved", `${id} for ${name} has been approved.`);
  }

  function handleStudentReject(id: string, name: string) {
    setStudentData((prev) => prev.map((r) => r[0] === id ? [...r.slice(0, 6), "Rejected"] : r));
    toast("info", "Rejected", `${id} for ${name} has been rejected.`);
  }

  /* history: all actioned rows from both faculty and student */
  const historyRows = [
    ...facultyData
      .filter((r) => r[5] === "Approved" || r[5] === "Rejected")
      .map((r) => [r[0], r[1], r[2], "Faculty", r[3], r[4], r[5]]),
    ...studentData
      .filter((r) => r[6] === "Approved" || r[6] === "Rejected")
      .map((r) => [r[0], r[1], r[2], "Student", r[4], r[5], r[6]]),
  ];

  return (
    <>
      <PageHeader title="On Duty Approval" />

      {/* ── Tab button row ── */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-2">
          {(["Faculty OD", "Student OD"] as const).map((label, i) => (
            <button
              key={label}
              onClick={() => setActiveTab(i)}
              className={[
                "rounded-lg px-4 py-2 text-[13px] font-medium transition-all duration-150",
                activeTab === i
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-border bg-surface text-foreground hover:bg-muted",
              ].join(" ")}
            >
              {label}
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

        {activeTab === 0 && (
          <>
            <Toolbar searchPlaceholder="Search faculty name or ID…" />
            <Table
              columns={["Emp ID", "Faculty", "Reason", "Dates", ""]}
              rows={facultyData.map((r) => [
                <span className="erp-num text-muted-foreground">{r[2]}</span>,
                <span className="font-medium">{r[1]}</span>,
                r[3],
                <span className="erp-num">{r[4]}</span>,
                <div className="flex justify-end gap-1.5">
                  <Button variant="secondary" size="sm" onClick={() => handleFacultyReject(r[0], r[1])} disabled={r[5] !== "Pending"}>
                    <X className="size-3.5" strokeWidth={2} /> Reject
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => handleFacultyApprove(r[0], r[1])} disabled={r[5] !== "Pending"}>
                    <Check className="size-3.5" strokeWidth={2} /> Approve
                  </Button>
                </div>,
              ])}
            />
          </>
        )}

        {activeTab === 1 && (
          <>
            <Toolbar searchPlaceholder="Search student, roll number or event…" />
            <Table
              columns={["Roll No", "Student", "Class", "Reason", "Dates", ""]}
              rows={studentData.map((r) => [
                <span className="erp-num text-muted-foreground">{r[2]}</span>,
                <span className="font-medium">{r[1]}</span>,
                r[3],
                r[4],
                <span className="erp-num">{r[5]}</span>,
                <div className="flex justify-end gap-1.5">
                  <Button variant="secondary" size="sm" onClick={() => handleStudentReject(r[0], r[1])} disabled={r[6] !== "Pending"}>
                    <X className="size-3.5" strokeWidth={2} /> Reject
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => handleStudentApprove(r[0], r[1])} disabled={r[6] !== "Pending"}>
                    <Check className="size-3.5" strokeWidth={2} /> Approve
                  </Button>
                </div>,
              ])}
            />
          </>
        )}

        {activeTab === 2 && (
          <>
            <Toolbar
              searchPlaceholder="Search name, ID or ref…"
              filters={[
                { label: "Type", value: "All", options: ["All", "Faculty", "Student"] },
              ]}
            />
            <Table
              columns={["Name", "ID", "Type", "Reason", "Dates", "Status"]}
              rows={historyRows.map((r) => [
                <span className="font-medium">{r[1]}</span>,
                <span className="erp-num text-muted-foreground">{r[2]}</span>,
                <span className="text-[12px] text-muted-foreground">{r[3]}</span>,
                r[4],
                <span className="erp-num">{r[5]}</span>,
                <StatusBadge tone={tone(r[6] as string)}>{r[6]}</StatusBadge>,
              ])}
              emptyMessage="No actioned OD records yet."
            />
          </>
        )}
      </Card>
    </>
  );
}

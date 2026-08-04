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

export const Route = createFileRoute("/leave")({
  head: () => ({
    meta: [
      { title: "Leave Approval · AI & DS Department ERP" },
      { name: "description", content: "Approve faculty and student leave requests." },
    ],
  }),
  component: LeaveApproval,
});

function tone(status: string) {
  if (status === "Approved" || status === "Completed") return "approved" as const;
  if (status === "Rejected") return "rejected" as const;
  return "neutral" as const;
}

/* Faculty row: [id, name, empId, type, startDate, endDate, days, status] */
type FacultyRow = [string, string, string, string, string, string, string, string];
/* Student row: [id, name, rollNo, class, startDate, endDate, days, status] */
type StudentRow = [string, string, string, string, string, string, string, string];

function LeaveApproval() {
  const [facultyData, setFacultyData] = useState<FacultyRow[]>([
    ["FL-1904", "Dr. M. Kalpana",  "AD1088", "Casual Leave",  "05 Aug 2026", "06 Aug 2026", "2", "Pending"],
    ["FL-1903", "Mr. T. Karthik",  "AD1189", "Casual Leave",  "07 Aug 2026", "07 Aug 2026", "1", "Pending"],
    ["FL-1902", "Ms. S. Divya",    "AD1174", "Medical Leave", "03 Aug 2026", "07 Aug 2026", "5", "Pending"],
    ["FL-1901", "Dr. K. Anitha",   "AD1126", "Casual Leave",  "31 Jul 2026", "31 Jul 2026", "1", "Approved"],
    ["FL-1900", "Dr. V. Ramesh",   "AD1101", "Medical Leave", "24 Jul 2026", "26 Jul 2026", "3", "Approved"],
    ["FL-1899", "Mr. R. Dinesh",   "AD1147", "Casual Leave",  "22 Jul 2026", "22 Jul 2026", "1", "Rejected"],
  ]);

  const [studentData, setStudentData] = useState<StudentRow[]>([
    ["SL-4412", "Aravind Kumar S",  "23AD012", "III Yr / A", "05 Aug 2026", "07 Aug 2026", "3", "Pending HoD"],
    ["SL-4413", "Divya Bharathi M", "24AD066", "II Yr / A",  "03 Aug 2026", "04 Aug 2026", "2", "Pending HoD"],
    ["SL-4411", "Nithya Shree V",   "24AD081", "II Yr / B",  "01 Aug 2026", "01 Aug 2026", "1", "Completed"],
    ["SL-4410", "Karthik Raja P",   "25AD019", "I Yr / A",   "29 Jul 2026", "30 Jul 2026", "2", "Rejected"],
  ]);

  const [activeTab, setActiveTab]         = useState(0);
  const [historyType, setHistoryType] = useState("All");

  /* ── pending only (shown in Faculty/Student tabs) ── */
  const pendingFaculty = useMemo(() => facultyData.filter((r) => r[7] === "Pending"),         [facultyData]);
  const pendingStudent = useMemo(() => studentData.filter((r) => r[7] === "Pending HoD"),     [studentData]);

  /* ── history: all actioned rows ── */
  const historyRows = useMemo(() => {
    const fRows = facultyData
      .filter((r) => r[7] !== "Pending")
      .map((r) => ({ name: r[1], id: r[2], type: "Faculty" as const, leaveType: r[3], start: r[4], end: r[5], days: r[6], status: r[7] }));
    const sRows = studentData
      .filter((r) => r[7] !== "Pending HoD")
      .map((r) => ({ name: r[1], id: r[2], type: "Student" as const, leaveType: "—", start: r[4], end: r[5], days: r[6], status: r[7] }));
    let combined = [...fRows, ...sRows];
    if (historyType !== "All") combined = combined.filter((r) => r.type === historyType);
    return combined;
  }, [facultyData, studentData, historyType]);

  function handleFacultyApprove(id: string, name: string) {
    setFacultyData((prev) => prev.map((r) => r[0] === id ? [r[0], r[1], r[2], r[3], r[4], r[5], r[6], "Approved"] : r));
    toast("success", "Approved", `${id} for ${name} has been approved.`);
  }

  function handleFacultyReject(id: string, name: string) {
    setFacultyData((prev) => prev.map((r) => r[0] === id ? [r[0], r[1], r[2], r[3], r[4], r[5], r[6], "Rejected"] : r));
    toast("info", "Rejected", `${id} for ${name} has been rejected.`);
  }

  function handleStudentApprove(id: string, name: string) {
    setStudentData((prev) => prev.map((r) => r[0] === id ? [r[0], r[1], r[2], r[3], r[4], r[5], r[6], "Completed"] : r));
    toast("success", "Approved", `${id} for ${name} has been approved.`);
  }

  function handleStudentReject(id: string, name: string) {
    setStudentData((prev) => prev.map((r) => r[0] === id ? [r[0], r[1], r[2], r[3], r[4], r[5], r[6], "Rejected"] : r));
    toast("info", "Rejected", `${id} for ${name} has been rejected.`);
  }

  return (
    <>
      <PageHeader title="Leave Approval" />

      {/* ── Tab button row ── */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-2">
          {(["Faculty Leave", "Student Leave"] as const).map((label, i) => (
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

        {/* ── Faculty Leave ── */}
        {activeTab === 0 && (
          <>
            <Toolbar searchPlaceholder="Search faculty name or ID…" />
            <Table
              columns={["Emp ID", "Faculty", "Type", "Start Date", "End Date", "Days", ""]}
              emptyMessage="No pending faculty leave requests."
              rows={pendingFaculty.map((r) => [
                <span className="erp-num text-muted-foreground">{r[2]}</span>,
                <span className="font-medium">{r[1]}</span>,
                r[3],
                <span className="erp-num">{r[4]}</span>,
                <span className="erp-num">{r[5]}</span>,
                <span className="erp-num">{r[6]}</span>,
                <div className="flex justify-end gap-1.5">
                  <Button variant="secondary" size="sm" onClick={() => handleFacultyReject(r[0], r[1])}>
                    <X className="size-3.5" strokeWidth={2} /> Reject
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => handleFacultyApprove(r[0], r[1])}>
                    <Check className="size-3.5" strokeWidth={2} /> Approve
                  </Button>
                </div>,
              ])}
            />
          </>
        )}

        {/* ── Student Leave ── */}
        {activeTab === 1 && (
          <>
            <Toolbar searchPlaceholder="Search student name or roll no…" />
            <Table
              columns={["Roll No", "Student", "Class", "Start Date", "End Date", "Days", ""]}
              emptyMessage="No pending student leave requests."
              rows={pendingStudent.map((r) => [
                <span className="erp-num text-muted-foreground">{r[2]}</span>,
                <span className="font-medium">{r[1]}</span>,
                r[3],
                <span className="erp-num">{r[4]}</span>,
                <span className="erp-num">{r[5]}</span>,
                <span className="erp-num">{r[6]}</span>,
                <div className="flex justify-end gap-1.5">
                  <Button variant="secondary" size="sm" onClick={() => handleStudentReject(r[0], r[1])}>
                    <X className="size-3.5" strokeWidth={2} /> Reject
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => handleStudentApprove(r[0], r[1])}>
                    <Check className="size-3.5" strokeWidth={2} /> Approve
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
                { label: "Type", value: historyType, options: ["All", "Faculty", "Student"], onChange: setHistoryType },
              ]}
            />
            <Table
              columns={["Name", "ID", "Type", "Leave Type", "Start Date", "End Date", "Days", "Status"]}
              emptyMessage="No actioned leave records yet."
              rows={historyRows.map((r) => [
                <span className="font-medium">{r.name}</span>,
                <span className="erp-num text-muted-foreground">{r.id}</span>,
                <span className="text-[12px] text-muted-foreground">{r.type}</span>,
                r.leaveType,
                <span className="erp-num">{r.start}</span>,
                <span className="erp-num">{r.end}</span>,
                <span className="erp-num">{r.days}</span>,
                <div className="flex justify-end">
                  <StatusBadge tone={tone(r.status)}>{r.status}</StatusBadge>
                </div>,
              ])}
            />
          </>
        )}
      </Card>
    </>
  );
}

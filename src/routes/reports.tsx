import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { Download, ExternalLink } from "lucide-react";
import { Card, PageHeader } from "@/components/erp/ui";
import { toast } from "@/components/erp/toast";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports · AI & DS Department ERP" }] }),
  component: Reports,
});

/* ─── constants ─────────────────────────────────────────────────────────── */

const REPORT_TYPES = [
  "Attendance",
  "University Results",
  "CIA 1 Results",
  "CIA 2 Results",
  "Placements",
] as const;
type ReportType = typeof REPORT_TYPES[number];

const YEARS     = ["I Year", "II Year", "III Year", "IV Year"];
const SEMESTERS: Record<string, string[]> = {
  "I Year":   ["Semester 1", "Semester 2"],
  "II Year":  ["Semester 3", "Semester 4"],
  "III Year": ["Semester 5", "Semester 6"],
  "IV Year":  ["Semester 7", "Semester 8"],
};
const SECTIONS = ["All Sections", "Section A", "Section B", "Section C", "Section D"];

/* ─── dummy data ─────────────────────────────────────────────────────────── */

const STUDENTS = [
  { roll: "21AD101", name: "Aarav Menon",       year: "III Year", section: "Section A", sem: "Semester 5" },
  { roll: "21AD107", name: "Mohammed Irfan",    year: "III Year", section: "Section A", sem: "Semester 5" },
  { roll: "22AD044", name: "Sneha Ramanathan",  year: "III Year", section: "Section B", sem: "Semester 5" },
  { roll: "22AD066", name: "Divya Bharathi",    year: "II Year",  section: "Section A", sem: "Semester 3" },
  { roll: "22AD081", name: "Nithya Shree",      year: "II Year",  section: "Section B", sem: "Semester 3" },
  { roll: "23AD019", name: "Karthik Raja",      year: "I Year",   section: "Section A", sem: "Semester 1" },
  { roll: "23AD055", name: "Vishal Anand",      year: "I Year",   section: "Section A", sem: "Semester 1" },
  { roll: "24AD012", name: "Priya Dharshini",   year: "I Year",   section: "Section B", sem: "Semester 1" },
];

const ATTENDANCE: Record<string, { present: number; absent: number; pct: number }> = {
  "21AD101": { present: 88, absent: 6,  pct: 93.6 },
  "21AD107": { present: 82, absent: 12, pct: 87.2 },
  "22AD044": { present: 90, absent: 4,  pct: 95.7 },
  "22AD066": { present: 75, absent: 19, pct: 79.8 },
  "22AD081": { present: 68, absent: 26, pct: 72.3 },
  "23AD019": { present: 91, absent: 3,  pct: 96.8 },
  "23AD055": { present: 60, absent: 34, pct: 63.8 },
  "24AD012": { present: 85, absent: 9,  pct: 90.4 },
};

const UNIV: Record<string, { sgpa: number; cgpa: number; status: "Pass" | "Fail" }> = {
  "21AD101": { sgpa: 9.1, cgpa: 9.0, status: "Pass" },
  "21AD107": { sgpa: 8.4, cgpa: 8.3, status: "Pass" },
  "22AD044": { sgpa: 8.8, cgpa: 8.7, status: "Pass" },
  "22AD066": { sgpa: 7.6, cgpa: 7.5, status: "Pass" },
  "22AD081": { sgpa: 6.2, cgpa: 6.4, status: "Fail" },
  "23AD019": { sgpa: 9.3, cgpa: 9.2, status: "Pass" },
  "23AD055": { sgpa: 5.8, cgpa: 6.0, status: "Fail" },
  "24AD012": { sgpa: 8.1, cgpa: 8.0, status: "Pass" },
};

const CIA: Record<string, { cia1: number; cia2: number; subject: string; max: number }> = {
  "21AD101": { subject: "Deep Learning",     cia1: 44, cia2: 45, max: 50 },
  "21AD107": { subject: "Deep Learning",     cia1: 40, cia2: 42, max: 50 },
  "22AD044": { subject: "Deep Learning",     cia1: 37, cia2: 39, max: 50 },
  "22AD066": { subject: "Data Structures",   cia1: 33, cia2: 35, max: 50 },
  "22AD081": { subject: "Data Structures",   cia1: 28, cia2: 30, max: 50 },
  "23AD019": { subject: "C Programming",     cia1: 46, cia2: 47, max: 50 },
  "23AD055": { subject: "C Programming",     cia1: 22, cia2: 24, max: 50 },
  "24AD012": { subject: "C Programming",     cia1: 38, cia2: 40, max: 50 },
};

function ciaGrade(marks: number, max: number) {
  const pct = (marks / max) * 100;
  if (pct >= 90) return "O";
  if (pct >= 80) return "A+";
  if (pct >= 70) return "A";
  if (pct >= 60) return "B+";
  if (pct >= 50) return "B";
  return "C";
}

const CODING: Record<string, {
  leetcode?: { user: string; url: string };
  hackerrank?: { user: string; url: string };
  codeforces?: { user: string; url: string };
  github?: { user: string; url: string };
  resume?: { url: string };
}> = {
  "21AD101": { leetcode: { user: "aarav_m", url: "https://leetcode.com/aarav_m" }, hackerrank: { user: "aarav_m", url: "https://hackerrank.com/aarav_m" }, codeforces: { user: "aarav_cf", url: "https://codeforces.com/profile/aarav_cf" }, github: { user: "aarav-menon", url: "https://github.com/aarav-menon" }, resume: { url: "https://drive.google.com/file/d/1AaravResume" } },
  "21AD107": { leetcode: { user: "irfan_codes", url: "https://leetcode.com/irfan_codes" }, hackerrank: { user: "irfan_codes", url: "https://hackerrank.com/irfan_codes" }, codeforces: { user: "irfan_cf", url: "https://codeforces.com/profile/irfan_cf" }, github: { user: "mohammed-irfan", url: "https://github.com/mohammed-irfan" }, resume: { url: "https://drive.google.com/file/d/1IrfanResume" } },
  "22AD044": { leetcode: { user: "sneha_r", url: "https://leetcode.com/sneha_r" }, hackerrank: { user: "sneha_r", url: "https://hackerrank.com/sneha_r" }, codeforces: { user: "sneha_cf", url: "https://codeforces.com/profile/sneha_cf" }, github: { user: "sneha-ram", url: "https://github.com/sneha-ram" }, resume: { url: "https://drive.google.com/file/d/1SnehaResume" } },
  "22AD066": { leetcode: { user: "divya_b", url: "https://leetcode.com/divya_b" }, hackerrank: { user: "divya_b", url: "https://hackerrank.com/divya_b" }, codeforces: { user: "divya_cf", url: "https://codeforces.com/profile/divya_cf" }, github: { user: "divya-bharathi", url: "https://github.com/divya-bharathi" }, resume: { url: "https://drive.google.com/file/d/1DivyaResume" } },
  "22AD081": { leetcode: { user: "nithya_s", url: "https://leetcode.com/nithya_s" }, codeforces: { user: "nithya_cf", url: "https://codeforces.com/profile/nithya_cf" }, github: { user: "nithya-shree", url: "https://github.com/nithya-shree" }, resume: { url: "https://drive.google.com/file/d/1NithyaResume" } },
  "23AD019": { leetcode: { user: "karthik_r", url: "https://leetcode.com/karthik_r" }, hackerrank: { user: "karthik_r", url: "https://hackerrank.com/karthik_r" }, github: { user: "karthik-raja", url: "https://github.com/karthik-raja" }, resume: { url: "https://drive.google.com/file/d/1KarthikResume" } },
  "23AD055": { codeforces: { user: "vishal_cf", url: "https://codeforces.com/profile/vishal_cf" }, github: { user: "vishal-anand", url: "https://github.com/vishal-anand" }, resume: { url: "https://drive.google.com/file/d/1VishalResume" } },
  "24AD012": { leetcode: { user: "priya_d", url: "https://leetcode.com/priya_d" }, hackerrank: { user: "priya_d", url: "https://hackerrank.com/priya_d" }, codeforces: { user: "priya_cf", url: "https://codeforces.com/profile/priya_cf" }, github: { user: "priya-dharshini", url: "https://github.com/priya-dharshini" }, resume: { url: "https://drive.google.com/file/d/1PriyaResume" } },
};

/* ─── helpers ────────────────────────────────────────────────────────────── */

function ActionLink({ url, label }: { url?: string; label: string }) {
  if (!url) {
    return <span className="text-[12px] text-[#9CA3AF]">Not linked</span>;
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center rounded-sm px-2.5 py-1 text-[12px] font-medium text-blue-600 hover:underline">
      {label} <ExternalLink className="size-3" strokeWidth={2} />
    </a>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="whitespace-nowrap px-4 py-3 text-left text-[11.5px] font-semibold uppercase tracking-wide text-[#6B7280]">
      {children}
    </th>
  );
}

function Td({ children, mono }: { children: React.ReactNode; mono?: boolean }) {
  return (
    <td className={`px-4 py-3 text-[13px] ${mono ? "font-mono text-[12px] text-[#6B7280]" : ""}`}>
      {children}
    </td>
  );
}

/* ─── filter select ──────────────────────────────────────────────────────── */

function FilterSelect({ label, value, options, onChange }: {
  label: string; value: string; options: string[]; onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[12px] text-[#6B7280]">{label}:</span>
      <select value={value} onChange={e => onChange(e.target.value)}
        className="h-9 rounded-sm border border-[#E5E7EB] bg-white px-2.5 text-[13px] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15">
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

/* ─── export dropdown ────────────────────────────────────────────────────── */

function ExportButton({ reportType }: { reportType: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function handle(fmt: string) {
    setOpen(false);
    toast("success", `${fmt} Export`, `${reportType} report downloaded as ${fmt}.`);
  }

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(o => !o)}
        className="inline-flex items-center gap-1.5 rounded-sm border border-[#E5E7EB] bg-white px-3.5 py-2 text-[13px] font-medium text-[#374151] hover:bg-[#F3F4F6]">
        <Download className="size-[15px]" strokeWidth={1.75} />
        Export
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 w-40 rounded-sm border border-[#E5E7EB] bg-white shadow-lg">
          <button onClick={() => handle("PDF")}
            className="block w-full px-4 py-2.5 text-left text-[13px] hover:bg-[#F3F4F6]">
            Download PDF
          </button>
          <button onClick={() => handle("Excel")}
            className="block w-full px-4 py-2.5 text-left text-[13px] hover:bg-[#F3F4F6]">
            Download Excel
          </button>
        </div>
      )}
    </div>
  );
}

/* ─── main component ─────────────────────────────────────────────────────── */

function Reports() {
  const [reportType, setReportType] = useState<ReportType>("Attendance");
  const [year,       setYear]       = useState(YEARS[0]);
  const [semester,   setSemester]   = useState(SEMESTERS[YEARS[0]][0]);
  const [section,    setSection]    = useState(SECTIONS[0]);

  function handleYear(y: string) { setYear(y); setSemester(SEMESTERS[y][0]); }

  const filtered = STUDENTS.filter(s => {
    if (s.year !== year) return false;
    if (section !== "All Sections" && s.section !== section) return false;
    return true;
  });

  const subtitle = `${semester} · ${section} · ${filtered.length} Student${filtered.length !== 1 ? "s" : ""}`;

  return (
    <>
      <PageHeader
        title="Reports"
        actions={<ExportButton reportType={reportType} />}
      />

      {/* Filters */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <FilterSelect label="Report Type" value={reportType}
          options={[...REPORT_TYPES]}
          onChange={v => setReportType(v as ReportType)} />
        <FilterSelect label="Year"     value={year}     options={YEARS}              onChange={handleYear} />
        <FilterSelect label="Semester" value={semester} options={SEMESTERS[year]}    onChange={setSemester} />
        <FilterSelect label="Section"  value={section}  options={SECTIONS}           onChange={setSection} />
      </div>

      {/* Report card */}
      <Card bodyClassName="p-0">
        {/* Report header */}
        <div className="border-b border-[#E5E7EB] px-5 py-3.5">
          <p className="text-[13.5px] font-semibold text-[#111827]">{reportType}</p>
          <p className="mt-0.5 text-[12px] text-[#6B7280]">{subtitle}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">

                {reportType === "Attendance" && <>
                  <Th>Roll No</Th><Th>Student Name</Th><Th>Class</Th>
                  <Th>Attendance %</Th><Th>Days Present</Th><Th>Days Absent</Th>
                </>}

                {(reportType === "University Results") && <>
                  <Th>Roll No</Th><Th>Student Name</Th><Th>Semester</Th>
                  <Th>SGPA</Th><Th>CGPA</Th><Th>Result</Th>
                </>}

                {(reportType === "CIA 1 Results" || reportType === "CIA 2 Results") && <>
                  <Th>Roll No</Th><Th>Student Name</Th><Th>Subject</Th>
                  <Th>Marks Obtained</Th><Th>Max Marks</Th><Th>Grade</Th>
                </>}

                {reportType === "Placements" && <>
                  <Th>Roll No</Th><Th>Student Name</Th>
                  <Th>LeetCode</Th><Th>HackerRank</Th><Th>GitHub</Th><Th>Codeforces</Th><Th>Resume</Th>
                </>}

              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[13px] text-[#9CA3AF]">
                    No students match the selected filters.
                  </td>
                </tr>
              ) : filtered.map((s, i) => {
                const att  = ATTENDANCE[s.roll];
                const univ = UNIV[s.roll];
                const cia  = CIA[s.roll];
                const cod  = CODING[s.roll];
                const rowCls = `border-b border-[#F3F4F6] last:border-0 hover:bg-[#F8FAFC] ${i % 2 === 1 ? "bg-[#FAFAFA]" : "bg-white"}`;

                if (reportType === "Attendance") return (
                  <tr key={s.roll} className={rowCls}>
                    <Td mono>{s.roll}</Td>
                    <Td><span className="font-medium text-[#111827]">{s.name}</span></Td>
                    <Td>{s.year.replace(" Year", "")} / {s.section.replace("Section ", "")}</Td>
                    <Td>
                      <span className={`font-semibold ${att.pct >= 85 ? "text-green-600" : att.pct >= 75 ? "text-amber-600" : "text-red-600"}`}>
                        {att.pct}%
                      </span>
                    </Td>
                    <Td><span className="font-mono text-[12px]">{att.present}</span></Td>
                    <Td><span className="font-mono text-[12px]">{att.absent}</span></Td>
                  </tr>
                );

                if (reportType === "University Results") return (
                  <tr key={s.roll} className={rowCls}>
                    <Td mono>{s.roll}</Td>
                    <Td><span className="font-medium text-[#111827]">{s.name}</span></Td>
                    <Td>{s.sem}</Td>
                    <Td><span className="font-mono text-[12px] font-semibold text-blue-600">{univ.sgpa}</span></Td>
                    <Td><span className="font-mono text-[12px] font-semibold">{univ.cgpa}</span></Td>
                    <Td>
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${univ.status === "Pass" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                        {univ.status}
                      </span>
                    </Td>
                  </tr>
                );

                if (reportType === "CIA 1 Results" || reportType === "CIA 2 Results") {
                  const marks = reportType === "CIA 1 Results" ? cia.cia1 : cia.cia2;
                  return (
                    <tr key={s.roll} className={rowCls}>
                      <Td mono>{s.roll}</Td>
                      <Td><span className="font-medium text-[#111827]">{s.name}</span></Td>
                      <Td>{cia.subject}</Td>
                      <Td><span className="font-mono text-[12px] font-semibold text-blue-600">{marks}</span></Td>
                      <Td><span className="font-mono text-[12px]">{cia.max}</span></Td>
                      <Td>
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11.5px] font-semibold text-blue-700">
                          {ciaGrade(marks, cia.max)}
                        </span>
                      </Td>
                    </tr>
                  );
                }

                if (reportType === "Placements") {
                  return (
                    <tr key={s.roll} className={rowCls}>
                      <Td mono>{s.roll}</Td>
                      <Td><span className="font-medium text-[#111827]">{s.name}</span></Td>
                      <Td><ActionLink url={cod?.leetcode?.url} label="View Profile" /></Td>
                      <Td><ActionLink url={cod?.hackerrank?.url} label="View Profile" /></Td>
                      <Td><ActionLink url={cod?.github?.url} label="View Profile" /></Td>
                      <Td><ActionLink url={cod?.codeforces?.url} label="View Profile" /></Td>
                      <Td><ActionLink url={cod?.resume?.url} label="Drive Link" /></Td>
                    </tr>
                  );
                }

                return null;
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

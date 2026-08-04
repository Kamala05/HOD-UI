import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { ArrowLeft, Award, Download } from "lucide-react";
import { Button, Card, PageHeader, StatCard, Table, Toolbar } from "@/components/erp/ui";

export const Route = createFileRoute("/results")({
  head: () => ({ meta: [{ title: "Department Results · AI & DS Department ERP" }] }),
  component: Results,
});

const EXAM_TYPES = ["University", "CIA 1", "CIA 2"];
const BATCHES    = ["2022 – 2026", "2023 – 2027", "2024 – 2028", "2025 – 2029"];
const SEMESTERS  = ["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6", "Semester 7", "Semester 8"];
const SECTIONS   = ["All Sections", "Section A", "Section B", "Section C", "Section D"];

type SectionRow = {
  label: string;
  batch: string;
  year: string;
  semester: string;
  section: string;
  students: number;
  passedUniversity: number;
  failedUniversity: number;
  passedCIA1: number;
  failedCIA1: number;
  passedCIA2: number;
  failedCIA2: number;
  avgCgpa: number;
  avgCIA1: number;
  avgCIA2: number;
  arrears: number;
};

const ALL_SECTIONS: SectionRow[] = [
  { label: "I Yr / A",   batch: "2025 – 2029", year: "I Year",   semester: "Semester 1", section: "Section A", students: 60, passedUniversity: 57, failedUniversity: 3, passedCIA1: 56, failedCIA1: 4, passedCIA2: 57, failedCIA2: 3, avgCgpa: 8.14, avgCIA1: 40.8, avgCIA2: 41.3, arrears: 5 },
  { label: "I Yr / B",   batch: "2025 – 2029", year: "I Year",   semester: "Semester 1", section: "Section B", students: 58, passedUniversity: 54, failedUniversity: 4, passedCIA1: 53, failedCIA1: 5, passedCIA2: 54, failedCIA2: 4, avgCgpa: 7.96, avgCIA1: 39.6, avgCIA2: 40.1, arrears: 6 },
  { label: "II Yr / A",  batch: "2024 – 2028", year: "II Year",  semester: "Semester 3", section: "Section A", students: 59, passedUniversity: 56, failedUniversity: 3, passedCIA1: 55, failedCIA1: 4, passedCIA2: 56, failedCIA2: 3, avgCgpa: 8.22, avgCIA1: 41.2, avgCIA2: 41.8, arrears: 4 },
  { label: "II Yr / B",  batch: "2024 – 2028", year: "II Year",  semester: "Semester 3", section: "Section B", students: 57, passedUniversity: 52, failedUniversity: 5, passedCIA1: 50, failedCIA1: 7, passedCIA2: 51, failedCIA2: 6, avgCgpa: 7.88, avgCIA1: 38.7, avgCIA2: 39.4, arrears: 9 },
  { label: "III Yr / A", batch: "2023 – 2027", year: "III Year", semester: "Semester 5", section: "Section A", students: 56, passedUniversity: 53, failedUniversity: 3, passedCIA1: 52, failedCIA1: 4, passedCIA2: 53, failedCIA2: 3, avgCgpa: 8.41, avgCIA1: 42.0, avgCIA2: 42.5, arrears: 5 },
  { label: "III Yr / B", batch: "2023 – 2027", year: "III Year", semester: "Semester 5", section: "Section B", students: 55, passedUniversity: 50, failedUniversity: 5, passedCIA1: 48, failedCIA1: 7, passedCIA2: 49, failedCIA2: 6, avgCgpa: 7.79, avgCIA1: 39.2, avgCIA2: 40.0, arrears: 8 },
  { label: "III Yr / A", batch: "2022 – 2026", year: "III Year", semester: "Semester 6", section: "Section A", students: 56, passedUniversity: 54, failedUniversity: 2, passedCIA1: 53, failedCIA1: 3, passedCIA2: 54, failedCIA2: 2, avgCgpa: 8.55, avgCIA1: 42.8, avgCIA2: 43.1, arrears: 3 },
  { label: "III Yr / B", batch: "2022 – 2026", year: "III Year", semester: "Semester 6", section: "Section B", students: 55, passedUniversity: 52, failedUniversity: 3, passedCIA1: 51, failedCIA1: 4, passedCIA2: 52, failedCIA2: 3, avgCgpa: 8.20, avgCIA1: 41.5, avgCIA2: 42.0, arrears: 6 },
  { label: "IV Yr / A",  batch: "2022 – 2026", year: "IV Year",  semester: "Semester 7", section: "Section A", students: 54, passedUniversity: 53, failedUniversity: 1, passedCIA1: 52, failedCIA1: 2, passedCIA2: 53, failedCIA2: 1, avgCgpa: 8.66, avgCIA1: 43.4, avgCIA2: 43.8, arrears: 2 },
  { label: "IV Yr / B",  batch: "2022 – 2026", year: "IV Year",  semester: "Semester 7", section: "Section B", students: 52, passedUniversity: 50, failedUniversity: 2, passedCIA1: 49, failedCIA1: 3, passedCIA2: 50, failedCIA2: 2, avgCgpa: 8.35, avgCIA1: 42.1, avgCIA2: 42.4, arrears: 4 },
];

const ALL_COURSES = [
  ["U23AD101", "Engineering Mathematics I",   "I Year",   "Semester 1", 236, 223, 13, 94.5],
  ["U23AD102", "Problem Solving & Python",    "I Year",   "Semester 1", 236, 219, 17, 92.8],
  ["U23AD301", "Probability & Statistics",    "II Year",  "Semester 3", 230, 207, 23, 90.0],
  ["U23AD302", "Database Management Systems", "II Year",  "Semester 3", 230, 214, 16, 93.0],
  ["U23AD501", "Deep Learning",               "III Year", "Semester 5", 218, 207, 11, 94.9],
  ["U23AD502", "Big Data Analytics",          "III Year", "Semester 5", 218, 198, 20, 90.8],
  ["U23AD601", "Natural Language Processing", "III Year", "Semester 6", 218, 214, 4,  98.2],
  ["U23AD701", "Data Science Capstone I",     "IV Year",  "Semester 7", 210, 207, 3,  98.6],
];

/* ── CIA data ── */
const CIA_DATA = [
  { roll:"21AD101", name:"Aarav Menon",     subject:"Deep Learning",  cia1:42, cia2:44, cia3:45, total:131 },
  { roll:"21AD107", name:"Mohammed Irfan",  subject:"Deep Learning",  cia1:38, cia2:40, cia3:43, total:121 },
  { roll:"22AD044", name:"Sneha Ramanathan", subject:"Deep Learning", cia1:35, cia2:37, cia3:39, total:111 },
  { roll:"22AD066", name:"Divya Bharathi",  subject:"Deep Learning",  cia1:30, cia2:33, cia3:36, total:99  },
  { roll:"22AD081", name:"Nithya Shree",    subject:"Deep Learning",  cia1:28, cia2:30, cia3:32, total:90  },
  { roll:"23AD019", name:"Karthik Raja",    subject:"Deep Learning",  cia1:22, cia2:25, cia3:27, total:74  },
  { roll:"23AD055", name:"Vishal Anand",    subject:"Deep Learning",  cia1:18, cia2:20, cia3:22, total:60  },
];

/* ── Section comparison dummy data ── */
const SECTION_COMPARISON = [
  { section: "III Yr / A", students: 60, passed: 57, failed: 3,  passPercent: 95.0, avgCgpa: 8.41, arrears: 5  },
  { section: "III Yr / B", students: 58, passed: 53, failed: 5,  passPercent: 91.4, avgCgpa: 8.12, arrears: 9  },
  { section: "III Yr / C", students: 57, passed: 52, failed: 5,  passPercent: 91.2, avgCgpa: 7.98, arrears: 11 },
  { section: "III Yr / D", students: 55, passed: 49, failed: 6,  passPercent: 89.1, avgCgpa: 7.74, arrears: 22 },
];

/* ── Section detail student data ── */
type Subject = { code: string; name: string; max: number };
type SectionStudent = {
  roll: string;
  name: string;
  grades: Record<string, { cia1: number; cia2: number; univMarks: number; univGrade: string }>;
  cgpa: number;
  arrears: number;
};

const SECTION_SUBJECTS: Record<string, Subject[]> = {
  "Semester 1": [
    { code: "U23AD101", name: "Engineering Mathematics I", max: 100 },
    { code: "U23AD102", name: "Problem Solving & Python", max: 100 },
    { code: "U23AD103", name: "Digital Logic", max: 100 },
    { code: "U23AD104", name: "Basic Electronics", max: 100 },
    { code: "U23AD105", name: "Professional Practices", max: 100 },
    { code: "U23AD106", name: "Physics for AI", max: 100 },
    { code: "U23AD107", name: "Communicative English", max: 100 },
    { code: "U23AD108", name: "Chemistry", max: 100 },
  ],
  "Semester 3": [
    { code: "U23AD301", name: "Probability & Statistics", max: 100 },
    { code: "U23AD302", name: "Database Management Systems", max: 100 },
    { code: "U23AD303", name: "Data Structures", max: 100 },
    { code: "U23AD304", name: "Operating Systems", max: 100 },
    { code: "U23AD305", name: "Computer Networks", max: 100 },
    { code: "U23AD306", name: "Software Engineering", max: 100 },
    { code: "U23AD307", name: "Discrete Mathematics", max: 100 },
    { code: "U23AD308", name: "OOP with Java", max: 100 },
    { code: "U23AD309", name: "Web Technologies", max: 100 },
  ],
  "Semester 5": [
    { code: "U23AD501", name: "Deep Learning", max: 100 },
    { code: "U23AD502", name: "Big Data Analytics", max: 100 },
    { code: "U23AD503", name: "Natural Language Processing", max: 100 },
    { code: "U23AD504", name: "Computer Vision", max: 100 },
    { code: "U23AD505", name: "Machine Learning", max: 100 },
    { code: "U23AD506", name: "Data Mining", max: 100 },
    { code: "U23AD507", name: "AI Ethics", max: 100 },
    { code: "U23AD508", name: "Statistics for AI", max: 100 },
    { code: "U23AD509", name: "Research Methodology", max: 100 },
    { code: "U23AD510", name: "Project Work I", max: 100 },
  ],
  "Semester 6": [
    { code: "U23AD601", name: "Natural Language Processing", max: 100 },
    { code: "U23AD602", name: "Deep Learning Lab", max: 100 },
    { code: "U23AD603", name: "Big Data Lab", max: 100 },
    { code: "U23AD604", name: "Advanced Algorithms", max: 100 },
    { code: "U23AD605", name: "Computer Vision Lab", max: 100 },
    { code: "U23AD606", name: "Data Science Project", max: 100 },
    { code: "U23AD607", name: "Optimization Techniques", max: 100 },
    { code: "U23AD608", name: "Cloud Computing", max: 100 },
    { code: "U23AD609", name: "Industrial Training", max: 100 },
    { code: "U23AD610", name: "Seminar", max: 100 },
  ],
  "Semester 7": [
    { code: "U23AD701", name: "Data Science Capstone I", max: 100 },
    { code: "U23AD702", name: "Research Project", max: 100 },
    { code: "U23AD703", name: "AI Governance", max: 100 },
    { code: "U23AD704", name: "Professional Elective", max: 100 },
    { code: "U23AD705", name: "Open Elective", max: 100 },
    { code: "U23AD706", name: "Internship Seminar", max: 100 },
    { code: "U23AD707", name: "Project Lab", max: 100 },
    { code: "U23AD708", name: "Industry Practices", max: 100 },
    { code: "U23AD709", name: "Ethics & Compliance", max: 100 },
  ],
};

function gradeFromMarks(marks: number) {
  if (marks >= 90) return "O";
  if (marks >= 80) return "A+";
  if (marks >= 70) return "A";
  if (marks >= 60) return "B+";
  if (marks >= 50) return "B";
  return "U";
}

function getSubjectsForSemester(semester: string) {
  return SECTION_SUBJECTS[semester] ?? SECTION_SUBJECTS["Semester 5"];
}

function genStudents(section: string, semester: string, batch?: string): SectionStudent[] {
  const subjects = getSubjectsForSemester(semester);
  const bases: Record<string, { prefix: string; count: number; failIdx: number[] }> = {
    "III Yr / A": { prefix: "21AD", count: 60, failIdx: [14, 31, 47] },
    "III Yr / B": { prefix: "21AD", count: 58, failIdx: [8, 22, 35, 50, 55] },
    "III Yr / C": { prefix: "21AD", count: 57, failIdx: [5, 19, 38, 44, 52] },
    "III Yr / D": { prefix: "21AD", count: 55, failIdx: [3, 11, 24, 36, 48, 53] },
  };
  // Default cfg for sections not explicitly listed. Use batch (if provided)
  // to generate a more accurate roll prefix (e.g., "24AD" for batch starting 2024).
  const defaultPrefix = batch ? `${batch.split(" ")[0].slice(2)}AD` : "21AD";
  const cfg = bases[section] ?? { prefix: defaultPrefix, count: 60, failIdx: [] };
  const names = [
    "Aarav Menon","Priya Dharshini","Mohammed Irfan","Sneha Ramanathan","Karthik Raja",
    "Divya Bharathi","Aravind Kumar","Nithya Shree","Vishal Anand","Keerthana Raj",
    "Surya Prakash","Ananya Krishnan","Rahul Senthil","Meera Nair","Santhosh Kumar",
    "Lakshmi Priya","Vijay Anand","Deepika Rajan","Harish Babu","Pooja Venkat",
    "Naveen Kumar","Sowmiya Devi","Praveen Raja","Kavitha Selvan","Dinesh Babu",
    "Ranjitha Mohan","Suresh Pandian","Abinaya Raj","Manoj Kumar","Saranya Devi",
    "Gowtham S","Pavithra K","Balaji R","Nivetha M","Ashwin P",
    "Kiruthika S","Vignesh T","Sangeetha N","Prasanth K","Yamini R",
    "Abishek J","Dharani P","Sriram V","Monisha K","Tharun S",
    "Lavanya M","Bharath R","Sindhu K","Akash P","Revathi S",
    "Ganesh M","Preethi R","Saravanan K","Nandhini P","Vikram S",
    "Janani R","Muthu K","Elavarasi P","Rajesh S","Anbu M",
  ];

  return Array.from({ length: cfg.count }, (_, i) => {
    const isFail = cfg.failIdx.includes(i);
    const num = String(i + 1).padStart(3, "0");
    const grades = subjects.reduce((acc, subject, idx) => {
      const subjectFail = isFail && idx % 4 === 0;
      const cia1 = subjectFail ? 18 + (idx * 3) % 10 : 34 + (idx * 4) % 16;
      const cia2 = subjectFail ? 20 + (idx * 2) % 8 : 36 + (idx * 5) % 14;
      const univMarks = subjectFail ? 35 + (idx * 4) % 11 : 65 + (idx * 3) % 31;
      const univGrade = gradeFromMarks(univMarks);
      acc[subject.code] = { cia1, cia2, univMarks, univGrade };
      return acc;
    }, {} as Record<string, { cia1: number; cia2: number; univMarks: number; univGrade: string }>);

    const cgpa = isFail ? parseFloat((5.8 + (i % 10) * 0.12).toFixed(2)) : parseFloat((7.4 + (i % 18) * 0.11).toFixed(2));
    return {
      roll: `${cfg.prefix}${num}`,
      name: names[i % names.length],
      grades,
      cgpa,
      arrears: isFail ? 1 + (i % 3) : 0,
    };
  });
}

function SectionDetail({ section, semester, examType, batch, onBack }: { section: string; semester: string; examType: string; batch?: string; onBack: () => void }) {
  const [search, setSearch] = useState("");
  const subjects = getSubjectsForSemester(semester);
  const examField = examType === "CIA 1" ? "cia1" : examType === "CIA 2" ? "cia2" : "univMarks";
  const passThreshold = examType === "University" ? 50 : 25;
  const students = useMemo(() => genStudents(section, semester, batch), [section, semester, batch]);
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return q ? students.filter(s => s.name.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q)) : students;
  }, [students, search]);

  return (
    <>
      <div className="mb-4 flex items-center gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-[13px] font-medium text-foreground shadow-sm hover:bg-muted"
        >
          <ArrowLeft className="size-3.5" strokeWidth={2} />
          Back
        </button>
        <div className="text-[12.5px] text-muted-foreground">
          <span className="text-foreground font-medium">Department Results</span>
          <span className="mx-1.5">/</span>
          <span className="text-foreground font-medium">Section Comparison</span>
          <span className="mx-1.5">/</span>
          <span className="text-primary font-semibold">{section}</span>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-[18px] font-bold text-foreground">{section}</p>
        <p className="text-[13px] text-muted-foreground">
          {semester} · {examType} exam drill-down {examType !== "University" && (<span>· all marks out of 50</span>)} · Artificial Intelligence &amp; Data Science
        </p>
      </div>

      <Card bodyClassName="p-0">
        <div className="border-b border-border px-4 py-3">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search student name or roll number…"
            className="h-9 w-full max-w-sm rounded-sm border border-input bg-surface px-3 text-[13px] outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                <th className="px-4 py-3 text-left text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground whitespace-nowrap">Roll No</th>
                <th className="px-4 py-3 text-left text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground whitespace-nowrap">Student Name</th>
                {subjects.map(subject => (
                  <th key={subject.code} className="px-4 py-3 text-left align-top text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="font-medium">{subject.code}</span>
                      <span className="text-[11px] text-muted-foreground mt-0.5">{subject.name}</span>
                    </div>
                  </th>
                ))}
                {examType === "University" && (
                  <th className="px-4 py-3 text-left text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground whitespace-nowrap">CGPA</th>
                )}
                <th className="px-4 py-3 text-left text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground whitespace-nowrap">Result</th>
                <th className="px-4 py-3 text-left text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground whitespace-nowrap">Arrears</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((student, i) => {
                const hasFailedSubject = subjects.some(subject => {
                  const grade = student.grades[subject.code];
                  if (examType === "University") return grade.univGrade === "U";
                  const value = examField === "univMarks" ? grade.univMarks : grade[examField as "cia1" | "cia2"];
                  return value < passThreshold;
                });
                return (
                  <tr key={i} className="border-b border-[#F3F4F6] last:border-0 hover:bg-[#F8FAFC]">
                    <td className="px-4 py-3 font-mono text-[12px] text-muted-foreground">{student.roll}</td>
                    <td className="px-4 py-3 font-medium">{student.name}</td>
                    {subjects.map(subject => {
                      const grade = student.grades[subject.code];
                      if (examType === "University") {
                        const failed = grade.univGrade === "U";
                        return (
                          <td key={subject.code} className="px-4 py-3 erp-num">
                            <span className={failed ? "text-red-600 font-semibold" : "text-foreground"}>
                              {grade.univGrade}
                            </span>
                          </td>
                        );
                      }
                      const value = examField === "univMarks" ? grade.univMarks : grade[examField as "cia1" | "cia2"];
                      const failed = value < passThreshold;
                      return (
                        <td key={subject.code} className="px-4 py-3 erp-num">
                          <span className={failed ? "text-red-600 font-semibold" : "text-foreground"}>
                            {value}
                          </span>
                        </td>
                      );
                    })}
                    {examType === "University" && (
                      <td className="px-4 py-3 erp-num font-semibold text-primary">{student.cgpa}</td>
                    )}
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                        hasFailedSubject ? "bg-red-100 text-red-600" : "bg-green-100 text-green-700"
                      }`}>
                        {hasFailedSubject ? "Fail" : "Pass"}
                      </span>
                    </td>
                    <td className="px-4 py-3 erp-num">
                      {student.arrears > 0
                        ? <span className="font-semibold text-amber-600">{student.arrears}</span>
                        : <span className="text-muted-foreground">0</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="px-5 py-8 text-center text-[13px] text-muted-foreground">No students match your search.</p>
        )}
      </Card>
    </>
  );
}

/* ── Coursewise dummy data ── */
const COURSEWISE = [
  { code: "U23AD467", title: "Deep Learning",        appeared: 230, passed: 218, failed: 12, passPercent: 94.8, avgMarks: 71.4 },
  { code: "U23AD468", title: "Computer Vision",       appeared: 230, passed: 221, failed: 9,  passPercent: 96.1, avgMarks: 73.2 },
  { code: "U23AD469", title: "NLP",                   appeared: 230, passed: 209, failed: 21, passPercent: 90.9, avgMarks: 68.5 },
  { code: "U23AD470", title: "Big Data Analytics",    appeared: 230, passed: 204, failed: 26, passPercent: 88.7, avgMarks: 65.9 },
  { code: "U23AD471", title: "CV Lab",                appeared: 230, passed: 226, failed: 4,  passPercent: 98.3, avgMarks: 79.1 },
  { code: "U23AD472", title: "Elective I",            appeared: 230, passed: 215, failed: 15, passPercent: 93.5, avgMarks: 70.8 },
];

/* ── Toppers dummy data ── */
const SUBJECT_TOPPERS = [
  { subject: "Deep Learning",     code: "U23AD467", name: "Aarav Menon",      roll: "21AD101", marks: "91 / O"  },
  { subject: "Computer Vision",   code: "U23AD468", name: "Sneha Ramanathan", roll: "22AD044", marks: "94 / O"  },
  { subject: "NLP",               code: "U23AD469", name: "Mohammed Irfan",   roll: "21AD107", marks: "88 / O"  },
  { subject: "Big Data Analytics",code: "U23AD470", name: "Divya Bharathi",   roll: "22AD066", marks: "85 / A+" },
  { subject: "CV Lab",            code: "U23AD471", name: "Karthik Raja",     roll: "23AD019", marks: "98 / O"  },
  { subject: "Elective I",        code: "U23AD472", name: "Nithya Shree",     roll: "22AD081", marks: "82 / A+" },
];

const DEPT_TOPPERS = [
  { dept: "AI & DS – III Yr / A", name: "Aarav Menon",      roll: "21AD101", cgpa: 9.42 },
  { dept: "AI & DS – III Yr / B", name: "Priya Dharshini",  roll: "21AD033", cgpa: 9.18 },
  { dept: "AI & DS – III Yr / C", name: "Sneha Ramanathan", roll: "22AD044", cgpa: 9.05 },
  { dept: "AI & DS – III Yr / D", name: "Aravind Kumar",    roll: "23AD012", cgpa: 8.94 },
];

// Helpers: generate deterministic synthetic SectionRow data when ALL_SECTIONS
// doesn't contain rows for the selected batch/semester/section. This ensures
// the UI always has data regardless of dropdown combinations.
function yearFromSemester(semester: string) {
  const m = semester.match(/\d+/);
  const num = m ? parseInt(m[0], 10) : 5;
  if (num <= 2) return "I Yr";
  if (num <= 4) return "II Yr";
  if (num <= 6) return "III Yr";
  return "IV Yr";
}

function sectionLabelFor(semester: string, section: string) {
  const year = yearFromSemester(semester);
  const letter = section.replace(/Section\s*/i, "").trim();
  return `${year} / ${letter}`;
}

function seededInt(seed: string, min: number, max: number) {
  // simple deterministic integer from seed
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 16777619) >>> 0;
  }
  return min + (h % (max - min + 1));
}

function makeSyntheticSectionRow(batch: string, semester: string, section: string): SectionRow {
  const label = sectionLabelFor(semester, section);
  const seed = `${batch}|${semester}|${section}`;
  const students = seededInt(seed + ":students", 40, 64);
  const passUni = seededInt(seed + ":puni", Math.max(1, Math.floor(students * 0.78)), students);
  const passCIA1 = Math.max(1, Math.min(students, passUni - seededInt(seed + ":adj1", 0, 3)));
  const passCIA2 = Math.max(1, Math.min(students, passUni - seededInt(seed + ":adj2", 0, 2)));
  const avgCgpa = parseFloat((6.8 + (seededInt(seed + ":cgpa", 0, 170) / 100)).toFixed(2));
  const avgCIA1 = parseFloat((28 + (seededInt(seed + ":a1", 0, 22) / 1)).toFixed(1));
  const avgCIA2 = parseFloat((30 + (seededInt(seed + ":a2", 0, 20) / 1)).toFixed(1));
  const arrears = seededInt(seed + ":arrears", 0, 8);

  // infer a batch label for the row (year text) and section short name
  const year = yearFromSemester(semester);
  return {
    label,
    batch,
    year,
    semester,
    section,
    students,
    passedUniversity: passUni,
    failedUniversity: Math.max(0, students - passUni),
    passedCIA1: passCIA1,
    failedCIA1: Math.max(0, students - passCIA1),
    passedCIA2: passCIA2,
    failedCIA2: Math.max(0, students - passCIA2),
    avgCgpa,
    avgCIA1,
    avgCIA2,
    arrears,
  } as SectionRow;
}

const HIGH_CGPA = [
  { rank: 1, name: "Aarav Menon",      roll: "21AD101", yearSection: "III Yr / A", cgpa: 9.42 },
  { rank: 2, name: "Priya Dharshini",  roll: "21AD033", yearSection: "III Yr / B", cgpa: 9.18 },
  { rank: 3, name: "Sneha Ramanathan", roll: "22AD044", yearSection: "III Yr / C", cgpa: 9.05 },
  { rank: 4, name: "Aravind Kumar",    roll: "23AD012", yearSection: "III Yr / D", cgpa: 8.94 },
  { rank: 5, name: "Divya Bharathi",   roll: "22AD066", yearSection: "II Yr / A",  cgpa: 8.87 },
  { rank: 6, name: "Mohammed Irfan",   roll: "21AD107", yearSection: "III Yr / A", cgpa: 8.76 },
  { rank: 7, name: "Karthik Raja",     roll: "23AD019", yearSection: "I Yr / A",   cgpa: 8.65 },
  { rank: 8, name: "Nithya Shree",     roll: "22AD081", yearSection: "II Yr / B",  cgpa: 8.54 },
];

function Results() {
  const [examType,    setExamType]    = useState(EXAM_TYPES[0]);
  const [batch,       setBatch]       = useState(BATCHES[0]);
  const [semester,    setSemester]    = useState(SEMESTERS[4]);
  const [section,     setSection]     = useState(SECTIONS[0]);
  const [search,      setSearch]      = useState("");
  const [tab,         setTab]         = useState(0);
  const [topperView,  setTopperView]  = useState<"Subject-wise Topper" | "Department-wise Topper" | "Overall High CGPA">("Subject-wise Topper");
  const [drillSection, setDrillSection] = useState<string | null>(null);

  const _matched = ALL_SECTIONS.filter(r =>
    r.batch === batch &&
    r.semester === semester &&
    (section === "All Sections" || r.section === section));

  let filteredSections: SectionRow[] = _matched;
  if (filteredSections.length === 0) {
    // No pre-seeded rows available for this batch/semester/section — synthesize
    const sectionCandidates = section === "All Sections" ? SECTIONS.filter(s => s !== "All Sections") : [section];
    filteredSections = sectionCandidates.map(sec => makeSyntheticSectionRow(batch, semester, sec));
  }

  const filteredCourses = ALL_COURSES.filter(r => {
    if (r[3] !== semester) return false;
    const q = search.toLowerCase();
    return !q || (r[0] as string).toLowerCase().includes(q) || (r[1] as string).toLowerCase().includes(q);
  });

  const totalStudents = filteredSections.reduce((s, r) => s + r.students, 0);
  const totalPassed = filteredSections.reduce((s, r) => s + (
    examType === "University" ? r.passedUniversity : examType === "CIA 1" ? r.passedCIA1 : r.passedCIA2
  ), 0);
  const totalFailed = filteredSections.reduce((s, r) => s + (
    examType === "University" ? r.failedUniversity : examType === "CIA 1" ? r.failedCIA1 : r.failedCIA2
  ), 0);
  const totalArrears = filteredSections.reduce((s, r) => s + r.arrears, 0);
  const passPercent = totalStudents > 0 ? ((totalPassed / totalStudents) * 100).toFixed(1) : "—";
  const avgValue = filteredSections.length > 0
    ? (examType === "University"
      ? (filteredSections.reduce((s, r) => s + r.avgCgpa, 0) / filteredSections.length).toFixed(2)
      : (filteredSections.reduce((s, r) => s + (examType === "CIA 1" ? r.avgCIA1 : r.avgCIA2), 0) / filteredSections.length).toFixed(2))
    : "—";

  const isCIA = examType === "CIA 1" || examType === "CIA 2";

  if (drillSection) {
    return <SectionDetail section={drillSection} semester={semester} examType={examType} batch={batch} onBack={() => setDrillSection(null)} />;
  }

  return (
    <>
      <PageHeader title="Department Results" description="Artificial Intelligence & Data Science" />

      {/* Filters */}
      <Card className="mb-4" bodyClassName="p-0">
        <Toolbar
          searchPlaceholder="Search course code or title…"
          search={search}
          onSearch={setSearch}
          filters={[
            { label: "Batch",     value: batch,     options: BATCHES,    onChange: setBatch },
            { label: "Semester",  value: semester,  options: SEMESTERS,  onChange: setSemester },
            { label: "Section",   value: section,   options: SECTIONS,   onChange: setSection },
            { label: "Exam Type", value: examType,  options: EXAM_TYPES, onChange: setExamType },
          ]}
        />
      </Card>

      {/* ── Stats + tabs (always visible) ── */}
      <>
          {/* Stats row */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatCard label="Overall Pass %" value={`${passPercent}%`} meta={`${semester} · AI & DS`} emphasis icon={Award} />
            <StatCard label={examType === "University" ? "Avg. CGPA" : `Avg. ${examType}`} value={avgValue} meta={semester} />
            <StatCard label="Total Students" value={totalStudents} meta={semester} />
            <StatCard label="Overall Arrear Count" value={totalArrears} meta="Pending arrears" />
          </div>

          {/* Detached tab buttons */}
          <div className="mb-4 mt-5 flex items-center gap-2">
            {(["Section Comparison", "Coursewise Result", "Toppers"] as const).map((label, i) => (
              <button
                key={label}
                onClick={() => setTab(i)}
                className={[
                  "rounded-lg px-4 py-2 text-[13px] font-medium transition-all duration-150",
                  tab === i
                    ? "bg-blue-600 text-white shadow-sm"
                    : "border border-border bg-surface text-foreground hover:bg-muted",
                ].join(" ")}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <Card bodyClassName="p-0">
            {/* Section Comparison */}
            {tab === 0 && (
              <Table
                columns={["Section", "Students", "Passed", "Failed", "Pass %", "Avg.", "Arrears"]}
                rows={filteredSections.map(r => {
                  const passed = examType === "University" ? r.passedUniversity : examType === "CIA 1" ? r.passedCIA1 : r.passedCIA2;
                  const failed = examType === "University" ? r.failedUniversity : examType === "CIA 1" ? r.failedCIA1 : r.failedCIA2;
                  const avg = examType === "University" ? r.avgCgpa : examType === "CIA 1" ? r.avgCIA1 : r.avgCIA2;
                  return [
                    <button
                      onClick={() => setDrillSection(r.label)}
                      className="font-medium text-blue-600 hover:underline cursor-pointer"
                    >{r.label}</button>,
                    <span className="erp-num">{r.students}</span>,
                    <span className="erp-num">{passed}</span>,
                    <span className="erp-num">{failed}</span>,
                    <span className="erp-num font-semibold text-primary">{((passed / r.students) * 100).toFixed(1)}%</span>,
                    <span className="erp-num">{avg}</span>,
                    <span className="erp-num font-semibold text-amber-600">{r.arrears}</span>,
                  ];
                })}
                emptyMessage="No section data available."
              />
            )}

            {/* Coursewise Result */}
            {tab === 1 && (
              <Table
                columns={["Course Code", "Course Title", "Appeared", "Passed", "Failed", "Pass %", "Avg. Marks"]}
                rows={COURSEWISE.map(r => [
                  <span className="erp-num font-semibold text-primary">{r.code}</span>,
                  <span className="font-medium">{r.title}</span>,
                  <span className="erp-num">{r.appeared}</span>,
                  <span className="erp-num">{r.passed}</span>,
                  <span className="erp-num">{r.failed}</span>,
                  <span className="erp-num font-semibold">{r.passPercent}%</span>,
                  <span className="erp-num">{r.avgMarks}</span>,
                ])}
                emptyMessage="No course data available."
              />
            )}

            {/* Toppers */}
            {tab === 2 && (
              <div className="p-4">
                <div className="mb-4">
                  <select
                    value={topperView}
                    onChange={e => setTopperView(e.target.value as typeof topperView)}
                    className="h-9 rounded-sm border border-input bg-surface px-3 text-[13px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                  >
                    <option>Subject-wise Topper</option>
                    <option>Department-wise Topper</option>
                    <option>Overall High CGPA</option>
                  </select>
                </div>

                {topperView === "Subject-wise Topper" && (
                  <div className="overflow-hidden rounded-xl border border-[#E5E7EB]">
                    <table className="w-full border-collapse text-[13px]">
                      <thead>
                        <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                          {["Subject Name", "Subject Code", "Topper Name", "Roll No", "Marks / Grade"].map(h => (
                            <th key={h} className="px-4 py-3 text-left text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {SUBJECT_TOPPERS.map((r, i) => (
                          <tr key={i} className="border-b border-[#F3F4F6] last:border-0 hover:bg-[#F8FAFC]">
                            <td className="px-4 py-3 font-medium">{r.subject}</td>
                            <td className="px-4 py-3 font-mono text-[12px] text-muted-foreground">{r.code}</td>
                            <td className="px-4 py-3 font-medium">{r.name}</td>
                            <td className="px-4 py-3 font-mono text-[12px] text-muted-foreground">{r.roll}</td>
                            <td className="px-4 py-3">
                              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11.5px] font-semibold text-blue-700">{r.marks}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {topperView === "Department-wise Topper" && (
                  <div className="overflow-hidden rounded-xl border border-[#E5E7EB]">
                    <table className="w-full border-collapse text-[13px]">
                      <thead>
                        <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                          {["Department", "Topper Name", "Roll No", "CGPA"].map(h => (
                            <th key={h} className="px-4 py-3 text-left text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {DEPT_TOPPERS.map((r, i) => (
                          <tr key={i} className="border-b border-[#F3F4F6] last:border-0 hover:bg-[#F8FAFC]">
                            <td className="px-4 py-3 font-medium">{r.dept}</td>
                            <td className="px-4 py-3 font-medium">{r.name}</td>
                            <td className="px-4 py-3 font-mono text-[12px] text-muted-foreground">{r.roll}</td>
                            <td className="px-4 py-3">
                              <span className="erp-num font-bold text-primary">{r.cgpa}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {topperView === "Overall High CGPA" && (
                  <div className="overflow-hidden rounded-xl border border-[#E5E7EB]">
                    <table className="w-full border-collapse text-[13px]">
                      <thead>
                        <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                          {["Rank", "Student Name", "Roll No", "Year / Section", "CGPA"].map(h => (
                            <th key={h} className="px-4 py-3 text-left text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {HIGH_CGPA.map((r, i) => (
                          <tr key={i} className="border-b border-[#F3F4F6] last:border-0 hover:bg-[#F8FAFC]">
                            <td className="px-4 py-3">
                              <span className={`inline-flex size-6 items-center justify-center rounded-full text-[11px] font-bold ${
                                i === 0 ? "bg-yellow-100 text-yellow-700" :
                                i === 1 ? "bg-gray-100 text-gray-600" :
                                i === 2 ? "bg-orange-100 text-orange-600" :
                                "bg-muted text-muted-foreground"
                              }`}>{r.rank}</span>
                            </td>
                            <td className="px-4 py-3 font-medium">{r.name}</td>
                            <td className="px-4 py-3 font-mono text-[12px] text-muted-foreground">{r.roll}</td>
                            <td className="px-4 py-3 text-muted-foreground">{r.yearSection}</td>
                            <td className="px-4 py-3">
                              <span className="erp-num font-bold text-primary">{r.cgpa}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </Card>
      </>

      {/* CIA results table removed per request */}
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import React, { useState, useMemo } from "react";
import {
  Button,
  Card,
  PageHeader,
  StatusBadge,
  Table,
  Toolbar,
} from "@/components/erp/ui";
import { toast } from "@/components/erp/toast";

export const Route = createFileRoute("/appraisal")({
  head: () => ({
    meta: [{ title: "Appraisal Approval · AI & DS Department ERP" }],
  }),
  component: Appraisal,
});

type Status = "Pending" | "Approved" | "Rejected" | "Need Revision";

interface AppraisalReq {
  id: string; faculty: string; empId: string; category: string;
  claim: string; points: number; status: Status;
  claimText: string; docs: string[];
}

const SEED: AppraisalReq[] = [
  { id: "APR-771", faculty: "Dr. V. Ramesh",   empId: "AD1101", category: "Patent",         claim: "Published patent — federated learning",       points: 8, status: "Pending",  claimText: "Granted Indian patent 'A federated learning framework for privacy-preserving clinical inference' — application 202641008921, granted 22 Jul 2026.", docs: ["patent-grant-certificate.pdf", "inventor-declaration.pdf"] },
  { id: "APR-770", faculty: "Dr. S. Priya",    empId: "AD1042", category: "Research Paper",  claim: "Scopus indexed journal (Q2)",                  points: 5, status: "Pending",  claimText: "Research paper published in Scopus Q2 journal on transformer-based anomaly detection.", docs: ["journal-acceptance.pdf", "publication-proof.pdf"] },
  { id: "APR-769", faculty: "Dr. K. Anitha",   empId: "AD1126", category: "Certification",  claim: "AWS ML Specialty",                             points: 2, status: "Pending",  claimText: "AWS Certified Machine Learning Specialty certification obtained on 15 Jul 2026.", docs: ["aws-certificate.pdf"] },
  { id: "APR-768", faculty: "Ms. B. Lavanya",  empId: "AD1153", category: "Conference",     claim: "IEEE ICCCI 2026 — presented",                  points: 3, status: "Pending",  claimText: "Paper presented at IEEE ICCCI 2026 held at NIT Trichy.", docs: ["conference-paper.pdf", "presentation-proof.pdf"] },
  { id: "APR-767", faculty: "Dr. P. Gowtham",  empId: "AD1168", category: "Book Chapter",   claim: "Springer LNCS chapter",                        points: 4, status: "Approved", claimText: "Book chapter published in Springer LNCS series on explainable AI.", docs: ["book-chapter.pdf"] },
  { id: "APR-766", faculty: "Mr. R. Dinesh",   empId: "AD1147", category: "FDP",            claim: "One week FDP on Vision Transformers",          points: 2, status: "Approved", claimText: "Completed one-week FDP on Vision Transformers conducted by IIT Bombay.", docs: ["fdp-certificate.pdf"] },
  { id: "APR-765", faculty: "Ms. S. Divya",    empId: "AD1174", category: "Workshop",       claim: "Workshop coordinator — Data Storytelling",     points: 2, status: "Need Revision", claimText: "Coordinated a two-day workshop on Data Storytelling. Documents need institution letterhead.", docs: ["workshop-report.pdf"] },
  { id: "APR-764", faculty: "Dr. N. Bharathi", empId: "AD1192", category: "Achievement",    claim: "Best paper award, ICDMAI",                     points: 3, status: "Approved", claimText: "Best paper award received at ICDMAI 2026 international conference.", docs: ["award-certificate.pdf"] },
];

/* ── Appraisal detail payload (one per faculty submission) ── */
interface AppraisalDetail {
  subjects: { code: string; name: string; semester: string; academicYear: string }[];
  projects: { title: string; members: string[]; tech: string; description: string }[];
  mentorship: { students: string[]; outcomes: string };
  courses: { name: string; platform: string; completionDate: string; certificate?: string }[];
  publications: { title: string; journal: string; date: string }[];
  achievements: { category: "Award" | "Workshop" | "Other"; title: string; details: string }[];
}

const DETAIL_MAP: Record<string, AppraisalDetail> = {
  "APR-771": {
    subjects: [{ code: "U23AD501", name: "Deep Learning", semester: "Semester 5", academicYear: "2025 – 2026" }],
    projects: [{ title: "Privacy-Preserving Clinical Inference System", members: ["Aarav Menon", "Priya Dharshini", "Mohammed Irfan"], tech: "Python, TensorFlow, Flower (Federated Learning)", description: "A federated learning system enabling hospitals to collaboratively train ML models without sharing raw patient data." }],
    mentorship: { students: ["Aarav Menon (21AD101)", "Sneha Ramanathan (22AD044)"], outcomes: "Both students submitted final-year projects on time; Aarav's project was selected for inter-college presentation at Anna University." },
    courses: [{ name: "Federated Learning Specialization", platform: "Coursera", completionDate: "10 Jun 2026", certificate: "https://coursera.org/verify/abc123" }],
    publications: [{ title: "A Federated Learning Framework for Privacy-Preserving Clinical Inference", journal: "IEEE Transactions on Neural Networks and Learning Systems (Q1)", date: "22 Jul 2026" }],
    achievements: [{ category: "Award", title: "Best Researcher Award – AI & DS Dept", details: "Awarded by the institution for outstanding research contribution in the academic year 2025–2026." }],
  },
  "APR-770": {
    subjects: [{ code: "U23AD502", name: "Big Data Analytics", semester: "Semester 5", academicYear: "2025 – 2026" }],
    projects: [{ title: "Real-Time Anomaly Detection Dashboard", members: ["Karthik Raja", "Divya Bharathi"], tech: "Apache Kafka, Spark, React", description: "Streaming pipeline that detects anomalies in IoT sensor data and visualises alerts on a live dashboard." }],
    mentorship: { students: ["Karthik Raja (23AD019)", "Divya Bharathi (22AD066)"], outcomes: "Project demonstrated at department symposium; received best project award in the data engineering track." },
    courses: [{ name: "Big Data Specialization", platform: "NPTEL", completionDate: "15 May 2026" }],
    publications: [{ title: "Transformer-Based Anomaly Detection in High-Dimensional Time Series", journal: "Scopus Q2 – Journal of Big Data (Springer)", date: "18 Jun 2026" }],
    achievements: [{ category: "Workshop", title: "Workshop on Data Engineering – IIT Madras", details: "Attended a 3-day intensive workshop on modern data engineering practices including dbt, Airflow, and Iceberg." }],
  },
};

const DEFAULT_DETAIL: AppraisalDetail = {
  subjects: [{ code: "U23AD601", name: "Natural Language Processing", semester: "Semester 6", academicYear: "2025 – 2026" }],
  projects: [{ title: "Sentiment Analysis for Student Feedback", members: ["Nithya Shree", "Vishal Anand"], tech: "Python, HuggingFace Transformers, FastAPI", description: "An NLP pipeline that classifies student feedback into sentiment categories and generates actionable insights for faculty." }],
  mentorship: { students: ["Nithya Shree (22AD081)", "Vishal Anand (23AD055)"], outcomes: "Students presented at the department project expo; feedback tool adopted by the department for internal use." },
  courses: [{ name: "Natural Language Processing with Classification and Vector Spaces", platform: "Coursera (DeepLearning.AI)", completionDate: "20 Apr 2026", certificate: "https://coursera.org/verify/xyz789" }],
  publications: [{ title: "Aspect-Based Sentiment Analysis for Educational Feedback Systems", journal: "International Journal of Intelligent Systems (Wiley, Q2)", date: "05 Jul 2026" }],
  achievements: [{ category: "Workshop", title: "FDP on Generative AI – NIT Trichy", details: "Completed a 5-day Faculty Development Programme on Generative AI and Large Language Models." }],
};

/* ── Section heading helper ── */
function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-3">
      <p className="text-[10.5px] font-bold uppercase tracking-widest text-muted-foreground">{title}</p>
      <div className="mt-1.5 h-px bg-[#E5E7EB]" />
    </div>
  );
}

/* ── KV row helper ── */
function KV({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
      <span className="w-36 shrink-0 text-[11.5px] text-muted-foreground">{label}</span>
      <span className="text-[12.5px] font-medium text-foreground">{value}</span>
    </div>
  );
}

function statusTone(s: Status) {
  if (s === "Approved")      return "approved" as const;
  if (s === "Pending")       return "pending"  as const;
  if (s === "Rejected")      return "rejected" as const;
  return "info" as const;
}

function Appraisal() {
  const [requests, setRequests]           = useState<AppraisalReq[]>(SEED);
  const [activeTab, setActiveTab]         = useState(0);
  const [search, setSearch]               = useState("");
  const [modalId, setModalId]             = useState<string | null>(null);
  const [historyFilter, setHistoryFilter] = useState("All");

  const modal   = requests.find((r) => r.id === modalId) ?? null;
  const pending = useMemo(() => requests.filter((r) => r.status === "Pending"), [requests]);
  const history = useMemo(() => requests.filter((r) => r.status !== "Pending"), [requests]);

  const filteredPending = useMemo(() => {
    if (!search.trim()) return pending;
    const q = search.toLowerCase();
    return pending.filter((r) => r.faculty.toLowerCase().includes(q) || r.category.toLowerCase().includes(q));
  }, [pending, search]);

  const filteredHistory = useMemo(() => {
    let list = history;
    if (historyFilter !== "All") list = list.filter((r) => r.status === historyFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((r) => r.faculty.toLowerCase().includes(q) || r.category.toLowerCase().includes(q));
    }
    return list;
  }, [history, historyFilter, search]);

  function updateStatus(id: string, status: Status) {
    setRequests((prev) => prev.map((r) => r.id === id ? { ...r, status } : r));
  }

  function handleApprove() {
    if (!modal) return;
    updateStatus(modal.id, "Approved");
    toast("success", "Approved", `${modal.id} for ${modal.faculty} approved.`);
    setModalId(null);
  }

  function handleReject() {
    if (!modal) return;
    updateStatus(modal.id, "Rejected");
    toast("info", "Rejected", `${modal.id} rejected.`);
    setModalId(null);
  }

  return (
    <>
      <PageHeader title="Appraisal Approval" />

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
            <Toolbar searchPlaceholder="Search faculty or claim type…" search={search} onSearch={setSearch} />
            <Table
              columns={["Emp ID", "Faculty", ""]}
              emptyMessage="No pending appraisal claims."
              rows={filteredPending.map((r) => [
                <span className="erp-num text-muted-foreground">{r.empId}</span>,
                <span className="font-medium">{r.faculty}</span>,
                <div className="flex justify-end">
                  <Button variant="secondary" size="sm" onClick={() => setModalId(r.id)}>Verify</Button>
                </div>,
              ])}
            />
          </>
        )}

        {activeTab === 1 && (
          <>
            <Toolbar
              searchPlaceholder="Search faculty or claim type…"
              search={search} onSearch={setSearch}
              filters={[{ label: "Status", value: historyFilter, options: ["All", "Approved", "Rejected", "Need Revision"], onChange: setHistoryFilter }]}
            />
            <Table
              columns={["Emp ID", "Faculty", "Status"]}
              emptyMessage="No actioned appraisal claims yet."
              rows={filteredHistory.map((r) => [
                <span className="erp-num text-muted-foreground">{r.empId}</span>,
                <span className="font-medium">{r.faculty}</span>,
                <StatusBadge tone={statusTone(r.status)}>{r.status}</StatusBadge>,
              ])}
            />
          </>
        )}
      </Card>

      {modal && (() => {
        const detail = DETAIL_MAP[modal.id] ?? DEFAULT_DETAIL;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4">
            <div className="flex w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-border bg-white shadow-xl" style={{ maxHeight: "90vh" }}>

              {/* ── Fixed Header ── */}
              <div className="flex shrink-0 items-start justify-between border-b border-border px-5 py-4">
                <div>
                  <p className="text-[14.5px] font-semibold">{modal.faculty}</p>
                  <p className="mt-0.5 text-[11.5px] text-muted-foreground">{modal.empId} · AI &amp; Data Science</p>
                </div>
                <button onClick={() => setModalId(null)} className="ml-4 flex size-7 shrink-0 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100">
                  <X className="size-4" strokeWidth={2} />
                </button>
              </div>

              {/* ── Scrollable Body ── */}
              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">

                {/* Section 1: Subject Handling */}
                <div>
                  <SectionHeading title="Subject Handling" />
                  <div className="overflow-hidden rounded-lg border border-[#E5E7EB]">
                    <table className="w-full border-collapse text-[12.5px]">
                      <thead>
                        <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                          {["Subject Code", "Subject Name", "Semester", "Academic Year"].map(h => (
                            <th key={h} className="px-3.5 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wide text-muted-foreground whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {detail.subjects.map((s, i) => (
                          <tr key={i} className="border-b border-[#F3F4F6] last:border-0">
                            <td className="px-3.5 py-2.5 font-mono text-[11.5px] text-muted-foreground">{s.code}</td>
                            <td className="px-3.5 py-2.5 font-medium">{s.name}</td>
                            <td className="px-3.5 py-2.5">{s.semester}</td>
                            <td className="px-3.5 py-2.5">{s.academicYear}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Section 2: Student Projects */}
                <div>
                  <SectionHeading title="Student Projects" />
                  <div className="space-y-3">
                    {detail.projects.map((p, i) => (
                      <div key={i} className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3 space-y-2">
                        <KV label="Project Title"   value={p.title} />
                        <KV label="Team Members"    value={p.members.join(", ")} />
                        <KV label="Technology Used" value={p.tech} />
                        <KV label="Description"     value={<span className="leading-relaxed text-muted-foreground font-normal">{p.description}</span>} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 3: Faculty Mentorship */}
                <div>
                  <SectionHeading title="Faculty Mentorship" />
                  <div className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3 space-y-2">
                    <KV label="Students Mentored" value={detail.mentorship.students.join(", ")} />
                    <KV label="Project Outcomes"  value={<span className="leading-relaxed text-muted-foreground font-normal">{detail.mentorship.outcomes}</span>} />
                  </div>
                </div>

                {/* Section 4: Online Courses */}
                <div>
                  <SectionHeading title="Online Courses" />
                  <div className="space-y-3">
                    {detail.courses.map((c, i) => (
                      <div key={i} className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3 space-y-2">
                        <KV label="Course Name"      value={c.name} />
                        <KV label="Platform"         value={c.platform} />
                        <KV label="Completion Date"  value={c.completionDate} />
                        {c.certificate && (
                          <KV label="Certificate" value={
                            <a href={c.certificate} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline break-all">{c.certificate}</a>
                          } />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 5: Research Publication */}
                <div>
                  <SectionHeading title="Research Publication" />
                  <div className="space-y-3">
                    {detail.publications.map((p, i) => (
                      <div key={i} className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3 space-y-2">
                        <KV label="Paper Title"         value={p.title} />
                        <KV label="Journal / Conference" value={p.journal} />
                        <KV label="Publication Date"    value={p.date} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 6: Additional Achievements */}
                <div>
                  <SectionHeading title="Additional Achievements" />
                  <div className="space-y-3">
                    {detail.achievements.map((a, i) => (
                      <div key={i} className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className={`rounded-sm px-2 py-0.5 text-[10.5px] font-semibold ${
                            a.category === "Award" ? "bg-yellow-100 text-yellow-700" : "bg-blue-50 text-blue-700"
                          }`}>{a.category}</span>
                          <span className="text-[12.5px] font-semibold text-foreground">{a.title}</span>
                        </div>
                        <KV label="Details" value={<span className="leading-relaxed text-muted-foreground font-normal">{a.details}</span>} />
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* ── Fixed Footer ── */}
              <div className="flex shrink-0 gap-2 border-t border-border px-5 py-4">
                <Button variant="primary" icon={Check} className="flex-1" onClick={handleApprove}>Approve</Button>
                <Button
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-sm border border-red-300 bg-white px-3.5 text-[13px] font-medium text-red-600 transition-colors hover:bg-red-50 h-9"
                  onClick={handleReject}
                >Reject</Button>
              </div>

            </div>
          </div>
        );
      })()}
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Eye, X, User } from "lucide-react";
import { useState, useMemo } from "react";
import { PageHeader, SearchInput, Select } from "@/components/erp/ui";

export const Route = createFileRoute("/student-management")({
  head: () => ({ meta: [{ title: "Student Management · AI & DS Department ERP" }] }),
  component: StudentManagement,
});

interface Student {
  id: string; name: string; email: string; rollNo: string;
  dob: string; blood: string; contact: string; address: string; aadhaar: string;
  course: string; year: string; dept: string; semester: string;
  advisor: string; admissionDate: string; section: string;
  attendance: number; cgpa: number; status: "Active" | "Inactive" | "Graduated";
  hostel: string; room: string; warden: string;
  fatherName: string; fatherContact: string;
  motherName: string; motherContact: string;
  emergency: string;
}

const STUDENTS: Student[] = [
  { id: "S1", name: "Aravind Kumar S",   email: "aravind.23ad012@kongu.edu",  rollNo: "23AD012", dob: "12 Mar 2005", blood: "O+",  contact: "98401 11234", address: "14, Gandhi Nagar, Erode", aadhaar: "XXXX-XXXX-4321", course: "B.E. AI & DS", year: "III", dept: "AI & DS", semester: "6", advisor: "Dr. V. Ramesh",  admissionDate: "01 Aug 2023", section: "A", attendance: 91, cgpa: 8.4, status: "Active",    hostel: "Bharathi Hostel", room: "B-204", warden: "98401 55678", fatherName: "Suresh Kumar",  fatherContact: "98401 22345", motherName: "Kavitha S",    motherContact: "98401 33456", emergency: "98401 22345" },
  { id: "S2", name: "Divya Bharathi M",  email: "divya.24ad066@kongu.edu",    rollNo: "24AD066", dob: "05 Jul 2006", blood: "A+",  contact: "98401 22345", address: "7, Anna Street, Tiruppur", aadhaar: "XXXX-XXXX-8765", course: "B.E. AI & DS", year: "II",  dept: "AI & DS", semester: "4", advisor: "Ms. S. Divya",  admissionDate: "01 Aug 2024", section: "A", attendance: 96, cgpa: 9.1, status: "Active",    hostel: "Saraswathi Hostel", room: "C-112", warden: "98401 66789", fatherName: "Murugan M",     fatherContact: "98401 44567", motherName: "Selvi M",      motherContact: "98401 55678", emergency: "98401 44567" },
  { id: "S3", name: "Mohammed Irfan",    email: "irfan.22ad107@kongu.edu",    rollNo: "22AD107", dob: "20 Nov 2004", blood: "B+",  contact: "98401 33456", address: "22, Mosque Road, Coimbatore", aadhaar: "XXXX-XXXX-2109", course: "B.E. AI & DS", year: "IV", dept: "AI & DS", semester: "8", advisor: "Dr. P. Gowtham", admissionDate: "01 Aug 2022", section: "A", attendance: 88, cgpa: 7.9, status: "Active",    hostel: "—",               room: "—",     warden: "—",           fatherName: "Abdul Irfan",   fatherContact: "98401 66789", motherName: "Fathima I",    motherContact: "98401 77890", emergency: "98401 66789" },
  { id: "S4", name: "Nithya Shree V",    email: "nithya.24ad081@kongu.edu",   rollNo: "24AD081", dob: "14 Feb 2006", blood: "AB+", contact: "98401 44567", address: "3, Lake View, Salem",      aadhaar: "XXXX-XXXX-5543", course: "B.E. AI & DS", year: "II",  dept: "AI & DS", semester: "4", advisor: "Ms. B. Lavanya", admissionDate: "01 Aug 2024", section: "B", attendance: 72, cgpa: 7.2, status: "Active",    hostel: "Bharathi Hostel", room: "B-310", warden: "98401 55678", fatherName: "Venkat V",      fatherContact: "98401 88901", motherName: "Priya V",      motherContact: "98401 99012", emergency: "98401 88901" },
  { id: "S5", name: "Karthik Raja P",    email: "karthik.25ad019@kongu.edu",  rollNo: "25AD019", dob: "30 Sep 2007", blood: "O-",  contact: "98401 55678", address: "9, Nehru Street, Karur",   aadhaar: "XXXX-XXXX-7712", course: "B.E. AI & DS", year: "I",   dept: "AI & DS", semester: "2", advisor: "Mr. T. Karthik", admissionDate: "01 Aug 2025", section: "A", attendance: 97, cgpa: 9.5, status: "Active",    hostel: "Vivekananda Hostel", room: "A-101", warden: "98401 44567", fatherName: "Raja P",       fatherContact: "98401 11223", motherName: "Meena P",      motherContact: "98401 22334", emergency: "98401 11223" },
  { id: "S6", name: "Sneha Ramanathan",  email: "sneha.23ad044@kongu.edu",    rollNo: "23AD044", dob: "08 Jan 2005", blood: "A-",  contact: "98401 66789", address: "18, Temple Road, Namakkal", aadhaar: "XXXX-XXXX-3398", course: "B.E. AI & DS", year: "III", dept: "AI & DS", semester: "6", advisor: "Ms. B. Lavanya", admissionDate: "01 Aug 2023", section: "B", attendance: 94, cgpa: 8.8, status: "Active",    hostel: "Saraswathi Hostel", room: "C-205", warden: "98401 66789", fatherName: "Ramanathan S",  fatherContact: "98401 33445", motherName: "Usha R",       motherContact: "98401 44556", emergency: "98401 33445" },
  { id: "S7", name: "Priya Dharshini K", email: "priya.21ad033@kongu.edu",    rollNo: "21AD033", dob: "22 Jun 2003", blood: "B-",  contact: "98401 77890", address: "5, Cross Street, Ooty",    aadhaar: "XXXX-XXXX-9901", course: "B.E. AI & DS", year: "IV", dept: "AI & DS", semester: "8", advisor: "Dr. V. Ramesh",  admissionDate: "01 Aug 2021", section: "B", attendance: 85, cgpa: 8.1, status: "Graduated", hostel: "—",               room: "—",     warden: "—",           fatherName: "Kannan K",      fatherContact: "98401 55667", motherName: "Dharshini K",  motherContact: "98401 66778", emergency: "98401 55667" },
  { id: "S8", name: "Rahul Senthil",     email: "rahul.24ad092@kongu.edu",    rollNo: "24AD092", dob: "17 Apr 2006", blood: "O+",  contact: "98401 88901", address: "11, Park Avenue, Madurai",  aadhaar: "XXXX-XXXX-6654", course: "B.E. AI & DS", year: "II",  dept: "AI & DS", semester: "4", advisor: "Mr. T. Karthik", admissionDate: "01 Aug 2024", section: "B", attendance: 79, cgpa: 7.6, status: "Inactive",  hostel: "Vivekananda Hostel", room: "A-215", warden: "98401 44567", fatherName: "Senthil R",     fatherContact: "98401 99012", motherName: "Lakshmi R",    motherContact: "98401 00123", emergency: "98401 99012" },
];

const PAGE_SIZE = 6;

function initials(name: string) {
  return name.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase();
}

function AttBadge({ v }: { v: number }) {
  return <span className="text-[13px] font-medium text-[#111827]">{v}%</span>;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-primary">{title}</p>
      <div className="divide-y divide-[#F3F4F6] rounded-xl border border-[#E5E7EB]">{children}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-2.5">
      <dt className="text-[12px] text-[#6B7280] shrink-0">{label}</dt>
      <dd className="text-right text-[12.5px] font-medium text-[#111827]">{value}</dd>
    </div>
  );
}

function AvatarBox({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex size-16 items-center justify-center rounded-xl border-2 border-dashed border-[#E5E7EB] bg-[#F9FAFB]">
        <User size={24} strokeWidth={1.5} className="text-[#D1D5DB]" />
      </div>
      <p className="text-[11px] text-[#9CA3AF]">{label}</p>
    </div>
  );
}

function Modal({ s, onClose }: { s: Student; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl" onClick={e => e.stopPropagation()}>
        {/* Fixed header */}
        <div className="flex shrink-0 items-center gap-4 border-b border-[#E5E7EB] bg-white px-6 py-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-[15px] font-bold text-white">
            {initials(s.name)}
          </div>
          <div>
            <p className="text-[15px] font-bold text-[#111827]">{s.name}</p>
            <p className="text-[12px] text-[#6B7280]">{s.rollNo} · {s.course} · Year {s.year}</p>
          </div>
          <button onClick={onClose} className="ml-auto flex size-8 items-center justify-center rounded-xl text-[#9CA3AF] hover:bg-[#F3F4F6]">
            <X size={16} strokeWidth={2} />
          </button>
        </div>
        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 py-5">
          {/* Photos row */}
          <div className="mb-5 flex gap-6">
            <AvatarBox label="Student Photo" />
            <AvatarBox label="Father's Photo" />
            <AvatarBox label="Mother's Photo" />
          </div>
          <Section title="Personal">
            <Row label="Full Name"       value={s.name} />
            <Row label="Roll Number"     value={s.rollNo} />
            <Row label="Date of Birth"   value={s.dob} />
            <Row label="Blood Group"     value={s.blood} />
            <Row label="Contact"         value={s.contact} />
            <Row label="Email"           value={s.email} />
            <Row label="Home Address"    value={s.address} />
            <Row label="Aadhaar / ID"    value={s.aadhaar} />
          </Section>
          <Section title="Academic">
            <Row label="Course"          value={s.course} />
            <Row label="Year of Study"   value={`Year ${s.year}`} />
            <Row label="Department"      value={s.dept} />
            <Row label="Semester"        value={s.semester} />
            <Row label="Dept. Advisor"   value={s.advisor} />
            <Row label="Admission Date"  value={s.admissionDate} />
            <Row label="Section"         value={s.section} />
          </Section>
          {s.hostel !== "—" && (
            <Section title="Hostel">
              <Row label="Hostel Name"     value={s.hostel} />
              <Row label="Room No."        value={s.room} />
              <Row label="Warden Contact"  value={s.warden} />
            </Section>
          )}
          <Section title="Parents / Guardian">
            <Row label="Father's Name"    value={s.fatherName} />
            <Row label="Father's Contact" value={s.fatherContact} />
            <Row label="Mother's Name"    value={s.motherName} />
            <Row label="Mother's Contact" value={s.motherContact} />
          </Section>
          <Section title="Emergency Contact">
            <Row label="Contact Number"   value={s.emergency} />
          </Section>
        </div>
      </div>
    </div>
  );
}

function StudentManagement() {
  const [search, setSearch]     = useState("");
  const [yearF, setYearF]       = useState("All years");
  const [sectionF, setSectionF] = useState("All sections");
  const [page, setPage]         = useState(1);
  const [selected, setSelected] = useState<Student | null>(null);

  const filtered = useMemo(() => {
    let list = STUDENTS;
    if (yearF !== "All years")       list = list.filter(s => s.year === yearF);
    if (sectionF !== "All sections") list = list.filter(s => s.section === sectionF);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(s => s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q));
    }
    return list;
  }, [search, yearF, sectionF]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const rows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE + 1;
  const end   = Math.min(page * PAGE_SIZE, filtered.length);

  return (
    <>
      <PageHeader title="Student Management" />

      {/* Toolbar */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <SearchInput placeholder="Search by name or roll number..." value={search} onChange={v => { setSearch(v); setPage(1); }} className="w-72" />
        <Select value={yearF}    options={["All years", "I", "II", "III", "IV"]}    onChange={v => { setYearF(v);    setPage(1); }} />
        <Select value={sectionF} options={["All sections", "A", "B", "C", "D"]}    onChange={v => { setSectionF(v); setPage(1); }} />
      </div>

      {/* Table card */}
      <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                {["Student", "Roll No.", "Attendance", "CGPA", "Status", ""].map(c => (
                  <th key={c} className="whitespace-nowrap px-5 py-3 text-left text-[11.5px] font-semibold uppercase tracking-wide text-[#6B7280]">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr><td colSpan={6} className="py-12 text-center text-[13px] text-[#9CA3AF]">No students match the current filters.</td></tr>
              ) : rows.map((s, i) => (
                <tr key={s.id} className={`border-b border-[#F3F4F6] transition-colors hover:bg-[#F8FAFC] ${i % 2 === 1 ? "bg-[#FAFAFA]" : "bg-white"}`}>
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-[#111827]">{s.name}</p>
                    <p className="text-[11.5px] text-[#6B7280]">{s.email}</p>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[12.5px] text-[#6B7280]">{s.rollNo}</td>
                  <td className="px-5 py-3.5"><AttBadge v={s.attendance} /></td>
                  <td className="px-5 py-3.5 font-semibold text-[#111827]">{s.cgpa}</td>
                  <td className="px-5 py-3.5 text-[12.5px] text-[#6B7280]">{s.status}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button onClick={() => setSelected(s)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-[12px] font-medium text-[#374151] transition-all hover:bg-[#F3F4F6]">
                      <Eye size={13} strokeWidth={2} /> View profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-[#E5E7EB] px-5 py-3">
          <p className="text-[12px] text-[#6B7280]">Showing {filtered.length === 0 ? 0 : start}–{end} of {filtered.length} students</p>
          <div className="flex items-center gap-1">
            <button disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="flex size-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-40 text-[13px]">‹</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} className={`flex size-8 items-center justify-center rounded-lg text-[13px] font-medium transition-all ${p === page ? "bg-primary text-white" : "border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F3F4F6]"}`}>{p}</button>
            ))}
            <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} className="flex size-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-40 text-[13px]">›</button>
          </div>
        </div>
      </div>

      {selected && <Modal s={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

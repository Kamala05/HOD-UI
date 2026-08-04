import { createFileRoute } from "@tanstack/react-router";
import { Eye, X, User } from "lucide-react";
import { useState, useMemo } from "react";
import { PageHeader, SearchInput, Select } from "@/components/erp/ui";

export const Route = createFileRoute("/faculty-management")({
  head: () => ({ meta: [{ title: "Faculty Management · AI & DS Department ERP" }] }),
  component: FacultyManagement,
});

interface Faculty {
  id: string; name: string; email: string; empId: string;
  dob: string; blood: string; contact: string; address: string; aadhaar: string;
  designation: string; dept: string; joined: string; qualification: string;
  specialization: string; reportingTo: string; empType: string;
  subjects: string; classes: string; workload: string;
  committees: string; advisorRole: string;
  experience: number; status: "Active" | "On Leave" | "Retired";
  emergency: string;
}

const FACULTY: Faculty[] = [
  { id: "F1", name: "Dr. R. Saravanan",  email: "saravanan@kongu.edu",  empId: "AD1001", dob: "14 Mar 1978", blood: "O+",  contact: "98401 10001", address: "12, Lotus Nagar, Erode",       aadhaar: "XXXX-XXXX-1001", designation: "Professor & HoD",      dept: "AI & DS", joined: "01 Jun 2005", qualification: "Ph.D",   specialization: "Machine Learning",      reportingTo: "Principal",        empType: "Permanent", subjects: "AI, Deep Learning",          classes: "IV A, IV B",    workload: "16 hrs/week", committees: "NBA, IQAC",          advisorRole: "HoD",              experience: 19, status: "Active",   emergency: "98401 10002" },
  { id: "F2", name: "Dr. V. Ramesh",     email: "ramesh@kongu.edu",     empId: "AD1101", dob: "22 Jul 1980", blood: "A+",  contact: "98401 10101", address: "5, Rose Street, Tiruppur",    aadhaar: "XXXX-XXXX-1101", designation: "Associate Professor",   dept: "AI & DS", joined: "15 Aug 2008", qualification: "Ph.D",   specialization: "Computer Vision",       reportingTo: "Dr. R. Saravanan", empType: "Permanent", subjects: "CV, Image Processing",       classes: "III A",         workload: "18 hrs/week", committees: "Placement Cell",     advisorRole: "Class Advisor III A", experience: 16, status: "Active",   emergency: "98401 10102" },
  { id: "F3", name: "Ms. S. Divya",      email: "divya@kongu.edu",      empId: "AD1174", dob: "09 Feb 1990", blood: "B+",  contact: "98401 10174", address: "8, Jasmine Ave, Salem",       aadhaar: "XXXX-XXXX-1174", designation: "Assistant Professor",   dept: "AI & DS", joined: "01 Jul 2015", qualification: "M.Tech", specialization: "NLP",                   reportingTo: "Dr. V. Ramesh",    empType: "Permanent", subjects: "NLP, Python",                classes: "II A, II B",    workload: "20 hrs/week", committees: "Women's Cell",       advisorRole: "Class Advisor II A",  experience: 9,  status: "Active",   emergency: "98401 10175" },
  { id: "F4", name: "Mr. T. Karthik",    email: "karthik@kongu.edu",    empId: "AD1189", dob: "30 Oct 1988", blood: "O-",  contact: "98401 10189", address: "3, Mango Lane, Karur",        aadhaar: "XXXX-XXXX-1189", designation: "Assistant Professor",   dept: "AI & DS", joined: "10 Jan 2016", qualification: "M.E.",   specialization: "Data Science",          reportingTo: "Dr. V. Ramesh",    empType: "Permanent", subjects: "DS, Statistics",             classes: "I A, I B",      workload: "20 hrs/week", committees: "Sports Committee",   advisorRole: "Class Advisor I A",   experience: 8,  status: "Active",   emergency: "98401 10190" },
  { id: "F5", name: "Dr. M. Kalpana",    email: "kalpana@kongu.edu",    empId: "AD1088", dob: "17 May 1982", blood: "AB+", contact: "98401 10088", address: "21, Tulip Road, Coimbatore",  aadhaar: "XXXX-XXXX-1088", designation: "Associate Professor",   dept: "AI & DS", joined: "05 Mar 2010", qualification: "Ph.D",   specialization: "IoT & Embedded AI",     reportingTo: "Dr. R. Saravanan", empType: "Permanent", subjects: "IoT, Embedded Systems",      classes: "III B",         workload: "18 hrs/week", committees: "Research Committee", advisorRole: "Class Advisor III B", experience: 14, status: "On Leave", emergency: "98401 10089" },
  { id: "F6", name: "Ms. B. Lavanya",    email: "lavanya@kongu.edu",    empId: "AD1210", dob: "25 Aug 1992", blood: "A-",  contact: "98401 10210", address: "6, Orchid Street, Namakkal",  aadhaar: "XXXX-XXXX-1210", designation: "Assistant Professor",   dept: "AI & DS", joined: "20 Jun 2018", qualification: "M.Tech", specialization: "Cloud Computing",       reportingTo: "Dr. V. Ramesh",    empType: "Permanent", subjects: "Cloud, DevOps",              classes: "II B",          workload: "20 hrs/week", committees: "Anti-Ragging",       advisorRole: "Class Advisor II B",  experience: 6,  status: "Active",   emergency: "98401 10211" },
  { id: "F7", name: "Dr. P. Gowtham",    email: "gowtham@kongu.edu",    empId: "AD1147", dob: "03 Dec 1979", blood: "B-",  contact: "98401 10147", address: "14, Sunflower Nagar, Madurai", aadhaar: "XXXX-XXXX-1147", designation: "Associate Professor",   dept: "AI & DS", joined: "12 Sep 2007", qualification: "Ph.D",   specialization: "Robotics & Automation", reportingTo: "Dr. R. Saravanan", empType: "Permanent", subjects: "Robotics, Control Systems",  classes: "IV A",          workload: "16 hrs/week", committees: "Timetable Committee","advisorRole": "Project Coordinator",  experience: 17, status: "Active",   emergency: "98401 10148" },
  { id: "F8", name: "Mr. R. Dinesh",     email: "dinesh@kongu.edu",     empId: "AD1147", dob: "11 Jun 1985", blood: "O+",  contact: "98401 10148", address: "9, Hibiscus Road, Ooty",      aadhaar: "XXXX-XXXX-1148", designation: "Assistant Professor",   dept: "AI & DS", joined: "01 Aug 2012", qualification: "M.E.",   specialization: "Computer Networks",     reportingTo: "Dr. V. Ramesh",    empType: "Contract",  subjects: "Networks, Security",         classes: "III A, III B",  workload: "22 hrs/week", committees: "Exam Committee",     advisorRole: "—",                   experience: 12, status: "Retired",  emergency: "98401 10149" },
];

const PAGE_SIZE = 6;

function initials(name: string) {
  return name.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase();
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

function Modal({ f, onClose }: { f: Faculty; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl" onClick={e => e.stopPropagation()}>
        {/* Fixed header */}
        <div className="flex shrink-0 items-center gap-4 border-b border-[#E5E7EB] bg-white px-6 py-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-[15px] font-bold text-white">
            {initials(f.name)}
          </div>
          <div>
            <p className="text-[15px] font-bold text-[#111827]">{f.name}</p>
            <p className="text-[12px] text-[#6B7280]">{f.empId} · {f.dept} · {f.designation}</p>
          </div>
          <button onClick={onClose} className="ml-auto flex size-8 items-center justify-center rounded-xl text-[#9CA3AF] hover:bg-[#F3F4F6]">
            <X size={16} strokeWidth={2} />
          </button>
        </div>
        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 py-5">
          {/* Photo placeholder */}
          <div className="mb-5 flex gap-6">
            <div className="flex flex-col items-center gap-1.5">
              <div className="flex size-16 items-center justify-center rounded-xl border-2 border-dashed border-[#E5E7EB] bg-[#F9FAFB]">
                <User size={24} strokeWidth={1.5} className="text-[#D1D5DB]" />
              </div>
              <p className="text-[11px] text-[#9CA3AF]">Faculty Photo</p>
            </div>
          </div>
          <Section title="Personal">
            <Row label="Full Name"       value={f.name} />
            <Row label="Employee ID"     value={f.empId} />
            <Row label="Date of Birth"   value={f.dob} />
            <Row label="Blood Group"     value={f.blood} />
            <Row label="Contact"         value={f.contact} />
            <Row label="Email"           value={f.email} />
            <Row label="Home Address"    value={f.address} />
            <Row label="Aadhaar / ID"    value={f.aadhaar} />
          </Section>
          <Section title="Professional">
            <Row label="Designation"     value={f.designation} />
            <Row label="Department"      value={f.dept} />
            <Row label="Date of Joining" value={f.joined} />
            <Row label="Qualification"   value={f.qualification} />
            <Row label="Specialization"  value={f.specialization} />
            <Row label="Reporting To"    value={f.reportingTo} />
            <Row label="Employment Type" value={f.empType} />
          </Section>
          <Section title="Teaching">
            <Row label="Subjects Handled"  value={f.subjects} />
            <Row label="Classes / Sections" value={f.classes} />
            <Row label="Semester Workload"  value={f.workload} />
          </Section>
          <Section title="Administrative Roles">
            <Row label="Committees"      value={f.committees} />
            <Row label="Advisor Role"    value={f.advisorRole} />
          </Section>
          <Section title="Emergency Contact">
            <Row label="Contact Number"  value={f.emergency} />
          </Section>
        </div>
      </div>
    </div>
  );
}

function FacultyManagement() {
  const [search, setSearch]   = useState("");
    const [sortBy, setSortBy]   = useState("All");
  const [page, setPage]       = useState(1);
  const [selected, setSelected] = useState<Faculty | null>(null);

  const DESIGNATIONS = ["Professor", "Associate Professor", "Assistant Professor"];

  const filtered = useMemo(() => {
    let list = FACULTY;
      if (sortBy === "All") {
        // no designation filtering
        list = FACULTY;
      } else if (DESIGNATIONS.includes(sortBy)) {
        list = list.filter(f => f.designation.startsWith(sortBy));
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(f => f.name.toLowerCase().includes(q) || f.empId.toLowerCase().includes(q));
    }
    return list;
  }, [search, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const rows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE + 1;
  const end   = Math.min(page * PAGE_SIZE, filtered.length);

  return (
    <>
      <PageHeader title="Faculty Management" />

      {/* Toolbar */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <SearchInput placeholder="Search by name or employee ID..." value={search} onChange={v => { setSearch(v); setPage(1); }} className="w-72" />
        <Select value={sortBy} options={["All", "A to Z", "Professor", "Associate Professor", "Assistant Professor"]} onChange={v => { setSortBy(v); setPage(1); }} />
      </div>

      {/* Table card */}
      <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                {["Faculty", "Employee ID", "Department", "Designation", "Experience", "Status", ""].map(c => (
                  <th key={c} className="whitespace-nowrap px-5 py-3 text-left text-[11.5px] font-semibold uppercase tracking-wide text-[#6B7280]">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr><td colSpan={7} className="py-12 text-center text-[13px] text-[#9CA3AF]">No faculty match the current filters.</td></tr>
              ) : rows.map((f, i) => (
                <tr key={f.id} className={`border-b border-[#F3F4F6] transition-colors hover:bg-[#F8FAFC] ${i % 2 === 1 ? "bg-[#FAFAFA]" : "bg-white"}`}>
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-[#111827]">{f.name}</p>
                    <p className="text-[11.5px] text-[#6B7280]">{f.email}</p>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[12.5px] text-[#6B7280]">{f.empId}</td>
                  <td className="px-5 py-3.5 text-[12.5px] text-[#374151]">{f.dept}</td>
                  <td className="px-5 py-3.5 text-[12.5px] text-[#374151]">{f.designation}</td>
                  <td className="px-5 py-3.5 text-[12.5px] text-[#374151]">{f.experience} yrs</td>
                  <td className="px-5 py-3.5 text-[12.5px] text-[#6B7280]">{f.status}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button onClick={() => setSelected(f)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-[12px] font-medium text-[#374151] transition-all hover:bg-[#F3F4F6]">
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
          <p className="text-[12px] text-[#6B7280]">Showing {filtered.length === 0 ? 0 : start}–{end} of {filtered.length} faculty</p>
          <div className="flex items-center gap-1">
            <button disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="flex size-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-40 text-[13px]">‹</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} className={`flex size-8 items-center justify-center rounded-lg text-[13px] font-medium transition-all ${p === page ? "bg-primary text-white" : "border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F3F4F6]"}`}>{p}</button>
            ))}
            <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} className="flex size-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-40 text-[13px]">›</button>
          </div>
        </div>
      </div>

      {selected && <Modal f={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

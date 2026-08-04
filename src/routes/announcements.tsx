import { createFileRoute } from "@tanstack/react-router";
import { Inbox, Megaphone, Paperclip, Send, Upload, X } from "lucide-react";
import { useState, useMemo } from "react";
import {
  Button,
  Card,
  Field,
  Input,
  PageHeader,
  SelectField,
  StatusBadge,
  Table,
  Textarea,
  Toolbar,
} from "@/components/erp/ui";
import { toast } from "@/components/erp/toast";

export const Route = createFileRoute("/announcements")({
  head: () => ({
    meta: [
      { title: "Announcements · AI & DS Department ERP" },
      { name: "description", content: "Create and manage department announcements." },
    ],
  }),
  component: Announcements,
});

type AnnStatus = "Published" | "Draft";

interface Announcement {
  id: string;
  title: string;
  audience: string;
  publishDate: string;
  status: AnnStatus;
}

const SEED: Announcement[] = [
  { id: "ANN-318", title: "Semester 6 internal assessment schedule",  audience: "Faculty",   publishDate: "02 Aug 2026", status: "Published" },
  { id: "ANN-317", title: "NBA documentation submission — final call", audience: "Faculty",   publishDate: "31 Jul 2026", status: "Published" },
  { id: "ANN-316", title: "Faculty development programme on LLMs",    audience: "Faculty",   publishDate: "28 Jul 2026", status: "Published" },
  { id: "ANN-315", title: "Revised mentor hour timings",              audience: "Both",      publishDate: "24 Jul 2026", status: "Published" },
  { id: "ANN-314", title: "Lab inventory verification",               audience: "Faculty",   publishDate: "—",           status: "Draft"     },
  { id: "ANN-313", title: "Department review meeting minutes",        audience: "Both",      publishDate: "18 Jul 2026", status: "Published" },
];

interface ReceivedAnnouncement {
  id: string;
  sender: string;
  senderRole: string;
  title: string;
  preview: string;
  date: string;
  read: boolean;
}

const RECEIVED: ReceivedAnnouncement[] = [
  { id: "R1", sender: "Dr. K. Ramachandran", senderRole: "Principal",          title: "NAAC Peer Team Visit — Preparation Guidelines",       preview: "All HoDs are requested to ensure department documentation, student records, and faculty portfolios are updated before the peer team visit scheduled for 15 Aug 2026.", date: "03 Aug 2026", read: false },
  { id: "R2", sender: "Dr. S. Meenakshi",    senderRole: "Dean of Academics",  title: "Revised Academic Calendar — Even Semester 2026",      preview: "Please note the revised academic calendar for the even semester. The last working day has been updated to 20 Nov 2026. Kindly adjust internal assessment schedules accordingly.", date: "01 Aug 2026", read: false },
  { id: "R3", sender: "Dr. K. Ramachandran", senderRole: "Principal",          title: "Energy Conservation Drive — July 2026",               preview: "As part of the institution's green campus initiative, all departments are requested to ensure lights and equipment are switched off after working hours.", date: "28 Jul 2026", read: true  },
  { id: "R4", sender: "Mr. P. Subramaniam",  senderRole: "Registrar",          title: "Faculty Attendance Audit — Submission Deadline",      preview: "Kindly submit the faculty attendance register for the month of July 2026 to the Registrar's office by 05 Aug 2026 without fail.", date: "25 Jul 2026", read: true  },
  { id: "R5", sender: "Dr. S. Meenakshi",    senderRole: "Dean of Academics",  title: "Mandatory FDP Participation — August Batch",          preview: "All faculty members with less than 2 FDP credits this year are required to attend the upcoming Faculty Development Programme scheduled from 12–14 Aug 2026.", date: "20 Jul 2026", read: true  },
];

function toneFor(s: AnnStatus) {
  return s === "Published" ? ("approved" as const) : ("pending" as const);
}

function Announcements() {
  const [view, setView] = useState<"posted" | "received">("posted");
  const [announcements, setAnnouncements] = useState<Announcement[]>(SEED);
  const [statusFilter, setStatusFilter]   = useState("All");
  const [search, setSearch]               = useState("");
  const [modalOpen, setModalOpen]         = useState(false);

  /* form state */
  const [title, setTitle]               = useState("");
  const [description, setDescription]   = useState("");
  const [publishDate, setPublishDate]   = useState("03 Aug 2026");
  const [audience, setAudience]         = useState("Faculty");

  const filtered = useMemo(() => {
    let list = announcements;
    if (statusFilter !== "All") list = list.filter((a) => a.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((a) => a.title.toLowerCase().includes(q) || a.id.toLowerCase().includes(q));
    }
    return list;
  }, [announcements, statusFilter, search]);

  function nextId() {
    const max = Math.max(...announcements.map((a) => parseInt(a.id.replace("ANN-", ""))));
    return `ANN-${max + 1}`;
  }

  function resetForm() {
    setTitle(""); setDescription(""); setPublishDate("03 Aug 2026"); setAudience("Faculty");
  }

  function handlePublish() {
    if (!title.trim())       { toast("error", "Title Required",       "Please enter an announcement title.");   return; }
    if (!description.trim()) { toast("error", "Description Required", "Please enter the announcement details."); return; }
    const ann: Announcement = { id: nextId(), title, audience, publishDate, status: "Published" };
    setAnnouncements((prev) => [ann, ...prev]);
    toast("success", "Announcement Published", `"${title}" has been published.`);
    resetForm(); setModalOpen(false);
  }

  function handleSaveDraft() {
    if (!title.trim()) { toast("error", "Title Required", "Please enter a title to save as draft."); return; }
    const ann: Announcement = { id: nextId(), title, audience, publishDate: "—", status: "Draft" };
    setAnnouncements((prev) => [ann, ...prev]);
    toast("info", "Draft Saved", `"${title}" saved as draft.`);
    resetForm(); setModalOpen(false);
  }

  const unreadCount = RECEIVED.filter(r => !r.read).length;

  return (
    <>
      <PageHeader
        title="Announcements"
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView("received")}
              className={[
                "inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline-none",
                view === "received"
                  ? "bg-blue-600 text-white"
                  : "border border-blue-600 bg-white text-blue-600 hover:bg-blue-50",
              ].join(" ")}
            >
              <Inbox className="size-[15px]" strokeWidth={1.75} />
              View Announcements
              {unreadCount > 0 && (
                <span className={`ml-0.5 rounded-sm px-1.5 py-px text-[10.5px] font-semibold ${
                  view === "received" ? "bg-white/20 text-white" : "bg-blue-100 text-blue-700"
                }`}>{unreadCount}</span>
              )}
            </button>
            <button
              onClick={() => { setView("posted"); resetForm(); setModalOpen(false); }}
              className={[
                "inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline-none",
                view === "posted"
                  ? "bg-blue-600 text-white"
                  : "border border-blue-600 bg-white text-blue-600 hover:bg-blue-50",
              ].join(" ")}
            >
              <Megaphone className="size-[15px]" strokeWidth={1.75} />
              Post Announcement
            </button>
          </div>
        }
      />

      {/* ── Received Announcements view ── */}
      {view === "received" && (
        <Card title="Received Announcements" description="From Principal, Dean, and higher administration" bodyClassName="p-0">
          <ul className="divide-y divide-border">
            {RECEIVED.map(r => (
              <li key={r.id} className={`flex items-start gap-4 px-5 py-4 ${!r.read ? "bg-blue-50/40" : ""}`}>
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-bold text-white">
                  {r.sender.split(" ").slice(-1)[0][0]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={`text-[13px] ${!r.read ? "font-semibold text-foreground" : "font-medium text-foreground"}`}>
                        {r.title}
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                        {r.sender} · {r.senderRole}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span className="text-[11.5px] text-muted-foreground">{r.date}</span>
                      {!r.read
                        ? <span className="rounded-sm bg-blue-600 px-1.5 py-px text-[10px] font-semibold text-white">Unread</span>
                        : <span className="rounded-sm border border-border px-1.5 py-px text-[10px] font-medium text-muted-foreground">Read</span>
                      }
                    </div>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[12px] text-muted-foreground">{r.preview}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* ── Posted Announcements view ── */}
      {view === "posted" && (
        <>
          <Card title="History" bodyClassName="p-0">
            <Toolbar
              searchPlaceholder="Search announcement title…"
              search={search}
              onSearch={setSearch}
              filters={[
                { label: "Status", value: statusFilter, options: ["All", "Published", "Draft"], onChange: setStatusFilter },
              ]}
            />
            <Table
              columns={["Ref", "Title", "Audience", "Publish Date", "Published"]}
              emptyMessage="No announcements match the current filters."
              rows={filtered.map((h) => [
                <span className="erp-num text-muted-foreground">{h.id}</span>,
                <span className="font-medium">{h.title}</span>,
                <span className="text-[12.5px] text-muted-foreground">{h.audience}</span>,
                <span className="erp-num">{h.publishDate}</span>,
                <StatusBadge tone={toneFor(h.status)}>{h.status}</StatusBadge>,
              ])}
            />
          </Card>


        </>
      )}

      {/* ── Post Announcement Modal ── */}
      {modalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-foreground/30 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-white shadow-xl">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <p className="text-[14px] font-semibold">Create Announcement</p>
              <button
                onClick={() => setModalOpen(false)}
                className="ml-4 flex size-7 shrink-0 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100"
              >
                <X className="size-4" strokeWidth={2} />
              </button>
            </div>

            {/* Body */}
            <div className="px-5 py-4 space-y-3">
              <Field label="Title">
                <Input
                  placeholder="e.g. Semester 6 internal assessment schedule"
                  value={title}
                  onChange={setTitle}
                  required
                />
              </Field>
              <Field label="Description">
                <Textarea
                  placeholder="Write the announcement details…"
                  rows={5}
                  value={description}
                  onChange={setDescription}
                />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Publish date">
                  <SelectField
                    value={publishDate}
                    options={["03 Aug 2026", "04 Aug 2026", "05 Aug 2026", "10 Aug 2026"]}
                    onChange={setPublishDate}
                  />
                </Field>
                <Field label="Audience">
                  <SelectField
                    value={audience}
                    options={["Faculty", "Students", "Both"]}
                    onChange={setAudience}
                  />
                </Field>
              </div>
              <Field label="Attachment">
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed border-border-strong bg-muted/40 px-3 py-5 text-center hover:bg-muted/60">
                  <Upload className="size-4 text-primary" strokeWidth={1.75} />
                  <p className="mt-1.5 text-[12.5px] font-medium">Click to upload or drag a file</p>
                  <p className="text-[11px] text-muted-foreground">PDF, DOCX, XLSX · max 10 MB</p>
                  <input type="file" className="hidden" accept=".pdf,.docx,.xlsx" onChange={() => toast("info", "File Attached", "File ready to upload on publish.")} />
                </label>
              </Field>
              <div className="flex items-center gap-2 rounded-sm border border-border px-3 py-2 text-[12.5px]">
                <Paperclip className="size-3.5 text-primary" strokeWidth={2} />
                ia-schedule-sem6.pdf
                <span className="ml-auto text-[11px] text-muted-foreground">228 KB</span>
              </div>
            </div>

            {/* Footer */}
            <div className="flex gap-2 border-t border-border px-5 py-4">
              <Button variant="secondary" className="flex-1" onClick={handleSaveDraft}>
                Save draft
              </Button>
              <Button variant="primary" className="flex-1" icon={Send} onClick={handlePublish}>
                Publish
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

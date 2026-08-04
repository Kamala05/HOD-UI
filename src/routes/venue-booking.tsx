import { createFileRoute } from "@tanstack/react-router";
import { Calendar, ChevronDown, ChevronLeft, ChevronRight, Search, Users, X } from "lucide-react";
import { useState, useMemo } from "react";
import { toast } from "@/components/erp/toast";

type BookingStatus = "Approved" | "Pending" | "Rejected";

interface Booking {
  id: string;
  venue: string;
  purpose: string;
  date: string;
  time: string;
  status: BookingStatus;
}

const HISTORY: Booking[] = [
  { id: "VB-320", venue: "Seminar Hall A",   purpose: "Guest Lecture on LLMs",       date: "14 Aug 2026", time: "02:00 PM – 04:00 PM", status: "Approved" },
  { id: "VB-315", venue: "Conference Room",  purpose: "Department Review Meeting",   date: "09 Aug 2026", time: "11:00 AM – 12:00 PM", status: "Pending"  },
  { id: "VB-301", venue: "Main Auditorium",  purpose: "Tech Symposium Rehearsal",    date: "28 Jul 2026", time: "09:00 AM – 01:00 PM", status: "Rejected" },
];

export const Route = createFileRoute("/venue-booking")({
  head: () => ({
    meta: [
      { title: "Venue Booking · AI & DS Department ERP" },
      { name: "description", content: "Reserve seminar halls, auditoriums and labs for academic events." },
    ],
  }),
  component: VenueBooking,
});

const VENUES = [
  { id: 1, name: "Main Auditorium",  location: "Admin Block",    capacity: 800 },
  { id: 2, name: "Seminar Hall A",   location: "CSE Block",      capacity: 180 },
  { id: 3, name: "Seminar Hall B",   location: "ECE Block",      capacity: 120 },
  { id: 4, name: "Conference Room",  location: "Admin Block",    capacity: 40  },
  { id: 5, name: "Innovation Lab",   location: "Research Block", capacity: 60  },
];

const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAY_NAMES   = ["Su","Mo","Tu","We","Th","Fr","Sa"];

function toKey(y: number, m: number, d: number) {
  return `${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
}

function VenueBooking() {
  const today = new Date();
  const [calYear,  setCalYear]  = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [rangeStart, setRangeStart] = useState<string | null>(null);
  const [rangeEnd,   setRangeEnd]   = useState<string | null>(null);
  const [selectedVenue, setSelectedVenue] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  /* booking form state */
  const [purpose,    setPurpose]    = useState("");
  const [attendees,  setAttendees]  = useState("");
  const [organizer,  setOrganizer]  = useState("");
  const [notes,      setNotes]      = useState("");

  const todayKey = toKey(today.getFullYear(), today.getMonth(), today.getDate());

  /* calendar grid */
  const calDays = useMemo(() => {
    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const cells: (number | null)[] = Array(firstDay).fill(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [calYear, calMonth]);

  function prevMonth() {
    if (calMonth === 0) { setCalYear(y => y - 1); setCalMonth(11); }
    else setCalMonth(m => m - 1);
  }
  function nextMonth() {
    if (calMonth === 11) { setCalYear(y => y + 1); setCalMonth(0); }
    else setCalMonth(m => m + 1);
  }

  function handleDayClick(d: number) {
    const key = toKey(calYear, calMonth, d);
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(key); setRangeEnd(null);
    } else {
      if (key < rangeStart) { setRangeStart(key); setRangeEnd(rangeStart); }
      else if (key === rangeStart) { setRangeEnd(null); }
      else setRangeEnd(key);
    }
  }

  function dayState(d: number): "start" | "end" | "inRange" | "today" | "normal" {
    const key = toKey(calYear, calMonth, d);
    if (key === rangeStart) return "start";
    if (key === rangeEnd)   return "end";
    if (rangeStart && rangeEnd && key > rangeStart && key < rangeEnd) return "inRange";
    if (key === todayKey)   return "today";
    return "normal";
  }

  const displayDate = useMemo(() => {
    if (!rangeStart) return null;
    if (!rangeEnd)   return rangeStart;
    return `${rangeStart} → ${rangeEnd}`;
  }, [rangeStart, rangeEnd]);

  const filteredVenues = useMemo(() => {
    if (!search.trim()) return VENUES;
    const q = search.toLowerCase();
    return VENUES.filter(v => v.name.toLowerCase().includes(q) || v.location.toLowerCase().includes(q));
  }, [search]);

  const canRequest = !!rangeStart && !!selectedVenue;

  function handleRequest() {
    if (!canRequest) return;
    setPurpose(""); setAttendees(""); setOrganizer(""); setNotes("");
    setModalOpen(true);
  }

  function handleSendRequest() {
    if (!purpose.trim()) { toast("error", "Purpose Required", "Please enter the purpose of booking."); return; }
    const venue = VENUES.find(v => v.id === selectedVenue)!;
    toast("success", "Request Sent", `Venue request for ${venue.name} sent successfully.`);
    setModalOpen(false);
    setRangeStart(null); setRangeEnd(null); setSelectedVenue(null);
  }

  return (
    <div className="animate-in fade-in duration-300 min-h-screen bg-[#F8FAFC] p-8">

      {/* ── Page Header ── */}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[34px] font-bold tracking-tight text-[#111827] leading-tight">Venue Booking</h1>
          <p className="mt-1 text-[15px] text-[#6B7280]">Reserve seminar halls, auditoriums and labs for academic events.</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6B7280]" strokeWidth={1.75} />
            <input
              type="search"
              placeholder="Search venues..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="h-10 w-56 rounded-xl border border-[#E5E7EB] bg-white pl-9 pr-3 text-[15px] text-[#111827] shadow-sm outline-none placeholder:text-[#6B7280] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
            />
          </div>
          {/* Request Button */}
          <button
            onClick={handleRequest}
            disabled={!canRequest}
            className="h-10 rounded-xl bg-[#2563EB] px-5 text-[15px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1d4ed8] hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            Request Venue
          </button>
        </div>
      </div>

      {/* ── Main 2-column layout ── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* ── Left: Calendar ── */}
        <div
          className="rounded-[18px] border border-[#E5E7EB] bg-white p-6 shadow-sm"
          style={{ boxShadow: "0 2px 12px 0 rgba(0,0,0,0.06)" }}
        >
          <h2 className="text-[20px] font-bold text-[#111827]">Select Date Range</h2>
          <p className="mt-0.5 text-[13px] text-[#6B7280]">Click a start date then an end date</p>

          <div className="mt-5">
            {/* Month nav */}
            <div className="mb-4 flex items-center justify-between">
              <button
                onClick={prevMonth}
                className="flex size-8 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#6B7280] transition-all hover:bg-[#F3F4F6] hover:text-[#111827]"
              >
                <ChevronLeft className="size-4" strokeWidth={2} />
              </button>
              <span className="text-[16px] font-semibold text-[#111827]">
                {MONTH_NAMES[calMonth]} {calYear}
              </span>
              <button
                onClick={nextMonth}
                className="flex size-8 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#6B7280] transition-all hover:bg-[#F3F4F6] hover:text-[#111827]"
              >
                <ChevronRight className="size-4" strokeWidth={2} />
              </button>
            </div>

            {/* Day names */}
            <div className="mb-1 grid grid-cols-7">
              {DAY_NAMES.map(d => (
                <div key={d} className="py-1 text-center text-[12px] font-semibold uppercase tracking-wide text-[#6B7280]">
                  {d}
                </div>
              ))}
            </div>

            {/* Date cells */}
            <div className="grid grid-cols-7 gap-y-1">
              {calDays.map((d, i) => {
                if (!d) return <div key={`empty-${i}`} />;
                const state = dayState(d);
                return (
                  <div key={d} className="flex items-center justify-center py-0.5">
                    <button
                      onClick={() => handleDayClick(d)}
                      className={[
                        "flex size-9 items-center justify-center rounded-full text-[14px] font-medium transition-all duration-200",
                        state === "start" || state === "end"
                          ? "bg-[#2563EB] text-white shadow-md scale-105"
                          : state === "inRange"
                          ? "bg-[#DBEAFE] text-[#2563EB]"
                          : state === "today"
                          ? "border-2 border-[#2563EB] text-[#2563EB]"
                          : "text-[#111827] hover:bg-[#F3F4F6]",
                      ].join(" ")}
                    >
                      {d}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Right: Venues ── */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[24px] font-bold text-[#111827]">Available Venues</h2>

          {/* Venue cards grid */}
          <div className="grid grid-cols-2 gap-4">
            {filteredVenues.map(v => {
              const selected = selectedVenue === v.id;
              return (
                <button
                  key={v.id}
                  onClick={() => setSelectedVenue(selected ? null : v.id)}
                  className={[
                    "group cursor-pointer rounded-[18px] border bg-white p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md",
                    selected
                      ? "border-[#2563EB] bg-[#EFF6FF] shadow-md"
                      : "border-[#E5E7EB]",
                  ].join(" ")}
                  style={{ boxShadow: selected ? "0 4px 16px 0 rgba(37,99,235,0.15)" : undefined }}
                >
                  <p className={["text-[16px] font-bold leading-tight", selected ? "text-[#2563EB]" : "text-[#111827]"].join(" ")}>
                    {v.name}
                  </p>
                  <p className="mt-1 text-[13px] text-[#6B7280]">{v.location}</p>
                  <div className="mt-3 flex items-center gap-1.5 text-[13px] text-[#6B7280]">
                    <Users className="size-3.5 shrink-0" strokeWidth={1.75} />
                    <span>{v.capacity} Capacity</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Info panel */}
          <div
            className="mt-auto flex items-center gap-4 rounded-[14px] border border-[#BFDBFE] bg-[#EFF6FF] px-5 py-4 shadow-sm"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10">
              <Calendar className="size-5 text-[#2563EB]" strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wide text-[#2563EB]">Selected Date</p>
              <p className="mt-0.5 text-[15px] font-semibold text-[#111827]">
                {displayDate ?? <span className="font-normal text-[#6B7280]">No date selected</span>}
              </p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-[13px] text-[#6B7280]">
                {selectedVenue
                  ? VENUES.find(v => v.id === selectedVenue)?.name
                  : "— click a venue to book"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Booking Modal ── */}
      {modalOpen && (() => {
        const venue = VENUES.find(v => v.id === selectedVenue)!;
        const fromDate = rangeStart ?? "";
        const toDate   = rangeEnd   ?? fromDate;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
            <div className="w-full max-w-md overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-xl">

              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
                <p className="text-[15px] font-semibold text-[#111827]">Request Venue Booking</p>
                <button onClick={() => setModalOpen(false)} className="flex size-7 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100">
                  <X className="size-4" strokeWidth={2} />
                </button>
              </div>

              {/* Body */}
              <div className="px-5 py-4 space-y-4">

                {/* Read-only details */}
                <div className="grid grid-cols-2 gap-3 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-wide text-[#6B7280]">From Date</p>
                    <p className="mt-0.5 text-[13px] font-semibold text-[#111827]">{fromDate}</p>
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-wide text-[#6B7280]">To Date</p>
                    <p className="mt-0.5 text-[13px] font-semibold text-[#111827]">{toDate}</p>
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-wide text-[#6B7280]">Venue</p>
                    <p className="mt-0.5 text-[13px] font-semibold text-[#111827]">{venue.name}</p>
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-wide text-[#6B7280]">Capacity</p>
                    <p className="mt-0.5 text-[13px] font-semibold text-[#111827]">{venue.capacity} Capacity</p>
                  </div>
                </div>

                {/* Purpose */}
                <div className="space-y-1.5">
                  <label className="block text-[12.5px] font-medium text-[#374151]">Purpose of Booking <span className="text-red-500">*</span></label>
                  <input
                    value={purpose}
                    onChange={e => setPurpose(e.target.value)}
                    placeholder="e.g. Technical Symposium"
                    className="h-9 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-[13px] text-[#111827] outline-none placeholder:text-[#9CA3AF] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
                  />
                </div>

                {/* Attendees + Organizer */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="block text-[12.5px] font-medium text-[#374151]">No. of Attendees</label>
                    <input
                      type="number"
                      min={1}
                      value={attendees}
                      onChange={e => setAttendees(e.target.value)}
                      placeholder="e.g. 120"
                      className="h-9 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-[13px] text-[#111827] outline-none placeholder:text-[#9CA3AF] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[12.5px] font-medium text-[#374151]">Dept / Organizer</label>
                    <input
                      value={organizer}
                      onChange={e => setOrganizer(e.target.value)}
                      placeholder="e.g. AI & DS Dept"
                      className="h-9 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-[13px] text-[#111827] outline-none placeholder:text-[#9CA3AF] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <label className="block text-[12.5px] font-medium text-[#374151]">Additional Notes <span className="text-[#9CA3AF] font-normal">(optional)</span></label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Any special requirements or setup instructions…"
                    className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-[13px] text-[#111827] outline-none placeholder:text-[#9CA3AF] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 resize-none"
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-[#E5E7EB] px-5 py-4">
                <button
                  onClick={handleSendRequest}
                  className="h-10 w-full rounded-xl bg-[#2563EB] text-[14px] font-semibold text-white transition-all hover:bg-[#1d4ed8]"
                >
                  Send Request
                </button>
              </div>

            </div>
          </div>
        );
      })()}

      {/* ── Booking History ── */}
      <BookingHistory />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Booking History Section
───────────────────────────────────────────── */
function StatusBadge({ status }: { status: BookingStatus }) {
  const cls = {
    Approved: "border-primary bg-primary text-primary-foreground",
    Pending:  "border-primary-soft bg-primary-softer text-primary",
    Rejected: "border-foreground/25 bg-surface text-foreground",
  }[status];
  return (
    <span className={`inline-flex items-center rounded-sm border px-1.5 py-[2px] text-[11px] font-semibold whitespace-nowrap ${cls}`}>
      {status}
    </span>
  );
}

function BookingHistory() {
  const [search,     setSearch]     = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | BookingStatus>("All");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const filtered = useMemo(() => {
    let list = [...HISTORY].sort((a, b) => b.date.localeCompare(a.date));
    if (statusFilter !== "All") list = list.filter(r => r.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(r => r.venue.toLowerCase().includes(q) || r.id.toLowerCase().includes(q));
    }
    return list;
  }, [search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageRows   = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const STATUS_OPTIONS: ("All" | BookingStatus)[] = ["All", "Approved", "Pending", "Rejected"];

  return (
    <div className="mt-10">
      {/* Section header */}
      <div className="mb-5">
        <h2 className="text-[26px] font-semibold text-[#111827]">Booking History</h2>
      </div>

      {/* Card */}
      <div
        className="overflow-hidden rounded-[18px] border border-[#E5E7EB] bg-white"
        style={{ boxShadow: "0 2px 12px 0 rgba(0,0,0,0.06)" }}
      >
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 border-b border-[#E5E7EB] px-6 py-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6B7280]" strokeWidth={1.75} />
            <input
              type="search"
              placeholder="Search venue or booking ID…"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="h-9 w-56 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] pl-9 pr-3 text-[13px] text-[#111827] outline-none placeholder:text-[#9CA3AF] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
            />
          </div>
          {/* Status dropdown */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={e => { setStatusFilter(e.target.value as typeof statusFilter); setPage(1); }}
              className="h-9 appearance-none rounded-sm border border-input bg-surface pl-3 pr-8 text-[13px] text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 cursor-pointer"
            >
              {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s === "All" ? "Status: All" : s}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" strokeWidth={2} />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                {["Booking ID", "Venue", "Purpose", "Date", "Time", "Status"].map(col => (
                  <th
                    key={col}
                    className="whitespace-nowrap px-6 py-3.5 text-left text-[11.5px] font-semibold uppercase tracking-wide text-[#6B7280]"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="flex size-14 items-center justify-center rounded-full bg-[#F3F4F6]">
                        <Calendar size={26} strokeWidth={1.5} className="text-[#9CA3AF]" />
                      </div>
                      <p className="text-[15px] font-semibold text-[#111827]">No venue bookings found</p>
                      <p className="text-[13px] text-[#6B7280]">Your previous venue booking requests will appear here.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                pageRows.map((row, i) => (
                  <tr
                    key={row.id}
                    className={[
                      "border-b border-[#F3F4F6] transition-colors duration-200 hover:bg-[#F8FAFC]",
                      i % 2 === 1 ? "bg-[#FAFAFA]" : "bg-white",
                    ].join(" ")}
                    style={{ height: 70 }}
                  >
                    <td className="px-6 py-4">
                      <span className="erp-num text-[13px] font-semibold text-primary">{row.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[13px] font-medium text-[#111827]">{row.venue}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[13px] text-[#374151]">{row.purpose}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="erp-num text-[13px] text-muted-foreground">{row.date}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="erp-num text-[13px] text-muted-foreground">{row.time}</span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={row.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filtered.length > PAGE_SIZE && (
          <div className="flex items-center justify-between border-t border-[#E5E7EB] px-6 py-4">
            <p className="text-[13px] text-[#6B7280]">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} records
            </p>
            <div className="flex items-center gap-1.5">
              <button
                disabled={page <= 1}
                onClick={() => setPage(p => p - 1)}
                className="flex size-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] transition-all hover:bg-[#F3F4F6] disabled:opacity-40"
              >
                <ChevronLeft size={14} strokeWidth={2} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={[
                    "flex size-8 items-center justify-center rounded-lg text-[13px] font-medium transition-all",
                    p === page
                      ? "bg-[#2563EB] text-white shadow-sm"
                      : "border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F3F4F6]",
                  ].join(" ")}
                >
                  {p}
                </button>
              ))}
              <button
                disabled={page >= totalPages}
                onClick={() => setPage(p => p + 1)}
                className="flex size-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] transition-all hover:bg-[#F3F4F6] disabled:opacity-40"
              >
                <ChevronRight size={14} strokeWidth={2} />
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}

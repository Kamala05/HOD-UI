import { createFileRoute } from "@tanstack/react-router";
import { Save, X } from "lucide-react";
import { useState, useMemo, useRef } from "react";
import { Button, Card, PageHeader } from "@/components/erp/ui";
import { toast } from "@/components/erp/toast";

export const Route = createFileRoute("/timetable")({
  head: () => ({
    meta: [{ title: "Timetable Management · AI & DS Department ERP" }],
  }),
  component: TimetablePage,
});

const HOURS = ["09:00", "09:50", "10:10", "11:00", "13:30", "14:30", "15:40"];
const DAYS  = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface Subject {
  id: string;
  name: string;
  faculty: string;
  room: string;
  isLab: boolean;
}

const SUBJECTS: Record<string, Subject[]> = {
  "III-6-A": [
    { id: "DL",  name: "Deep Learning",       faculty: "Dr. S. Priya",   room: "C-204",    isLab: false },
    { id: "CV",  name: "Computer Vision",      faculty: "Dr. V. Ramesh",  room: "AI Lab 1", isLab: true  },
    { id: "NLP", name: "NLP",                  faculty: "Ms. S. Divya",   room: "C-204",    isLab: false },
    { id: "DS",  name: "Data Structures",      faculty: "Dr. M. Kalpana", room: "C-204",    isLab: false },
    { id: "OS",  name: "Operating Systems",    faculty: "Dr. K. Anitha",  room: "C-204",    isLab: false },
    { id: "CN",  name: "Computer Networks",    faculty: "Mr. R. Dinesh",  room: "AI Lab 2", isLab: true  },
    { id: "ML",  name: "Machine Learning",     faculty: "Mr. T. Karthik", room: "C-206",    isLab: false },
    { id: "MNT", name: "Mentor Hour",          faculty: "Mentors",        room: "C-204",    isLab: false },
  ],
  "II-4-A": [
    { id: "DBMS", name: "DBMS",                faculty: "Dr. M. Kalpana", room: "C-204",    isLab: false },
    { id: "OOP",  name: "OOP with Java",       faculty: "Ms. S. Divya",   room: "C-204",    isLab: false },
    { id: "DAA",  name: "Design & Analysis",   faculty: "Dr. K. Anitha",  room: "C-204",    isLab: false },
    { id: "SE",   name: "Software Engineering",faculty: "Mr. R. Dinesh",  room: "C-204",    isLab: false },
    { id: "CN2",  name: "Computer Networks",   faculty: "Dr. V. Ramesh",  room: "AI Lab 1", isLab: true  },
    { id: "PY",   name: "Python Lab",          faculty: "Mr. T. Karthik", room: "AI Lab 2", isLab: true  },
  ],
  "I-2-A": [
    { id: "C",   name: "C Programming",        faculty: "Ms. S. Divya",   room: "C-204",    isLab: false },
    { id: "M1",  name: "Mathematics I",        faculty: "Dr. K. Anitha",  room: "C-204",    isLab: false },
    { id: "PHY", name: "Engineering Physics",  faculty: "Dr. M. Kalpana", room: "C-204",    isLab: false },
    { id: "ENG", name: "Technical English",    faculty: "Mr. R. Dinesh",  room: "C-204",    isLab: false },
    { id: "CL",  name: "C Lab",                faculty: "Mr. T. Karthik", room: "AI Lab 2", isLab: true  },
  ],
};

type GridState = Record<string, { subjectId: string }>;

const INITIAL_GRID: GridState = {
  "Mon-09:00": { subjectId: "DL"  },
  "Mon-09:50": { subjectId: "DS"  },
  "Mon-10:10": { subjectId: "OS"  },
  "Mon-13:30": { subjectId: "CN"  },
  "Mon-15:40": { subjectId: "MNT" },
  "Tue-09:00": { subjectId: "DS"  },
  "Tue-10:10": { subjectId: "DL"  },
  "Tue-11:00": { subjectId: "NLP" },
  "Tue-14:30": { subjectId: "CV"  },
  "Wed-09:00": { subjectId: "OS"  },
  "Wed-09:50": { subjectId: "DL"  },
  "Wed-13:30": { subjectId: "CN"  },
  "Thu-09:00": { subjectId: "NLP" },
  "Thu-11:00": { subjectId: "DS"  },
  "Thu-14:30": { subjectId: "DL"  },
  "Fri-09:50": { subjectId: "CV"  },
  "Fri-11:00": { subjectId: "OS"  },
  "Fri-13:30": { subjectId: "CN"  },
  "Sat-09:00": { subjectId: "ML"  },
};

function classKey(y: string, s: string, sec: string) { return `${y}-${s}-${sec}`; }


function TimetablePage() {
  const [year, setYear] = useState("III");
  const [sem,  setSem]  = useState("6");
  const [sec,  setSec]  = useState("A");
  const [grid, setGrid] = useState<GridState>(INITIAL_GRID);
  const [dragOver, setDragOver] = useState<string | null>(null);
  const [tooltip, setTooltip]   = useState<{ key: string; x: number; y: number } | null>(null);

  const dragSubject = useRef<string | null>(null);
  const dragCell    = useRef<string | null>(null);

  const subjects   = SUBJECTS[classKey(year, sem, sec)] ?? [];
  const placedIds  = useMemo(() => new Set(Object.values(grid).map(c => c.subjectId)), [grid]);

  function onChipDragStart(id: string) { dragSubject.current = id; dragCell.current = null; }
  function onCellDragStart(key: string) { dragCell.current = key; dragSubject.current = null; }

  function onDrop(targetKey: string) {
    if (dragSubject.current) {
      setGrid(prev => ({ ...prev, [targetKey]: { subjectId: dragSubject.current! } }));
    } else if (dragCell.current && dragCell.current !== targetKey) {
      setGrid(prev => {
        const next = { ...prev };
        const moving = next[dragCell.current!];
        if (moving) { next[targetKey] = moving; delete next[dragCell.current!]; }
        return next;
      });
    }
    dragSubject.current = null; dragCell.current = null; setDragOver(null);
  }

  function removeCell(key: string) {
    setGrid(prev => { const n = { ...prev }; delete n[key]; return n; });
  }

  function handlePublish() {
    toast("success", "Timetable Published", "The timetable is now live.");
  }

  return (
    <>
      <PageHeader
        title="Timetable Management"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="primary" icon={Save} onClick={() => toast("info", "Saved", "Timetable saved as draft.")}>Save</Button>
            <Button variant="primary" onClick={handlePublish}>Publish</Button>
          </div>
        }
      />

      {/* ── Compact filter row ── */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {/* Year */}
        <div className="flex items-center gap-1.5">
          <label className="text-[11.5px] font-medium text-muted-foreground">Year</label>
          <select
            value={year}
            onChange={e => { setYear(e.target.value); setGrid({}); }}
            className="h-8 rounded-sm border border-input bg-surface px-2 text-[12.5px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          >
            {["I","II","III","IV"].map(v => <option key={v}>{v}</option>)}
          </select>
        </div>
        {/* Semester */}
        <div className="flex items-center gap-1.5">
          <label className="text-[11.5px] font-medium text-muted-foreground">Semester</label>
          <select
            value={sem}
            onChange={e => { setSem(e.target.value); setGrid({}); }}
            className="h-8 rounded-sm border border-input bg-surface px-2 text-[12.5px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          >
            {["1","2","3","4","5","6","7","8"].map(v => <option key={v}>{v}</option>)}
          </select>
        </div>
        {/* Section */}
        <div className="flex items-center gap-1.5">
          <label className="text-[11.5px] font-medium text-muted-foreground">Section</label>
          <select
            value={sec}
            onChange={e => { setSec(e.target.value); setGrid({}); }}
            className="h-8 rounded-sm border border-input bg-surface px-2 text-[12.5px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          >
            {["A","B"].map(v => <option key={v}>{v}</option>)}
          </select>
        </div>
      </div>

      {/* ── Subject Panel ── */}
      <Card className="mb-4">
        <p className="mb-3 text-[12.5px] font-semibold text-foreground">
          Subjects — Year {year} · Section {sec} · Semester {sem}
        </p>
        <div className="flex flex-wrap gap-2">
          {subjects.length === 0 && (
            <p className="text-[12.5px] text-muted-foreground">No subjects defined for this class.</p>
          )}
          {subjects.map(s => {
            const used = placedIds.has(s.id);
            return (
              <div
                key={s.id}
                draggable
                onDragStart={() => onChipDragStart(s.id)}
                title={`${s.faculty} · ${s.room}${s.isLab ? " · Lab" : ""}`}
                className="inline-flex cursor-grab select-none items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1 text-[12px] font-semibold text-white shadow-none transition-all duration-150"
              >
                {used && <span className="text-[11px] font-bold">✓ </span>}
                {s.name}
              </div>
            );
          })}
        </div>
      </Card>

      {/* ── Timetable Grid ── */}
      <Card bodyClassName="p-0">
        <div className="overflow-x-auto p-4">
          <table className="w-full min-w-[860px] border-collapse text-[12px]" style={{ tableLayout: "fixed" }}>
            <thead>
              <tr>
                <th className="w-[60px] border border-border bg-[#F9FAFB] px-3 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Day
                </th>
                {HOURS.map((_, i) => (
                  <th key={i} style={{ width: "calc((100% - 60px) / 7)" }} className="border border-border bg-[#F9FAFB] px-2 py-2.5 text-center text-[11px] font-semibold text-muted-foreground">
                    Hour {i + 1}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DAYS.map(day => (
                <tr key={day}>
                  <th className="w-[60px] border border-border bg-[#F9FAFB] px-3 py-2 text-left text-[12px] font-semibold text-foreground">
                    {day}
                  </th>
                  {HOURS.map(hour => {
                    const key  = `${day}-${hour}`;
                    const cell = grid[key];
                    const subj = cell ? subjects.find(s => s.id === cell.subjectId) : null;
                    const isOver = dragOver === key;

                    return (
                      <td
                        key={hour}
                        className="border border-border p-1 align-middle"
                        onDragOver={e => { e.preventDefault(); setDragOver(key); }}
                        onDragLeave={() => setDragOver(null)}
                        onDrop={() => onDrop(key)}
                      >
                        {subj ? (
                          <div
                            draggable
                            onDragStart={() => onCellDragStart(key)}
                            onMouseEnter={e => setTooltip({ key, x: e.clientX, y: e.clientY })}
                            onMouseLeave={() => setTooltip(null)}
                            className="group relative flex h-[52px] w-full cursor-grab items-center justify-center overflow-hidden rounded-lg border border-blue-200 bg-blue-50 px-1.5 py-1 text-center shadow-[0_2px_8px_rgba(37,99,235,0.18)] hover:shadow-[0_4px_14px_rgba(37,99,235,0.28)] transition-all duration-150"
                          >
                            <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-blue-600">
                              {subj.name}
                            </span>
                            <button
                              onMouseDown={e => { e.stopPropagation(); removeCell(key); }}
                              className="absolute right-1 top-1 hidden size-4 items-center justify-center rounded-full bg-white/90 text-gray-400 hover:text-red-500 group-hover:flex"
                            >
                              <X size={9} strokeWidth={2.5} />
                            </button>
                          </div>
                        ) : (
                          <div className={[
                            "flex h-[52px] w-full items-center justify-center rounded-lg border border-dashed transition-all duration-150 text-[13px]",
                            isOver
                              ? "border-blue-400 bg-blue-50 shadow-[0_0_0_3px_rgba(37,99,235,0.2)] text-blue-400"
                              : "border-border text-muted-foreground/40",
                          ].join(" ")}>
                            –
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ── Tooltip ── */}
      {tooltip && (() => {
        const cell = grid[tooltip.key];
        const subj = cell ? subjects.find(s => s.id === cell.subjectId) : null;
        if (!subj) return null;
        return (
          <div
            className="pointer-events-none fixed z-[9999] rounded-lg border border-border bg-white px-3 py-2 shadow-lg text-[12px]"
            style={{ left: tooltip.x + 12, top: tooltip.y - 10 }}
          >
            <p className="font-semibold text-foreground">{subj.name}</p>
            <p className="text-muted-foreground">{subj.faculty}</p>
            <p className="text-muted-foreground">{subj.room} · {subj.isLab ? "Lab" : "Theory"}</p>
          </div>
        );
      })()}
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Check, Plus, X } from "lucide-react";
import { useState, useMemo, useRef } from "react";
import { Button, Card, PageHeader } from "@/components/erp/ui";
import { toast } from "@/components/erp/toast";

export const Route = createFileRoute("/subject-assignment")({
  head: () => ({
    meta: [{ title: "Subject & Faculty Assign · AI & DS Department ERP" }],
  }),
  component: SubjectAssignment,
});

const SECTIONS = ["A", "B", "C", "D"];

interface Course {
  code: string;
  name: string;
  component: "Theory" | "Lab" | "Theory + Lab";
  credits: number;
}

const COURSES: Record<string, Course[]> = {
  "III-6": [
    { code: "U23AD467", name: "Deep Learning",        component: "Theory",       credits: 4 },
    { code: "U23AD468", name: "Computer Vision",      component: "Theory + Lab", credits: 5 },
    { code: "U23AD469", name: "NLP",                  component: "Theory",       credits: 4 },
    { code: "U23AD470", name: "Big Data Analytics",   component: "Theory",       credits: 3 },
    { code: "U23AD471", name: "CV Lab",               component: "Lab",          credits: 2 },
    { code: "U23AD472", name: "Elective I",           component: "Theory",       credits: 3 },
  ],
  "II-4": [
    { code: "U23AD412", name: "Data Structures",      component: "Theory",       credits: 4 },
    { code: "U23AD413", name: "OOP with Java",        component: "Theory + Lab", credits: 5 },
    { code: "U23AD414", name: "Design & Analysis",    component: "Theory",       credits: 4 },
    { code: "U23AD415", name: "Software Engineering", component: "Theory",       credits: 3 },
    { code: "U23AD416", name: "Python Lab",           component: "Lab",          credits: 2 },
    { code: "U23AD417", name: "Elective I",           component: "Theory",       credits: 3 },
    { code: "U23AD418", name: "Mathematics III",      component: "Theory",       credits: 4 },
  ],
  "I-2": [
    { code: "U23AD214", name: "Probability & Stats",  component: "Theory",       credits: 4 },
    { code: "U23AD215", name: "C Programming",        component: "Theory + Lab", credits: 5 },
    { code: "U23AD216", name: "Mathematics I",        component: "Theory",       credits: 4 },
    { code: "U23AD217", name: "Engineering Physics",  component: "Theory",       credits: 3 },
    { code: "U23AD218", name: "Technical English",    component: "Theory",       credits: 2 },
  ],
  "IV-8": [
    { code: "U23AD521", name: "NLP",                   component: "Theory + Lab", credits: 5 },
    { code: "U23AD556", name: "MLOps & Cloud",         component: "Theory",       credits: 3 },
    { code: "U23AD557", name: "Knowledge Engineering", component: "Theory",       credits: 3 },
    { code: "U23AD558", name: "Project Work",          component: "Lab",          credits: 6 },
    { code: "U23AD559", name: "Elective III",          component: "Theory",       credits: 3 },
  ],
};

interface Faculty { id: string; name: string; maxHrs: number; }

const FACULTY: Faculty[] = [
  { id: "AD1042", name: "Dr. S. Priya",    maxHrs: 20 },
  { id: "AD1088", name: "Dr. M. Kalpana",  maxHrs: 20 },
  { id: "AD1101", name: "Dr. V. Ramesh",   maxHrs: 20 },
  { id: "AD1126", name: "Dr. K. Anitha",   maxHrs: 20 },
  { id: "AD1147", name: "Mr. R. Dinesh",   maxHrs: 18 },
  { id: "AD1153", name: "Ms. B. Lavanya",  maxHrs: 18 },
  { id: "AD1168", name: "Dr. P. Gowtham",  maxHrs: 20 },
  { id: "AD1174", name: "Ms. S. Divya",    maxHrs: 18 },
  { id: "AD1189", name: "Mr. T. Karthik",  maxHrs: 16 },
  { id: "AD1192", name: "Dr. N. Bharathi", maxHrs: 20 },
];

type GridState = Record<string, string>;        /* fid OR "__ext__" */
type ExtNames  = Record<string, string>;        /* key → typed name  */
type EditingCell = string | null;

const INITIAL_GRID: GridState = {
  "A-U23AD467": "AD1042", "B-U23AD467": "AD1126",
  "C-U23AD467": "AD1101", "D-U23AD467": "AD1042",
  "A-U23AD468": "AD1147", "B-U23AD468": "AD1153", "D-U23AD468": "AD1042",
  "A-U23AD469": "AD1174", "B-U23AD469": "AD1168", "C-U23AD469": "AD1042",
  "A-U23AD470": "AD1126", "D-U23AD470": "AD1088",
};

const OTHERS_ID = "__ext__";

function SubjectAssignment() {
  const [year, setYear]         = useState("III");
  const [sem,  setSem]          = useState("6");
  const [grid, setGrid]         = useState<GridState>(INITIAL_GRID);
  const [extNames, setExtNames] = useState<ExtNames>({});
  const [editing, setEditing]   = useState<EditingCell>(null);
  const [editVal, setEditVal]   = useState("");
  const [dragOver, setDragOver] = useState<string | null>(null);
  const [tooltip, setTooltip]   = useState<{ key: string; x: number; y: number } | null>(null);

  const dragFaculty = useRef<string | null>(null);
  const dragCell    = useRef<string | null>(null);

  const courses = COURSES[`${year}-${sem}`] ?? [];

  const facultyLoad = useMemo(() => {
    const load: Record<string, number> = {};
    Object.entries(grid).forEach(([key, fid]) => {
      if (fid === OTHERS_ID) return; // external — skip load calc
      const code = key.split("-").slice(1).join("-");
      let credits = 0;
      Object.values(COURSES).forEach(list => {
        const c = list.find(x => x.code === code);
        if (c) credits = c.credits;
      });
      load[fid] = (load[fid] ?? 0) + credits;
    });
    return load;
  }, [grid]);

  const placedIds = useMemo(() => new Set(Object.values(grid)), [grid]);

  function onChipDragStart(fid: string) { dragFaculty.current = fid; dragCell.current = null; }
  function onCellDragStart(key: string) { dragCell.current = key; dragFaculty.current = null; }

  function onDrop(targetKey: string) {
    if (dragFaculty.current === OTHERS_ID) {
      // open inline input for external name
      setGrid(prev => ({ ...prev, [targetKey]: OTHERS_ID }));
      setExtNames(prev => ({ ...prev, [targetKey]: "" }));
      setEditVal("");
      setEditing(targetKey);
    } else if (dragFaculty.current) {
      setGrid(prev => ({ ...prev, [targetKey]: dragFaculty.current! }));
    } else if (dragCell.current && dragCell.current !== targetKey) {
      setGrid(prev => {
        const next = { ...prev };
        const moving = next[dragCell.current!];
        if (moving) { next[targetKey] = moving; delete next[dragCell.current!]; }
        return next;
      });
    }
    dragFaculty.current = null; dragCell.current = null; setDragOver(null);
  }

  function confirmExt(key: string) {
    const name = editVal.trim();
    if (!name) { removeCell(key); } else { setExtNames(prev => ({ ...prev, [key]: name })); }
    setEditing(null); setEditVal("");
  }

  function removeCell(key: string) {
    setGrid(prev => { const n = { ...prev }; delete n[key]; return n; });
    setExtNames(prev => { const n = { ...prev }; delete n[key]; return n; });
    if (editing === key) { setEditing(null); setEditVal(""); }
  }

  return (
    <>
      <PageHeader
        title="Subject & Faculty Assign"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => toast("info", "Saved", "Allocation saved as draft.")}>Save</Button>
            <Button variant="primary" onClick={() => toast("success", "Published", "Allocation published successfully.")}>Publish</Button>
          </div>
        }
      />

      {/* Filters */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5">
          <label className="text-[11.5px] font-medium text-muted-foreground">Year</label>
          <select
            value={year}
            onChange={e => setYear(e.target.value)}
            className="h-8 rounded-sm border border-input bg-surface px-2 text-[12.5px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          >
            {["I","II","III","IV"].map(v => <option key={v}>{v}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-1.5">
          <label className="text-[11.5px] font-medium text-muted-foreground">Semester</label>
          <select
            value={sem}
            onChange={e => setSem(e.target.value)}
            className="h-8 rounded-sm border border-input bg-surface px-2 text-[12.5px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          >
            {["1","2","3","4","5","6","7","8"].map(v => <option key={v}>{v}</option>)}
          </select>
        </div>
      </div>

      {/* Faculty Panel */}
      <Card className="mb-4">
        <p className="mb-3 text-[12.5px] font-semibold text-foreground">
          Faculty — AI &amp; Data Science Department
        </p>
        <div className="flex flex-wrap gap-2">
          {FACULTY.map(f => {
            const load = facultyLoad[f.id] ?? 0;
            const placed = placedIds.has(f.id);
            return (
              <div
                key={f.id}
                draggable
                onDragStart={() => onChipDragStart(f.id)}
                className="inline-flex cursor-grab select-none items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-[12px] font-semibold text-white transition-all duration-150"
              >
                {placed && <span className="text-[11px] font-bold">✓ </span>}
                <span>{f.name}</span>
                <span className="ml-1 text-[10.5px] font-normal text-blue-200">{load}/{f.maxHrs} h</span>
              </div>
            );
          })}
          {/* Others chip */}
          <div
            draggable
            onDragStart={() => onChipDragStart(OTHERS_ID)}
            className="inline-flex cursor-grab select-none items-center gap-1.5 rounded-lg border border-dashed border-gray-400 bg-gray-50 px-3 py-1.5 text-[12px] font-medium text-gray-500 transition-all duration-150 hover:bg-gray-100"
          >
            <Plus size={12} strokeWidth={2.5} />
            <span>Others</span>
          </div>
        </div>
      </Card>

      {/* Assignment Matrix */}
      <Card bodyClassName="p-0">
        <div className="overflow-x-auto p-4">
          {courses.length === 0 ? (
            <p className="py-8 text-center text-[13px] text-muted-foreground">
              No courses defined for Year {year} · Semester {sem}.
            </p>
          ) : (
            <table className="w-full border-collapse text-[12px]" style={{ tableLayout: "fixed", minWidth: `${60 + courses.length * 130}px` }}>
              <thead>
                <tr>
                  <th className="w-[60px] border border-border bg-[#F9FAFB] px-3 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Sec
                  </th>
                  {courses.map(c => (
                    <th key={c.code} style={{ width: 130 }} className="border border-border bg-[#F9FAFB] px-2 py-2 text-center">
                      <p className="text-[11.5px] font-semibold text-foreground leading-tight">{c.name}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{c.code}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SECTIONS.map(sec => (
                  <tr key={sec}>
                    <th className="border border-border bg-[#F9FAFB] px-3 py-2 text-left text-[12px] font-semibold text-foreground">
                      {sec}
                    </th>
                    {courses.map(c => {
                      const key      = `${sec}-${c.code}`;
                      const fid      = grid[key];
                      const fac      = (!fid || fid === OTHERS_ID) ? null : FACULTY.find(f => f.id === fid);
                      const isExt     = fid === OTHERS_ID;
                      const extName   = isExt ? (extNames[key] ?? "") : "";
                      const isEditing = editing === key;
                      const isOver   = dragOver === key;

                      return (
                        <td
                          key={c.code}
                          className="border border-border p-1 align-middle"
                          onDragOver={e => { e.preventDefault(); setDragOver(key); }}
                          onDragLeave={() => setDragOver(null)}
                          onDrop={() => onDrop(key)}
                        >
                          {(fac || isExt) ? (
                            <div
                              draggable={!isEditing}
                              onDragStart={() => !isEditing && onCellDragStart(key)}
                              onMouseEnter={e => !isExt && setTooltip({ key, x: e.clientX, y: e.clientY })}
                              onMouseLeave={() => setTooltip(null)}
                              className={[
                                "group relative flex h-[52px] w-full cursor-grab items-center justify-center overflow-hidden rounded-lg border px-1.5 py-1 text-center transition-all duration-150",
                                isExt
                                  ? "border-blue-200 bg-blue-50 shadow-[0_2px_8px_rgba(37,99,235,0.18)] hover:shadow-[0_4px_14px_rgba(37,99,235,0.28)]"
                                  : (fid && FACULTY.find(f=>f.id===fid) && (facultyLoad[fid!]??0) > FACULTY.find(f=>f.id===fid)!.maxHrs)
                                    ? "border-orange-300 bg-orange-50 shadow-[0_2px_8px_rgba(234,88,12,0.2)]"
                                    : "border-blue-200 bg-blue-50 shadow-[0_2px_8px_rgba(37,99,235,0.18)] hover:shadow-[0_4px_14px_rgba(37,99,235,0.28)]",
                              ].join(" ")}
                            >
                              {!isExt && fid && (facultyLoad[fid]??0) > (FACULTY.find(f=>f.id===fid)?.maxHrs??99) && (
                                <span className="absolute left-1 top-1 text-[10px] text-orange-500">⚠</span>
                              )}
                              {isExt && isEditing ? (
                                <div className="flex w-full items-center gap-1 px-1">
                                  <input
                                    autoFocus
                                    value={editVal}
                                    onChange={e => setEditVal(e.target.value)}
                                    onKeyDown={e => { if (e.key === "Enter") confirmExt(key); if (e.key === "Escape") { removeCell(key); } }}
                                    onBlur={() => confirmExt(key)}
                                    placeholder="Enter faculty name..."
                                    className="min-w-0 flex-1 rounded border border-blue-300 bg-white px-1.5 py-0.5 text-[11px] text-foreground outline-none focus:border-blue-500"
                                  />
                                  <button
                                    onMouseDown={e => { e.preventDefault(); confirmExt(key); }}
                                    className="flex size-5 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white"
                                  >
                                    <Check size={9} strokeWidth={3} />
                                  </button>
                                </div>
                              ) : isExt ? (
                                <>
                                  <span
                                    className="line-clamp-2 cursor-text text-[11px] font-medium italic leading-tight text-blue-700"
                                    onDoubleClick={() => { setEditing(key); setEditVal(extName); }}
                                  >
                                    {extName || "(unnamed)"}
                                  </span>
                                  <span className="absolute left-1 top-1 rounded bg-blue-100 px-1 text-[8px] font-semibold uppercase tracking-wide text-blue-400">ext</span>
                                </>
                              ) : (
                                <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-blue-700">
                                  {fac!.name}
                                </span>
                              )}
                              <button
                                onMouseDown={e => { e.stopPropagation(); removeCell(key); }}
                                className="absolute right-1 top-1 hidden size-4 items-center justify-center rounded-full bg-white/90 text-gray-400 hover:text-red-500 group-hover:flex"
                              >
                                <X size={9} strokeWidth={2.5} />
                              </button>
                            </div>
                          ) : (
                            <div className={[
                              "flex h-[52px] w-full items-center justify-center rounded-lg border border-dashed text-[13px] transition-all duration-150",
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
          )}
        </div>
      </Card>

      {/* Tooltip */}
      {tooltip && (() => {
        const fid  = grid[tooltip.key];
        if (!fid || fid === OTHERS_ID) return null;
        const fac  = FACULTY.find(f => f.id === fid);
        if (!fac) return null;
        const code = tooltip.key.split("-").slice(1).join("-");
        let course: Course | undefined;
        Object.values(COURSES).forEach(list => { const c = list.find(x => x.code === code); if (c) course = c; });
        const load = facultyLoad[fid] ?? 0;
        const fObj = FACULTY.find(f => f.id === fid);
        const over = fObj ? load > fObj.maxHrs : false;
        if (!course) return null;
        return (
          <div
            className="pointer-events-none fixed z-[9999] rounded-lg border border-border bg-white px-3 py-2 shadow-lg text-[12px]"
            style={{ left: tooltip.x + 12, top: tooltip.y - 10 }}
          >
            <p className="font-semibold text-foreground">{fac.name}</p>
            <p className="text-muted-foreground">{course.component} · {course.credits} credits</p>
            <p className={over ? "text-orange-600 font-medium" : "text-muted-foreground"}>
              {over ? `⚠ Overloaded: ${load}/${fObj!.maxHrs} hrs` : `Load: ${load}/${fObj!.maxHrs} hrs`}
            </p>
          </div>
        );
      })()}
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useState, useMemo, useRef } from "react";
import { Button, Card, PageHeader } from "@/components/erp/ui";
import { toast } from "@/components/erp/toast";

export const Route = createFileRoute("/advisor-assign")({
  head: () => ({ meta: [{ title: "Advisor Assign · AI & DS Department ERP" }] }),
  component: AdvisorAssign,
});

const SECTIONS = ["A", "B", "C", "D"];
const ROLES    = ["Class Advisor", "Mentor 1", "Mentor 2"] as const;
type Role = typeof ROLES[number];

interface Faculty { id: string; name: string; dept: string; }

const FACULTY: Faculty[] = [
  { id: "AD1042", name: "Dr. S. Priya",    dept: "AI & DS" },
  { id: "AD1088", name: "Dr. M. Kalpana",  dept: "AI & DS" },
  { id: "AD1101", name: "Dr. V. Ramesh",   dept: "AI & DS" },
  { id: "AD1126", name: "Dr. K. Anitha",   dept: "AI & DS" },
  { id: "AD1147", name: "Mr. R. Dinesh",   dept: "AI & DS" },
  { id: "AD1153", name: "Ms. B. Lavanya",  dept: "AI & DS" },
  { id: "AD1168", name: "Dr. P. Gowtham",  dept: "AI & DS" },
  { id: "AD1174", name: "Ms. S. Divya",    dept: "AI & DS" },
  { id: "AD1189", name: "Mr. T. Karthik",  dept: "AI & DS" },
];

/* cellKey = "Section-Role" */
type GridState = Record<string, string>;

const INITIAL_GRID: GridState = {
  "A-Class Advisor": "AD1042", "A-Mentor 1": "AD1147", "A-Mentor 2": "AD1153",
  "B-Class Advisor": "AD1088", "B-Mentor 1": "AD1174",
  "C-Class Advisor": "AD1101", "C-Mentor 1": "AD1168", "C-Mentor 2": "AD1189",
};

function AdvisorAssign() {
  const [year, setYear]         = useState("III");
  const [grid, setGrid]         = useState<GridState>(INITIAL_GRID);
  const [dragOver, setDragOver] = useState<string | null>(null);
  const [tooltip, setTooltip]   = useState<{ key: string; x: number; y: number } | null>(null);

  const dragFaculty = useRef<string | null>(null);
  const dragCell    = useRef<string | null>(null);

  const facultyLoad = useMemo(() => {
    const load: Record<string, number> = {};
    Object.values(grid).forEach(fid => { load[fid] = (load[fid] ?? 0) + 1; });
    return load;
  }, [grid]);

  const advisorCount = useMemo(() => {
    const cnt: Record<string, number> = {};
    Object.entries(grid).forEach(([key, fid]) => {
      if (key.endsWith("Class Advisor")) cnt[fid] = (cnt[fid] ?? 0) + 1;
    });
    return cnt;
  }, [grid]);

  const placedIds = useMemo(() => new Set(Object.values(grid)), [grid]);

  function onChipDragStart(fid: string) { dragFaculty.current = fid; dragCell.current = null; }
  function onCellDragStart(key: string) { dragCell.current = key; dragFaculty.current = null; }

  function onDrop(targetKey: string) {
    if (dragFaculty.current) {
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

  function removeCell(key: string) {
    setGrid(prev => { const n = { ...prev }; delete n[key]; return n; });
  }

  return (
    <>
      <PageHeader
        title="Advisor Assign"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => toast("info", "Saved", "Advisor assignments saved as draft.")}>Save</Button>
            <Button variant="primary" onClick={() => toast("success", "Published", "Advisor assignments published.")}>Publish</Button>
          </div>
        }
      />

      {/* Year filter only */}
      <div className="mb-4 flex items-center gap-1.5">
        <label className="text-[11.5px] font-medium text-muted-foreground">Year</label>
        <select value={year} onChange={e => setYear(e.target.value)}
          className="h-8 rounded-sm border border-input bg-surface px-2 text-[12.5px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/15">
          {["I","II","III","IV"].map(v => <option key={v}>{v}</option>)}
        </select>
      </div>

      {/* Faculty Panel */}
      <Card className="mb-4">
        <p className="mb-3 text-[12.5px] font-semibold text-foreground">
          Faculty — AI &amp; Data Science Department
        </p>
        <div className="flex flex-wrap gap-2">
          {FACULTY.map(f => {
            const placed = placedIds.has(f.id);
            const load   = facultyLoad[f.id] ?? 0;
            return (
              <div key={f.id} draggable onDragStart={() => onChipDragStart(f.id)}
                className="inline-flex cursor-grab select-none items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-[12px] font-semibold text-white transition-all duration-150">
                {placed && <span className="text-[11px] font-bold">✓ </span>}
                <span>{f.name}</span>
                {load > 0 && <span className="ml-1 text-[10.5px] font-normal text-blue-200">{load} assigned</span>}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Assignment Matrix */}
      <Card bodyClassName="p-0">
        <div className="overflow-x-auto p-4">
          <table className="w-full border-collapse text-[12px]" style={{ tableLayout: "fixed", minWidth: 520 }}>
            <thead>
              <tr>
                <th className="w-[70px] border border-border bg-[#F9FAFB] px-3 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Sec</th>
                {ROLES.map(role => (
                  <th key={role} className="border border-border bg-[#F9FAFB] px-2 py-2.5 text-center text-[11.5px] font-semibold text-foreground">{role}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SECTIONS.map(sec => (
                <tr key={sec}>
                  <th className="border border-border bg-[#F9FAFB] px-3 py-2 text-left text-[12px] font-semibold text-foreground">{sec}</th>
                  {ROLES.map(role => {
                    const key      = `${sec}-${role}`;
                    const fid      = grid[key];
                    const fac      = fid ? FACULTY.find(f => f.id === fid) : null;
                    const isOver   = dragOver === key;
                    const overload = fid && role === "Class Advisor" && (advisorCount[fid] ?? 0) > 1;

                    return (
                      <td key={role} className="border border-border p-1 align-middle"
                        onDragOver={e => { e.preventDefault(); setDragOver(key); }}
                        onDragLeave={() => setDragOver(null)}
                        onDrop={() => onDrop(key)}>
                        {fac ? (
                          <div
                            draggable
                            onDragStart={() => onCellDragStart(key)}
                            onMouseEnter={e => setTooltip({ key, x: e.clientX, y: e.clientY })}
                            onMouseLeave={() => setTooltip(null)}
                            className={[
                              "group relative flex h-[52px] w-full cursor-grab items-center justify-center overflow-hidden rounded-lg border px-1.5 py-1 text-center transition-all duration-150",
                              overload
                                ? "border-orange-300 bg-orange-50 shadow-[0_2px_8px_rgba(234,88,12,0.2)]"
                                : "border-blue-200 bg-blue-50 shadow-[0_2px_8px_rgba(37,99,235,0.18)] hover:shadow-[0_4px_14px_rgba(37,99,235,0.28)]",
                            ].join(" ")}
                          >
                            {overload && <span className="absolute left-1 top-1 text-[10px] text-orange-500">⚠</span>}
                            <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-blue-700">
                              {fac.name}
                            </span>
                            <button onMouseDown={e => { e.stopPropagation(); removeCell(key); }}
                              className="absolute right-1 top-1 hidden size-4 items-center justify-center rounded-full bg-white/90 text-gray-400 hover:text-red-500 group-hover:flex">
                              <X size={9} strokeWidth={2.5} />
                            </button>
                          </div>
                        ) : (
                          <div className={[
                            "flex h-[52px] w-full items-center justify-center rounded-lg border border-dashed text-[13px] transition-all duration-150",
                            isOver ? "border-blue-400 bg-blue-50 shadow-[0_0_0_3px_rgba(37,99,235,0.2)] text-blue-400" : "border-border text-muted-foreground/40",
                          ].join(" ")}>–</div>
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

      {/* Tooltip */}
      {tooltip && (() => {
        const fid = grid[tooltip.key];
        if (!fid) return null;
        const fac  = FACULTY.find(f => f.id === fid);
        if (!fac) return null;
        const load = facultyLoad[fid] ?? 0;
        const adv  = advisorCount[fid] ?? 0;
        return (
          <div className="pointer-events-none fixed z-[9999] rounded-lg border border-border bg-white px-3 py-2 shadow-lg text-[12px]"
            style={{ left: tooltip.x + 12, top: tooltip.y - 10 }}>
            <p className="font-semibold text-foreground">{fac.name}</p>
            <p className="text-muted-foreground">{fac.dept}</p>
            <p className="text-muted-foreground">Currently advising {load} section{load !== 1 ? "s" : ""}</p>
            {adv > 1 && <p className="font-medium text-orange-600">⚠ Class Advisor for {adv} sections</p>}
          </div>
        );
      })()}
    </>
  );
}

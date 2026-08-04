import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Bell, ChevronDown, GraduationCap, LogOut, Menu, Search, Settings, User, X } from "lucide-react";
import { useState, useRef, useEffect, type ReactNode } from "react";
import { navGroups } from "./nav";
import { cn } from "@/lib/utils";
import { ToastProvider } from "./toast";

function SidebarContent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate  = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="flex h-full flex-col bg-sidebar">
      {/* Logo */}
      <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-sidebar-border px-4">
        <div className="flex size-8 items-center justify-center rounded-sm bg-primary">
          <GraduationCap className="size-[18px] text-primary-foreground" strokeWidth={2} />
        </div>
        <div className="leading-tight">
          <p className="text-[13px] font-semibold tracking-tight">Kongu ERP</p>
          <p className="text-[10.5px] text-muted-foreground">Head of Department</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3">
        {navGroups.map((group) => (
          <div key={group.title} className="mb-4">
            <p className="erp-label px-2 pb-1.5">{group.title}</p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={cn(
                        "group flex items-center gap-2.5 rounded-sm px-2 py-[7px] text-[13px] transition-colors",
                        active
                          ? "bg-accent font-semibold text-primary"
                          : "text-foreground/80 hover:bg-muted hover:text-foreground",
                      )}
                    >
                      <item.icon
                        className={cn("size-4 shrink-0", active ? "text-primary" : "text-muted-foreground")}
                        strokeWidth={1.75}
                      />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge ? (
                        <span
                          className={cn(
                            "erp-num inline-flex min-w-[18px] items-center justify-center rounded-full px-1 py-px text-[10.5px] font-semibold",
                            active
                              ? "bg-primary text-primary-foreground"
                              : "bg-primary-softer text-primary",
                          )}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Profile block — sidebar bottom */}
      <div ref={profileRef} className="relative shrink-0 border-t border-sidebar-border p-3">
        <button
          onClick={() => setProfileOpen((o) => !o)}
          className="flex w-full items-center gap-2.5 rounded-sm px-2.5 py-2 transition-colors hover:bg-muted"
          aria-expanded={profileOpen}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-[12px] font-bold text-white">
            RS
          </span>
          <span className="min-w-0 flex-1 text-left leading-tight">
            <span className="block truncate text-[13px] font-semibold text-foreground">Dr. R. Saravanan</span>
            <span className="block truncate text-[10.5px] text-muted-foreground">HoD · AI &amp; DS</span>
          </span>
          <ChevronDown
            className={cn("size-3.5 shrink-0 text-muted-foreground transition-transform duration-150", profileOpen && "rotate-180")}
            strokeWidth={2.5}
          />
        </button>

        {profileOpen && (
          <div className="absolute bottom-[calc(100%+4px)] left-3 right-3 z-50 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
            <div className="border-b border-gray-100 px-4 py-3">
              <p className="text-[13px] font-semibold text-gray-900">Dr. R. Saravanan</p>
              <p className="mt-0.5 text-[11.5px] text-gray-400">hod.aids@kongu.edu</p>
            </div>
            <div className="py-1">
              <button
                onClick={() => setProfileOpen(false)}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-gray-700 transition-colors hover:bg-gray-50"
              >
                <User className="size-4 text-gray-400" strokeWidth={1.75} />
                My Profile
              </button>
              <button
                onClick={() => setProfileOpen(false)}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-gray-700 transition-colors hover:bg-gray-50"
              >
                <Settings className="size-4 text-gray-400" strokeWidth={1.75} />
                Settings
              </button>
            </div>
            <div className="border-t border-gray-100 py-1">
              <button
                onClick={() => { navigate({ to: "/" }); setProfileOpen(false); }}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-red-500 transition-colors hover:bg-red-50"
              >
                <LogOut className="size-4" strokeWidth={1.75} />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const ALL_ROUTES = [
  { label: "Dashboard", to: "/", hint: "Overview" },
  { label: "Subject & Faculty Assignment", to: "/subject-assignment", hint: "Academics" },
  { label: "Timetable Management", to: "/timetable", hint: "Academics" },
  { label: "Department Results", to: "/results", hint: "Academics" },
  { label: "Leave Approval", to: "/leave", hint: "Approvals" },
  { label: "Bonafide Approval", to: "/bonafide", hint: "Approvals" },
  { label: "Purchase Proposal", to: "/purchase-proposal", hint: "Approvals" },
  { label: "Service Proposal", to: "/service-proposal", hint: "Approvals" },
  { label: "Appraisal Approval", to: "/appraisal", hint: "Approvals" },
  { label: "On Duty Approval", to: "/on-duty", hint: "Approvals" },
  { label: "Venue Booking", to: "/venue-booking", hint: "Administration" },
  { label: "Announcements", to: "/announcements", hint: "Administration" },
];

function Header({ onMenu }: { onMenu: () => void }) {
  const navigate = useNavigate();

  /* ── search ── */
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const suggestions = query.trim().length > 0
    ? ALL_ROUTES.filter((r) =>
        r.label.toLowerCase().includes(query.toLowerCase()) ||
        r.hint.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  /* ── notifications ── */
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const notifications = [
    { id: 1, text: "Dr. M. Kalpana submitted a leave request", time: "9:15 AM", unread: true },
    { id: 2, text: "Bonafide request from Sneha R. pending approval", time: "10:05 AM", unread: true },
    { id: 3, text: "Purchase proposal POP-2291 awaiting review", time: "Yesterday", unread: false },
  ];
  const unreadCount = notifications.filter((n) => n.unread).length;

  /* close dropdowns on outside click */
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchFocused(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  /* close on Escape */
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setNotifOpen(false);
        setSearchFocused(false);
        setQuery("");
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  function navigateTo(to: string) {
    navigate({ to: to as "/" });
    setQuery("");
    setSearchFocused(false);
  }

  const showSuggestions = searchFocused && suggestions.length > 0;

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-4 border-b border-[#E5E7EB] bg-white px-6 lg:px-8">

      {/* ── mobile menu trigger ── */}
      <button
        onClick={onMenu}
        className="-ml-1 flex size-9 items-center justify-center rounded-xl text-gray-500 transition-colors hover:bg-gray-100 lg:hidden"
        aria-label="Open navigation"
      >
        <Menu className="size-5" strokeWidth={1.75} />
      </button>

      {/* ── search ── */}
      <div ref={searchRef} className="relative flex-1">
        <div
          className={cn(
            "flex h-10 items-center gap-2.5 rounded-xl border bg-gray-50 px-3.5 transition-all",
            searchFocused
              ? "border-primary bg-white shadow-[0_0_0_3px_oklch(0.5462_0.2154_263.5/0.12)]"
              : "border-gray-200 hover:border-gray-300",
          )}
        >
          <Search
            className={cn(
              "size-4 shrink-0 transition-colors",
              searchFocused ? "text-primary" : "text-gray-400",
            )}
            strokeWidth={2}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && suggestions.length > 0) navigateTo(suggestions[0].to);
            }}
            placeholder="Search students, faculty, subjects, course codes…"
            className="flex-1 bg-transparent text-[13px] text-gray-900 outline-none placeholder:text-gray-400"
            aria-label="Global search"
          />
          {query && (
            <button
              onClick={() => { setQuery(""); setSearchFocused(false); }}
              className="flex size-5 items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-gray-300"
              aria-label="Clear search"
            >
              <X className="size-3" strokeWidth={2.5} />
            </button>
          )}
        </div>

        {/* suggestions dropdown */}
        {showSuggestions && (
          <div className="absolute left-0 top-[calc(100%+6px)] z-50 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
            <p className="px-4 pb-1 pt-2.5 text-[10.5px] font-semibold uppercase tracking-wider text-gray-400">
              Modules
            </p>
            {suggestions.slice(0, 6).map((s) => (
              <button
                key={s.to}
                onClick={() => navigateTo(s.to)}
                className="flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-gray-50"
              >
                <span className="text-[13px] font-medium text-gray-800">{s.label}</span>
                <span className="text-[11px] text-gray-400">{s.hint}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── right actions ── */}
      <div className="flex shrink-0 items-center gap-1.5">

        {/* notification bell */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setNotifOpen((o) => !o)}
            className="relative flex size-9 items-center justify-center rounded-xl text-gray-500 transition-colors hover:bg-gray-100"
            aria-label="Notifications"
            aria-expanded={notifOpen}
          >
            <Bell className="size-[18px]" strokeWidth={1.75} />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-80 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                <p className="text-[13px] font-semibold text-gray-900">Notifications</p>
                <span className="rounded-md bg-primary-softer px-1.5 py-0.5 text-[11px] font-semibold text-primary">
                  {unreadCount} new
                </span>
              </div>
              <ul>
                {notifications.map((n) => (
                  <li
                    key={n.id}
                    className={cn(
                      "flex items-start gap-3 px-4 py-3 transition-colors hover:bg-gray-50",
                      n.unread && "bg-primary-softer/40",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-1.5 size-1.5 shrink-0 rounded-full",
                        n.unread ? "bg-primary" : "bg-transparent",
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] leading-snug text-gray-700">{n.text}</p>
                      <p className="mt-0.5 text-[11px] text-gray-400">{n.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-gray-100 px-4 py-2.5">
                <button
                  onClick={() => { navigate({ to: "/leave" }); setNotifOpen(false); }}
                  className="w-full text-center text-[12px] font-medium text-primary hover:underline"
                >
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}

export function ErpShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] border-r border-sidebar-border lg:block">
        <SidebarContent />
      </aside>

      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-foreground/25" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[268px] border-r border-sidebar-border">
            <button
              onClick={() => setOpen(false)}
              className="absolute -right-9 top-3 rounded-sm bg-surface p-1.5 text-foreground"
              aria-label="Close navigation"
            >
              <X className="size-4" strokeWidth={1.75} />
            </button>
            <SidebarContent />
          </div>
        </div>
      ) : null}

      <div className="lg:pl-[248px]">
        <Header onMenu={() => setOpen(true)} />
        <main className="mx-auto max-w-[1500px] px-4 py-5 lg:px-6 lg:py-6">{children}</main>
        <ToastProvider />
      </div>
    </div>
  );
}

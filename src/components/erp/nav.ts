import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  BarChart3,
  ShoppingCart,
  Award,
  FileBadge,
  CalendarOff,
  ClipboardCheck,
  Building2,
  Megaphone,
  GraduationCap,
  IdCard,
  FileCheck,
  UserCheck,
  FileBarChart2,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  to: string;
  icon: LucideIcon;
  badge?: number;
};

export type NavGroup = {
  title: string;
  items: NavItem[];
};

export const navGroups: NavGroup[] = [
  {
    title: "Overview",
    items: [{ label: "Dashboard", to: "/", icon: LayoutDashboard }],
  },
  {
    title: "Academics",
    items: [
      { label: "Student Management",       to: "/student-management", icon: GraduationCap },
      { label: "Faculty Management",       to: "/faculty-management", icon: IdCard },
      { label: "Subject & Faculty Assign", to: "/subject-assignment", icon: BookOpen },
      { label: "Advisor Assign",           to: "/advisor-assign",     icon: UserCheck },
      { label: "Timetable Management",     to: "/timetable",          icon: CalendarDays },
      { label: "Department Results",       to: "/results",            icon: BarChart3 },
    ],
  },
  {
    title: "Approvals",
    items: [
      { label: "Leave Approval",    to: "/leave",             icon: CalendarOff,    badge: 7 },
      { label: "On Duty Approval",  to: "/on-duty",           icon: ClipboardCheck, badge: 5 },
      { label: "Bonafide Approval", to: "/bonafide",          icon: FileBadge,      badge: 9 },
      { label: "No Due Request",    to: "/no-due",            icon: FileCheck,      badge: 3 },
      { label: "Proposals Approval",to: "/purchase-proposal", icon: ShoppingCart,   badge: 6 },
      { label: "Appraisal Approval",to: "/appraisal",         icon: Award,          badge: 11 },
    ],
  },
  {
    title: "Administration",
    items: [
      { label: "Venue Booking", to: "/venue-booking", icon: Building2 },
      { label: "Announcements", to: "/announcements", icon: Megaphone },
      { label: "Reports",       to: "/reports",       icon: FileBarChart2 },
    ],
  },
];

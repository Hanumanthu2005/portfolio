import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const PROJECT_INFO = [
  {
    id: 0,
    name: "MediQueue",
    image: "/assets/project/mediqueue.svg",
    description:
      "A Java Spring Boot-based online doctor appointment platform that simplifies doctor discovery, appointment scheduling, and patient management.",
    link: "https://github.com/Hanumanthu2005/MeduQueue",
    live: null,
    bullets: [
      "Doctor discovery and appointment scheduling workflow",
      "Patient management with structured appointment records",
      "RESTful backend APIs built with Spring Boot",
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "MySQL"],
  },
  {
    id: 1,
    name: "AttendX",
    image: "/assets/project/attendx.svg",
    description:
      "A QR-based student attendance management system that automates attendance marking, tracking, and record management through secure QR code scanning.",
    link: null,
    live: null,
    bullets: [
      "QR-based attendance marking for students",
      "Secure scanning flow with student and attendance records",
      "Automated attendance tracking and management",
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "MySQL"],
  },
  {
    id: 2,
    name: "CloudBite",
    image: "/assets/project/cloudbite.svg",
    description:
      "An e-commerce platform for cloud kitchens that enables customers to browse menus, place food orders, and manage their purchases through a seamless online experience.",
    link: null,
    live: null,
    bullets: [
      "Online menu browsing and food ordering experience",
      "Customer purchase and order management",
      "Backend services designed around a practical e-commerce workflow",
    ],
    tech: ["Java", "Spring Boot", "React", "JavaScript", "MySQL"],
  },
];

export const FRONTEND_SKILLS = [
  { name: "JavaScript", color: "rgb(254 249 195)", darkColor: "rgba(234, 179, 8, 0.2)" },
  { name: "React", color: "rgb(219 234 254)", darkColor: "rgba(59, 130, 246, 0.2)" },
];

export const BACKEND_SKILLS = [
  { name: "Java", color: "rgb(224 231 255)", darkColor: "rgba(99, 102, 241, 0.2)" },
  { name: "Spring Boot", color: "rgb(220 252 231)", darkColor: "rgba(16, 185, 129, 0.2)" },
  { name: "Spring Security", color: "rgb(254 226 226)", darkColor: "rgba(239, 68, 68, 0.2)" },
  { name: "Spring AI", color: "rgb(224 231 255)", darkColor: "rgba(79, 70, 229, 0.2)" },
  { name: "MySQL", color: "rgb(207 250 254)", darkColor: "rgba(6, 182, 212, 0.2)" },
];

export const DEVOPS_SKILLS = [
  { name: "Docker", color: "rgb(219 234 254)", darkColor: "rgba(59, 130, 246, 0.2)" },
  { name: "Git", color: "rgb(254 226 226)", darkColor: "rgba(239, 68, 68, 0.2)" },
  { name: "GitHub", color: "rgb(229 231 235)", darkColor: "rgba(107, 114, 128, 0.2)" },
];

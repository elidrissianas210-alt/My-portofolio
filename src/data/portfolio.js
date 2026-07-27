import {
  FaBootstrap,
  FaGithub,
  FaGitAlt,
  FaLaravel,
  FaReact,
} from "react-icons/fa";
import { SiJavascript, SiMysql, SiRedux, SiTailwindcss } from "react-icons/si";
import {
  FiActivity,
  FiCalendar,
  FiCode,
  FiLayout,
  FiLayers,
  FiPenTool,
  FiZap,
} from "react-icons/fi";
import profileImage from "../assets/profile-photo.png";
import rentspotImage from "../assets/project-rentspot.png";
import rentspotLanding from "../assets/project-rentspot-landing.svg";
import rentspotAdmin from "../assets/project-rentspot-admin.svg";
import fittrackImage from "../assets/project-fittrack.png";
import notesImage from "../assets/project-notes-api.png";
import notesDashboardOne from "../assets/project-notes-api-dashboard-1.svg";
import notesDashboardTwo from "../assets/project-notes-api-dashboard-2.svg";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const profile = {
  name: "Anas Elidrissi",
  role: "Full Stack Developer | React & Laravel",
  image: profileImage,
};

export const skills = [
  { name: "React", icon: FaReact, level: "Component architecture" },
  { name: "JavaScript", icon: SiJavascript, level: "ES6+ & app logic" },
  { name: "Tailwind CSS", icon: SiTailwindcss, level: "Responsive UI" },
  { name: "Bootstrap", icon: FaBootstrap, level: "Fast layouts" },
  { name: "Redux Toolkit", icon: SiRedux, level: "State management" },
  { name: "Laravel", icon: FaLaravel, level: "REST API development" },
  { name: "MySQL", icon: SiMysql, level: "Relational databases" },
  { name: "Git", icon: FaGitAlt, level: "Version control" },
  { name: "GitHub", icon: FaGithub, level: "Project workflow" },
];

export const stackGroups = [
  {
    title: "Frontend",
    icon: FaReact,
    items: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    icon: FaLaravel,
    items: ["Laravel", "REST API Design", "Authentication", "CRUD Systems"],
  },
  {
    title: "Database",
    icon: SiMysql,
    items: ["MySQL", "Data Modeling", "Relations", "Query Logic"],
  },
  {
    title: "Tools",
    icon: FaGitAlt,
    items: ["Git", "GitHub", "VS Code", "Deployment Flow"],
  },
];

export const projects = [
  {
    title: "RentSpot",
    subtitle: "Sports field reservation platform",
    description:
      "A booking experience for discovering fields, reviewing availability, and reserving time slots through a clean responsive flow.",
    tags: ["React", "Laravel", "MySQL",'Redux Toolkit'],
    image: rentspotImage,
    images: [rentspotLanding, rentspotAdmin],
    accent: "from-teal-300/30 to-emerald-400/10",
    icon: FiCalendar,
    github: "https://github.com/Anasdev102/RentSpot",
    demo: "#contact",
  },
  {
    title: "FitTrack",
    subtitle: "Fitness club management system",
    description:
      "A dashboard concept for managing members, coaches, subscriptions, attendance, and performance indicators in one operational view.",
    tags: ['React', 'Laravel', 'Redux Toolkit', 'MySQL'],
    image: fittrackImage,
    accent: "from-indigo-300/30 to-sky-400/10",
    icon: FiActivity,
    github: "https://github.com/Anasdev102/FitTrack",
    demo: "#contact",
  },
  {
    title: "Notes API Dashboard",
    subtitle: "React and Laravel CRUD app",
    description:
      "A developer-friendly notes dashboard with CRUD workflows, API-backed data, filters, and interface patterns for role-aware products.",
    tags: ["React", "Laravel", "CRUD"],
    image: notesImage,
    images: [notesDashboardOne, notesDashboardTwo],
    accent: "from-cyan-300/30 to-rose-400/10",
    icon: FiPenTool,
    github: "https://github.com/Anasdev102/admin-dashboard",
    demo: "https://spontaneous-cajeta-e80a6c.netlify.app/",
  },
];

export const timeline = [
  {
    period: "2026",
    title: "Full Stack Developer - React & Laravel",
    description:
      "Building complete web applications with React frontends, Laravel APIs, MySQL databases, authentication, dashboards, and responsive user interfaces.",
  },
  {
    period: "2025",
    title: "Backend & API Development",
    description:
      "Worked on Laravel projects including REST APIs, CRUD systems, authentication, database relationships, middleware, and API integration with frontend apps.",
  },
  {
    period: "2024",
    title: "Frontend Development Foundations",
    description:
      "Developed strong skills in JavaScript, React components, responsive design, Tailwind CSS, Bootstrap, Git, and GitHub workflows.",
  },
];

export const services = [
  {
    title: "Full Stack Web Applications",
    description:
      "Complete web apps using React, Laravel, MySQL, authentication, dashboards, CRUD operations, and clean API integration.",
    icon: FiLayout,
  },
  {
    title: "React Frontend Development",
    description:
      "Modern responsive interfaces with reusable components, state management, clean layouts, and smooth user experience.",
    icon: FiCode,
  },
  {
    title: "Laravel API Development",
    description:
      "REST APIs, authentication flows, database relations, validation, middleware, and backend logic for real-world applications.",
    icon: FiLayers,
  },
  {
    title: "Dashboard & Admin Panels",
    description:
      "Professional dashboards for managing users, reservations, subscriptions, coaches, notes, and business data.",
    icon: FiZap,
  },
];

export interface ProjectItem {
  index: string;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  role: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  githubLabel: string;
  liveUrl?: string;
  mockupInk: string;
  mockupColor: string;
  featured?: boolean;
}

export const PROFILE = {
  name: "Trinh Van Ban",
  shortLocation: "VIETNAM",
  locationBadge: "VIETNAM • OPEN TO RELOCATE / REMOTE",
  roleBadge: "BACKEND & FULL-STACK",
  gradBadge: "B.ENG 2026 • GPA 3.2",
  headline: "Trinh Van Ban — Architecting resilient backend systems & clean full-stack web apps.",
  bio: "Information Technology graduate who loves building reliable software and never stops learning. Beyond my foundation in Java, Spring Boot, and modern web development, I am always eager to absorb new technologies, adapt to real-world challenges, and grow long-term alongside a great engineering team.",
  email: "trinhvanban532004@gmail.com",
  phone: "0825055345",
  phoneDisplay: "0825055345 / Zalo: 0767826329",
  github: "https://github.com/bantv05",
  githubHandle: "github.com/bantv05",
  resumePath: "/CV_TrinhVanBan_Backend_FullStack.pdf",
  portraitPath: "/images/portrait-sketch.png",
  footerIllustrationPath: "/images/vietnam-skyline.png",
  timezone: "Vietnam (HN / DN / HCMC / Remote) • UTC+7",
};

export const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    title: "Cinema Management & Ticketing",
    subtitle: "Full-Stack Concurrency Booking & Cinema Operations Platform",
    category: "GRADUATION THESIS • FULL-STACK & CONCURRENCY",
    period: "SEP – DEC 2026",
    role: "Full-Stack Developer",
    summary:
      "End-to-end cinema chain operations and online seat-booking platform built on a normalized 19-table PostgreSQL schema with real-time seat synchronization and zero double-booking guarantees.",
    highlights: [
      "Eliminated seat race conditions via atomic conditional SQL updates, pessimistic locking (SELECT ... FOR UPDATE), and WebSocket (STOMP) live seat broadcasting.",
      "Integrated VNPay Sandbox online payments with HMAC-SHA512 IPN verification, 5-minute @Scheduled seat/order expiry, and @Async e-ticket emails with Google ZXing QR codes.",
      "Engineered stateless JWT (HS256) auth with SHA-256 Refresh Token Rotation, RBAC (CUSTOMER / ADMIN), an interactive Admin Seat Map Designer, and revenue analytics.",
    ],
    techStack: [
      "Java 17",
      "Spring Boot 4",
      "Spring Security",
      "PostgreSQL",
      "WebSocket STOMP",
      "VNPay",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Material UI",
    ],
    githubUrl: "https://github.com/bantv05/cinema-management",
    githubLabel: "github.com/bantv05/cinema-management",
    mockupInk: "/images/mockup-cinema.png",
    mockupColor: "/images/mockup-cinema-color.png",
  },
  {
    index: "02",
    title: "Expense Management Platform",
    subtitle: "Personal Finance Tracker with Docker & CI/CD Automation",
    category: "DEVOPS & FULL-STACK • DOCKER & CI/CD",
    period: "MAY 2026",
    role: "Full-Stack & DevOps",
    summary:
      "Full-stack personal finance web app for tracking income/expenses, custom categories, monthly budget alerts, and real-time balance summaries — containerized with Docker and automated via GitHub Actions.",
    highlights: [
      "Built RESTful APIs with Java 17, Spring Boot 4, Spring Data JPA, and PostgreSQL for multi-criteria transaction filtering and monthly budget tracking.",
      "Developed a responsive React dashboard displaying real-time income, expense, net balance, and overspending alerts.",
      "Containerized the full stack with Docker and configured an automated GitHub Actions CI/CD pipeline for testing, building, and publishing images.",
    ],
    techStack: [
      "Java 17",
      "Spring Boot 4",
      "Spring Data JPA",
      "PostgreSQL",
      "React",
      "Docker",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/bantv05/devop_expense_management",
    githubLabel: "github.com/bantv05/devop_expense_management",
    mockupInk: "/images/mockup-expense.png",
    mockupColor: "/images/mockup-expense-color.png",
  },
  {
    index: "03",
    title: "Tour Management System",
    subtitle: "Scalable RESTful Backend Architecture for Travel Booking",
    category: "TEAM PROJECT • BACKEND API",
    period: "FEB – JUN 2026",
    role: "Sole Backend Developer",
    summary:
      "Modular Spring Boot backend powering tour catalog discovery, customer order workflows, and role-protected administration with clean MVC layering.",
    highlights: [
      "Designed and implemented RESTful APIs for Tour, Order, and User management modules as the sole backend engineer.",
      "Implemented JWT authentication, Spring Security RBAC, unified API response envelopes, and centralized exception handling.",
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "JWT",
      "MySQL",
      "Maven",
    ],
    githubUrl:
      "https://github.com/buglaban-projectTeam-tourBooking/Tour-Repo-BE/tree/ban-branch",
    githubLabel: "Tour-Repo-BE",
    mockupInk: "/images/mockup-tour.png",
    mockupColor: "/images/mockup-tour-color.png",
  },
  {
    index: "04",
    title: "Fashion E-Commerce Platform",
    subtitle: "Online Storefront, Authentication & Order Processing System",
    category: "FULL-STACK WEB • BACKEND & SYSTEM DESIGN",
    period: "OCT – DEC 2025",
    role: "Backend Developer",
    summary:
      "E-commerce management and sales platform combining Spring Boot transactional order APIs with responsive React and Figma-designed storefront experiences.",
    highlights: [
      "Built backend services for product catalog CRUD, JWT-secured user authentication, and customer order processing.",
      "Produced UML analysis artifacts (Use-Case, Sequence diagrams) and designed Login, Register, and Home UI mockups in Figma.",
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "ReactJS",
      "Tailwind CSS",
      "Figma",
    ],
    githubUrl:
      "https://github.com/bantv05/project-shop-fashion/tree/dev-banvt/CNPM22CT1_TRINHVANBAN",
    githubLabel: "project-shop-fashion",
    mockupInk: "/images/mockup-fashion.png",
    mockupColor: "/images/mockup-fashion-color.png",
  },
];

export const EXPERIENCES = [
  {
    role: "Web Developer Intern (Remote)",
    organization: "VINADES.,JSC (Vietnam Open Source Development JSC)",
    period: "May – Jun 2026",
    location: "Hanoi, Vietnam (Remote)",
    points: [
      "Developed the StoreManagement e-commerce module on NukeViet 4.x CMS (PHP, PDO, MySQL, XTemplate, AJAX) with catalog CRUD, session cart, transactional checkout, and an admin dashboard.",
      "Applied prepared statements (SQL Injection prevention), database transactions for automatic stock deduction, and weekly mentor code reviews.",
    ],
  },
  {
    role: "Software Engineering Intern",
    organization: "Software Development Centre (SDC), The University of Danang",
    period: "Aug 2024 – Aug 2025",
    location: "Da Nang, Vietnam",
    points: [
      "Completed structured Cognitive Internship (Aug 2024) and Practice Internship (Aug 2025) programs centered on enterprise web engineering workflows.",
      "Applied Agile/Scrum sprint planning, UML system modeling (Use-Case, Sequence, Class diagrams), and black-box testing across multi-member web projects.",
    ],
  },
  {
    role: "Java Web Backend Trainee",
    organization: "CodeGym Training Center Da Nang",
    period: "Nov 2024",
    location: "Certificate in Java Web Backend Development",
    points: [
      "Completed intensive hands-on training in Core Java, Spring Boot, Spring Security, relational database modeling, and RESTful API engineering.",
    ],
  },
];

export const CAPABILITIES = [
  {
    group: "Languages",
    items: ["Java 17", "TypeScript", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    group: "Backend & Concurrency",
    items: [
      "Spring Boot 4",
      "Spring Security",
      "Spring Data JPA / Hibernate",
      "JWT (HS256)",
      "WebSocket (STOMP)",
      "RESTful APIs",
    ],
  },
  {
    group: "Frontend & UI",
    items: ["Next.js 16", "React 19", "Tailwind CSS 4", "Material UI", "Figma"],
  },
  {
    group: "Databases, DevOps & Tooling",
    items: [
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "Nginx",
      "Maven",
      "Gradle",
      "Git / GitHub",
      "Postman",
      "Swagger / OpenAPI",
      "IntelliJ IDEA",
    ],
  },
];

export const EDUCATION = {
  school: "Da Nang University of Architecture",
  degree: "Bachelor of Engineering in Information Technology",
  period: "2022 – Dec 2026",
  gpa: "GPA: 3.2 / 4.0",
};

/**
 * PROJECTS — taken from the résumé and GitHub (github.com/abhishekcodee).
 * featured: true  → large layout with feature list (and case study if provided)
 * status: 'live' | 'github' | 'development' | 'private'
 */
export const PROJECTS_DATA = [
  {
    id: "prayas-recruitment-portal",
    featured: true,
    isFlagship: true,
    title: "PRAYAS Student Recruitment Portal",
    status: "development",
    category: "Web",
    subCategory: "Core PHP & MySQL Recruitment System",
    shortDescription: "A full-stack recruitment portal managing candidate registration, profiles, resume uploads, interactive resume building, webcam photo capture, video intros, timed aptitude examinations, auto-graded exam results, candidate management, notifications, and PDF resume generation.",
    technologies: [
      "Core PHP",
      "MySQL",
      "PDO",
      "HTML",
      "CSS",
      "JavaScript",
      "XAMPP"
    ],
    highlights: [
      "Candidate Registration, Login & OTP Verification",
      "Candidate Profile & Interactive Resume Builder",
      "Webcam Photo Capture & Video Introduction Upload",
      "MySQL schema for profiles, exam attempts, resumes & submissions",
      "Timed Aptitude Examination Engine with Instant Results",
      "Admin Dashboard for Candidate Roster & Evaluation",
      "System Notifications & Resume PDF Generation"
    ],
    github: "https://github.com/abhishekcodee/student-portal",
    liveDemo: "", // Empty string hides Live Demo button automatically
    screenshots: [
      // Add real screenshot objects here when available:
      // { url: "/assets/projects/prayas_dashboard.png", caption: "Candidate Dashboard Interface", type: "desktop" }
    ],
    caseStudy: {
      overview: "The PRAYAS Student Recruitment Portal is an end-to-end recruitment platform designed to handle applicant registration, candidate profile management, identity verification, structured aptitude testing, and administrative candidate tracking.",
      problem: "Student recruitment workflows often rely on disjointed paper submissions, unstandardized resumes, unverified applicant identity, and manual aptitude exam grading.",
      solution: "Engineered a consolidated web portal built on Core PHP and secure PDO MySQL database operations. The platform digitizes applicant registration, offers a built-in resume builder with PDF rendering, captures applicant photo/video credentials, and automates timed exam proctoring with instant evaluation.",
      technologies: ["Core PHP", "MySQL", "PDO", "HTML", "CSS", "JavaScript", "XAMPP"],
      features: [
        { name: "Registration, Login & OTP", desc: "Account creation with OTP verification for candidates." },
        { name: "Candidate Profile Management", desc: "Structured profile forms for candidate details and contact info." },
        { name: "Resume Upload & Resume Builder", desc: "Support for uploading existing resumes or building standardized resumes interactively." },
        { name: "Webcam Photo Capture & Video Intro", desc: "Browser Media API integration for live photo capture and video introduction uploads." },
        { name: "Aptitude Examination System", desc: "Structured testing module with timed question sets and countdown logic." },
        { name: "Instant Exam Results & Grading", desc: "Automated scoring of aptitude exams upon test completion or timer expiry." },
        { name: "Candidate & Admin Dashboards", desc: "Dedicated portals for candidate self-service and administrative management." },
        { name: "Candidate Roster Management", desc: "Admin control tools to review candidate profiles, test scores, and application status." },
        { name: "System Notifications & PDF Export", desc: "Candidate status updates and automated PDF resume generation." }
      ],
      development: "Built from scratch using Core PHP with PDO prepared statements for database operations against MySQL in a XAMPP environment. Module architecture separates candidate workflows from administrative assessment controls.",
      challenges: [
        "Implementing reliable timed exam state persistence across browser reloads.",
        "Ensuring secure file handling for uploaded video introductions and PDF resume renders."
      ]
    }
  },
  {
    id: "hrms",
    featured: true,
    title: "HRMS — Employee Management System",
    status: "github",
    category: "Full Stack · PWA",
    subCategory: "Firebase Firestore · Email/Password Auth · PWA",
    shortDescription: "The company HRMS for Absolute Motion, built as a Firebase-based progressive web app — employee records, attendance tracking and leave management with administrative dashboards and role-based access control.",
    technologies: ["Firebase Firestore", "Firebase Auth", "PWA", "JavaScript"],
    highlights: [
      "Employee records management",
      "Attendance tracking module",
      "Leave management workflow",
      "Administrative dashboards",
      "Role-based authentication & access control"
    ],
    github: "https://github.com/abhishekcodee/HRMS",
    liveDemo: ""
  },
  {
    id: "iti-student-dashboard",
    featured: true,
    title: "PRAYAS ITI Student Dashboard",
    status: "github",
    category: "Full Stack · Data",
    subCategory: "PHP REST API · MySQL (PDO) · Python import tool",
    shortDescription: "A student database and placement dashboard managing 1,200+ ITI student records, with multi-filter search, CSV export, a PHP REST API and a Python Excel-to-MySQL bulk import tool.",
    technologies: ["PHP", "MySQL (PDO)", "JavaScript", "Python"],
    highlights: [
      "1,200+ ITI student records managed",
      "Multi-filter search: trade, year, district, institute, SSC/HSC %",
      "CSV export of filtered results",
      "PHP REST API with PDO prepared statements + API & security test scripts",
      "Python Excel-to-MySQL bulk import tool"
    ],
    github: "https://github.com/abhishekcodee/ITI-Students-Dashboard",
    liveDemo: ""
  },
  {
    id: "fixflow",
    featured: true,
    title: "Fixflow",
    status: "live",
    category: "Full Stack",
    subCategory: "Vite · Node.js · MySQL",
    shortDescription: "A smart issue tracking and project management tool to report bugs, manage tasks, track progress and streamline team collaboration — with secure login and email OTP verification.",
    technologies: ["Vite", "Node.js", "MySQL", "Gmail SMTP", "Vercel", "Render"],
    highlights: [
      "Vite front end with Node.js backend and MySQL database",
      "Account creation and secure login",
      "Email OTP verification via Gmail SMTP",
      "Front end on Vercel, backend on Render"
    ],
    github: "https://github.com/abhishekcodee/Fixflow",
    liveDemo: "https://fixflow-bdhv.vercel.app"
  },
  {
    id: "fellowship",
    featured: false,
    title: "Fellowship Management System",
    status: "private",
    category: "Full Stack",
    shortDescription: "A multi-course fellowship platform with separate admin and student dashboards, course and module management, enrolment and progress tracking.",
    technologies: ["Full Stack", "Database", "Dashboards"],
    github: "",
    liveDemo: ""
  },
  {
    id: "absolute-motion-site",
    featured: false,
    title: "Absolute Motion Website",
    status: "live",
    category: "Company Website",
    shortDescription: "Designed and built the company's official website — live and maintained as its public web presence.",
    technologies: ["HTML", "CSS", "JavaScript", "WordPress"],
    github: "",
    liveDemo: "https://absolutemotion.in"
  },
  {
    id: "prayas-automation-academy",
    featured: false,
    title: "PRAYAS – The Automation Academy",
    status: "live",
    category: "Training Website",
    shortDescription: "A responsive training website for industrial automation and workforce skill development, with PLC, robotics and SCADA course content — built and deployed to web hosting.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "",
    liveDemo: ""
  },
  {
    id: "card-generator",
    featured: false,
    title: "Branded Card Generator",
    status: "private",
    category: "Python Automation",
    shortDescription: "Reusable, configurable Python (Pillow) generators that produce branded cards in landscape and portrait formats, removing repetitive manual design work.",
    technologies: ["Python", "Pillow"],
    github: "",
    liveDemo: ""
  }
];

export const PROJECT_LIFECYCLE = [
  {
    step: "01",
    phase: "Requirement Analysis",
    title: "Defining Core Functional Scope",
    desc: "Collaborate to clarify exact operational needs — such as candidate registration, timed exams, video uploads, or LMS course structures."
  },
  {
    step: "02",
    phase: "Database & Architecture",
    title: "Designing PDO MySQL & Backend Schemas",
    desc: "Structure normalized database tables, PDO query logic, and clean folder architecture for reliable performance."
  },
  {
    step: "03",
    phase: "Core Development",
    title: "Building Clean, Modular Code",
    desc: "Implement backend logic in PHP/Python, craft responsive frontend UIs, integrate LMS tools or IoT hardware daemons."
  },
  {
    step: "04",
    phase: "Testing & Validation",
    title: "Functional & Anti-Cheat Validation",
    desc: "Verify form security, timed examination rules, file uploads, PDF rendering, and mobile responsiveness."
  },
  {
    step: "05",
    phase: "Deployment & Delivery",
    title: "Environment Setup & Launch",
    desc: "Deploy on Apache/XAMPP or Linux/AWS hosting, configure security headers, and verify system integrity."
  }
];

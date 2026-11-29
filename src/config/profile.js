/**
 * PROFILE CONFIG — edit this one file to update the whole site.
 * Any social link left as "" is hidden automatically.
 */
export const PROFILE = {
  name: "Abhishek Upadhyay",
  firstName: "Abhishek",
  lastName: "Upadhyay",
  initials: "AU",
  role: "Software Developer",
  roles: ["Software Developer", "Backend Engineer", "LMS Developer", "Automation & IoT"],
  headline: "I build reliable web platforms, backend systems and automation that solve real problems.",
  statusBadge: "Open to opportunities",
  location: "India",

  // Public contact email shown on the site. Leave "" to hide.
  email: "",

  githubUsername: "amanupadhyay2030-rgb",

  socials: {
    linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
    github: "https://github.com/amanupadhyay2030-rgb",
    instagram: "", // e.g. "https://www.instagram.com/your-handle"
  },

  // Path or URL to resume PDF (put file in /public and use "./resume.pdf"). "" hides the button.
  resume: "",

  about: [
    "I'm a software developer focused on building practical, dependable and user-centred applications. My work spans Core PHP and MySQL backends, WordPress-based learning platforms, Python automation and IoT telemetry.",
    "I enjoy owning a product end to end — from understanding the requirement and designing the database, to writing clean modular code, testing edge cases and shipping it to production.",
  ],

  focusAreas: [
    "Web Development",
    "Backend Systems",
    "LMS Platforms",
    "Automation",
    "IoT",
    "Cloud (AWS)",
  ],

  // Only real, verifiable facts.
  facts: [
    { label: "Based in", value: "India" },
    { label: "Focus", value: "Web & Backend" },
    { label: "Stack", value: "PHP · MySQL · Python · JS" },
    { label: "Status", value: "Open to work" },
  ],
};

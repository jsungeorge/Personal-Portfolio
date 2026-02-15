import { Project, Experience } from "@/types";

export const projects: Project[] = [
  {
    title: "Deals \u2661 U",
    subtitle: "Autonomous Price Tracker",
    description:
      "Full-stack distributed system automating Amazon price tracking with a reactive Redux dashboard and email alerts. Improved data retrieval latency by 91.4% and sustained 100% uptime across 850+ scheduled runs.",
    tags: ["React", "Redux", "Node.js", "MongoDB", "Docker", "Tailwind CSS"],
    github: "https://github.com/jsungeorge/Deals-Love-U",
    image: "/images/deals-u.png",
  },
  {
    title: "SMS Search Assistant",
    subtitle: "Real-Time SMS Search Engine",
    description:
      "Text-based search engine using Twilio and Google Custom Search API, delivering sub-second internet-free results for accessibility use cases.",
    tags: ["Python", "Flask", "Twilio", "ngrok"],
    github: "https://github.com/jsungeorge/SMS-Search-Assistant",
    image: "/images/sms-search.png",
  },
  {
    title: "JobHunter CRM",
    subtitle: "Job Application Tracker",
    description:
      "Kanban-style job tracking system replacing manual spreadsheet workflows with state-driven CRUD interactions and a secure multi-user backend.",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/jsungeorge/JobHunter-CRM",
    image: "/images/jobhunter.png",
  },
];

export const experiences: Experience[] = [
  {
    company: "Dreame Technology",
    role: "Software Developer Intern",
    date: "May 2025 \u2013 Aug 2025",
    location: "Suzhou, China",
    bullets: [
      "Refactored the e-commerce product page using React, reducing LCP & FCP latency by 20% and 25%",
      "Streamlined API error handling between Java microservices and the frontend, reducing UI crashes by 15%",
      "Engineered an automated end-to-end testing suite using Selenium, cutting manual QA cycles by 40%",
    ],
    tags: ["React", "Selenium", "Java", "Microservices"],
  },
  {
    company: "House of Payments Tech Inc.",
    role: "Full Stack SWE Intern",
    date: "Jun 2024 \u2013 Nov 2024",
    location: "Remote",
    bullets: [
      "Developed and shipped WeChat mini programs for 150+ restaurant partners",
      "Designed a Node.js backend with table-specific ordering via unique QR codes",
      "Deployed and maintained MySQL databases on Tencent Cloud with COS integration",
    ],
    tags: ["Node.js", "WeChat", "MySQL", "Tencent Cloud"],
  },
];

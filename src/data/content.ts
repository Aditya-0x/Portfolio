export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  role: string;
  category: string;
  date: string;
  summary: string;
  highlights: string[];
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  image: string;
  imageAlt: string;
  deploymentBadge: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  repoUrl: string;
  liveUrl: string;
  image: string;
  imageAlt: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface Territory {
  number: string;
  title: string;
  subServices: string[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
  detail: string;
  links: { label: string; url: string }[];
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  bullets: string[];
}

export interface SiteContent {
  meta: {
    siteUrl: string;
    title: string;
    description: string;
    author: string;
  };
  navigation: {
    label: string;
    href: string;
  }[];
  hero: {
    tagline: string;
    locations: string[];
    headlineLine1: string;
    headlineLine2Accent: string;
    headlineLine3: string;
    subline: string;
  };
  selectedProjects: {
    sectionLabel: string;
    subLabel: string;
    headingMain: string;
    headingAccent: string;
  };
  projects: Project[];
  experience: {
    sectionLabel: string;
    headingMain: string;
    headingAccent: string;
    item: ExperienceItem;
  };
  method: {
    sectionLabel: string;
    headingPrefix: string;
    headingAccent: string;
    helperText: string;
    territories: Territory[];
  };
  credentials: {
    sectionLabel: string;
    headingMain: string;
    headingAccent: string;
    achievements: CredentialItem[];
    certifications: CredentialItem[];
    leadership: LeadershipItem;
    education: {
      institution: string;
      location: string;
      degree: string;
      minor: string;
      period: string;
      classOf: string;
    };
  };
  contact: {
    sectionLabel: string;
    email: string;
    phone: string;
    phoneDisplay: string;
    location: string;
    socials: {
      name: string;
      url: string;
    }[];
  };
  footer: {
    columns: {
      title: string;
      links: {
        label: string;
        href: string;
        external?: boolean;
      }[];
    }[];
    wordmark: string;
    copyright: string;
  };
}

export const content: SiteContent = {
  meta: {
    siteUrl: "https://portfolio-tan-eight-37.vercel.app",
    title: "Aditya Verma — Full-Stack, Cloud & Applied AI Engineer",
    description:
      "Portfolio of Aditya Verma, B.Tech CSE student (AI & ML minor, Class of 2028) at Lovely Professional University. Live full-stack, cloud, systems, and applied AI projects.",
    author: "Aditya Verma",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "Cases", href: "#cases" },
    { label: "Stack", href: "#stack" },
    { label: "Credentials", href: "#credentials" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    tagline: "B.Tech CSE (Class of 2028) · AI & ML Minor",
    locations: [
      "Phagwara, India",
      "Full-Stack",
      "AWS & Cloud",
      "Applied AI",
      "Java & Python",
      "TypeScript & C",
    ],
    headlineLine1: "Software engineered",
    headlineLine2Accent: "to ship fast",
    headlineLine3: "and stay reliable.",
    subline:
      "Live full-stack platforms, resilient multi-API backends, C systems tooling, and reproducible ML workflows — every link below points to real code and running deployments.",
  },
  selectedProjects: {
    sectionLabel: "Selected Work",
    subLabel: "Live Deployments & Source Code",
    headingMain: "Five systems built,",
    headingAccent: "tested, and shipped.",
  },
  projects: [
    {
      id: "med-verify-pro",
      index: "01",
      title: "Med-Verify Pro",
      subtitle: "Clinical Claim Verification Platform",
      role: "Full-Stack & Cloud",
      category: "AWS · APIs · AI",
      date: "Apr 2026",
      summary:
        "Full-stack web platform exposing 26 HTTP/REST routes that verifies health claims and prescription images against cited biomedical sources, with a generic-medicine finder and pharmacy lookup.",
      highlights: [
        "Orchestrates 5 biomedical APIs and 2 map fallbacks behind 10 circuit breakers",
        "Redacts 18 PHI patterns; Argon2id, HttpOnly sessions & SHA-256 audit chain",
        "5-model PostgreSQL/Prisma schema and 26/26 passing unit tests on AWS",
      ],
      tags: [
        "Node.js",
        "Express",
        "React 18",
        "PostgreSQL",
        "Prisma",
        "Gemini API",
        "AWS CDK",
        "Docker",
      ],
      githubUrl: "https://github.com/Aditya-0x/MedTech",
      demoUrl: "https://d1kompkv9qkhh1.cloudfront.net/",
      image: "/projects/medverify.png",
      imageAlt: "Med-Verify Pro claim verification interface screenshot",
      deploymentBadge: "AWS CloudFront",
    },
    {
      id: "repolens",
      index: "02",
      title: "RepoLens",
      subtitle: "Codebase & PR Analysis Agent",
      role: "Full-Stack TypeScript",
      category: "TypeScript · GenAI",
      date: "Dec 2026",
      summary:
        "Interactive developer tool turning any public GitHub repository or pull request into architecture maps, PR blast-radius views, and source-cited Q&A across 9 API endpoints.",
      highlights: [
        "3-workspace npm monorepo sharing strict Zod schemas across API and Web",
        "Streams deterministic 850K-token corpora via SSE with Gemini context caching",
        "Mermaid & Markdown onboarding exports, 36/36 schema tests, 18 Vitest files",
      ],
      tags: [
        "TypeScript",
        "React 19",
        "Express",
        "Zod",
        "Gemini API",
        "SSE",
        "Vercel Blob",
        "Vitest",
      ],
      githubUrl: "https://github.com/Aditya-0x/prOMPT",
      demoUrl: "https://prompt-flame-psi.vercel.app/",
      image: "/projects/repolens.png",
      imageAlt: "RepoLens live codebase and PR analysis interface screenshot",
      deploymentBadge: "Vercel",
    },
    {
      id: "cruux",
      index: "03",
      title: "Cruux",
      subtitle: "Multi-Model Summarization & Evaluation Platform",
      role: "ML & Backend",
      category: "Python · FastAPI · NLP",
      date: "May 2026",
      summary:
        "Dockerized FastAPI service and web app offering 3 summary modes (quick, notes, deep) via Qwen 2.5 1.5B, BART, and optional Gemini refinement, paired with a reproducible CLI evaluation pipeline.",
      highlights: [
        "End-to-end CLI covering data prep, QLoRA (PEFT) fine-tuning, and eval reports",
        "ROUGE & BERTScore benchmarking across local and Google Colab environments",
        "Containerized FastAPI backend with 2 API endpoints and 9 Pytest tests",
      ],
      tags: [
        "Python",
        "FastAPI",
        "PyTorch",
        "Hugging Face",
        "Qwen 2.5",
        "BART",
        "PEFT / QLoRA",
        "Docker",
      ],
      githubUrl: "https://github.com/Aditya-0x/SummaryGenerator",
      demoUrl: "https://huggingface.co/spaces/Adive01/SummaryGenerator",
      image: "/projects/cruux.png",
      imageAlt: "Cruux text summarization web interface screenshot",
      deploymentBadge: "Hugging Face Spaces",
    },
    {
      id: "kinetic-canvas",
      index: "04",
      title: "Kinetic Canvas",
      subtitle: "C Systems HTTP Server & Memory Visualizer",
      role: "Systems Programming",
      category: "C · Sockets · OS",
      date: "Apr 2026",
      summary:
        "Embedded HTTP/REST server written in C using raw WinSock2/POSIX sockets to simulate Reference Counting, Mark-and-Sweep, and Generational garbage collection in real time.",
      highlights: [
        "14 POST control endpoints managing bounded RC, Mark-Sweep, and Gen pools",
        "Demonstrates cyclic memory leaks, root reachability, and object promotion",
        "Streams live process RAM and page-fault telemetry (Windows PSAPI / Linux /proc) with per-session isolation",
      ],
      tags: [
        "C",
        "WinSock2 / POSIX",
        "PSAPI / /proc",
        "REST API",
        "HTML5 Canvas",
        "JavaScript",
      ],
      githubUrl: "https://github.com/Aditya-0x/Garbage-Collection-Visualizer",
      demoUrl: "https://garbage-collection-visualizer.vercel.app",
      image: "/projects/gc_visualizer.png",
      imageAlt: "Kinetic Canvas garbage collection visualizer interface screenshot",
      deploymentBadge: "Vercel · Render",
    },
  ],
  experience: {
    sectionLabel: "Training & Internship",
    headingMain: "Zero-dependency Java,",
    headingAccent: "built from first principles.",
    item: {
      role: "Software Engineering Trainee / Intern",
      organization: "EduNiketan Private Limited (TheEduBootCamp)",
      period: "Jun 2026 – Jul 2026",
      location: "Remote · India",
      repoUrl: "https://github.com/Aditya-0x/Simple-Contact-Manager",
      liveUrl: "https://simple-contact-manager-ypka.onrender.com/",
      image: "/projects/smart_contact_dashboard.png",
      imageAlt: "Recall (Smart Contact Manager) dark-mode web dashboard screenshot",
      summary:
        "Engineered Recall (formerly Smart Contact Manager) — a pure Java SE 17+ CRM REST backend on the standard JDK HttpServer with a custom regex JSON tokenizer, avoiding framework bloat to stay fast and lightweight.",
      bullets: [
        "Sustained 0.25 ms mean HTTP latency and ~18 MB memory footprint using standard JDK libraries only",
        "Paired an O(1) HashMap UUID index with O(N log N) ArrayList search and sorting across a web SPA and CLI",
        "Implemented VCF, CSV, and JSON import/export with validation and deduplication, shipped in Docker (54/54 tests passing)",
      ],
      tags: ["Java SE 17+", "JDK HttpServer", "DSA", "REST API", "VCF / CSV / JSON", "Docker"],
    },
  },
  method: {
    sectionLabel: "Core Capabilities",
    headingPrefix: "Focused across",
    headingAccent: "four territories.",
    helperText: "Hover a row to inspect what ships inside it.",
    territories: [
      {
        number: "01",
        title: "Backend & APIs",
        subServices: [
          "Java SE 17+",
          "Node.js",
          "Express",
          "FastAPI",
          "REST & SSE",
          "Circuit Breakers",
          "OAuth 2.0 & JWT",
        ],
      },
      {
        number: "02",
        title: "Frontend & UX",
        subServices: [
          "TypeScript",
          "React 18 / 19",
          "Next.js 16",
          "Tailwind CSS",
          "GSAP & Lenis",
          "React Flow",
        ],
      },
      {
        number: "03",
        title: "Data & Cloud",
        subServices: [
          "PostgreSQL",
          "Prisma ORM",
          "AWS ECS & RDS",
          "CloudFront & S3",
          "AWS CDK",
          "Docker & Actions",
        ],
      },
      {
        number: "04",
        title: "Applied AI & Systems",
        subServices: [
          "Gemini API",
          "Mistral OCR",
          "Qwen 2.5 & BART",
          "QLoRA / PEFT",
          "ROUGE & BERTScore",
          "C Sockets & OS",
        ],
      },
    ],
  },
  credentials: {
    sectionLabel: "Credentials",
    headingMain: "Track record,",
    headingAccent: "verified.",
    achievements: [
      {
        title: "CTF ENCRYPTED — 18th Place",
        issuer: "ThunderCipher & CYPHER",
        date: "Nov 2025",
        detail:
          "Competed in applied cybersecurity Capture The Flag challenges covering analysis, debugging, and structured problem-solving.",
        links: [
          {
            label: "Cert 1",
            url: "https://drive.google.com/file/d/1pEQRsBD9JkU9pJmTSuQFNTFX6FgyDWAi/view?usp=drive_link",
          },
          {
            label: "Cert 2",
            url: "https://drive.google.com/file/d/1Y6lTuOodulOu5hPuJfGPYGsGb-KuO0p2/view?usp=drive_link",
          },
        ],
      },
      {
        title: "Hack-a-Throne 1.0 — Finalist",
        issuer: "AIESEC & GeeksforGeeks",
        date: "Aug 2024",
        detail:
          "Advanced to the finalist round under tight deadlines by collaborating to build and pitch a working technical prototype.",
        links: [
          {
            label: "Cert 1",
            url: "https://drive.google.com/file/d/1tw7G6w6WseT8-rZW8FjV2HawITxOX2ca/view?usp=drive_link",
          },
          {
            label: "Cert 2",
            url: "https://drive.google.com/file/d/1agGwmaQTa4dUryCC8Sd13IMApOUsRIjM/view?usp=drive_link",
          },
          {
            label: "Cert 3",
            url: "https://drive.google.com/file/d/1wYAio0_tBh6HV8JYivJRc2Ad9QlVLU8K/view?usp=drive_link",
          },
        ],
      },
    ],
    certifications: [
      {
        title: "Technical Workshop on Cyber Security",
        issuer: "ANSH InfoTech & Skill India",
        date: "Nov 2025",
        detail: "",
        links: [
          {
            label: "Certificate",
            url: "https://drive.google.com/file/d/1LE5KkC3Io5y0cgWHQUxZaXuGw4TYeLtt/view?usp=drive_link",
          },
        ],
      },
      {
        title: "Programming Using C++",
        issuer: "Infosys Springboard",
        date: "Sep 2025",
        detail: "",
        links: [
          {
            label: "Certificate",
            url: "https://drive.google.com/file/d/14xkLSDNJhMJ_VdhK-TQSkMMGwW9v368a/view?usp=drive_link",
          },
        ],
      },
      {
        title: "E-Summit '25",
        issuer: "Entrepreneurship Cell, IIT Kanpur",
        date: "Jan 2025",
        detail: "",
        links: [
          {
            label: "Certificate",
            url: "https://drive.google.com/file/d/13qoeuoGrf548-UPyOZVev2riCVPj-TuB/view?usp=drive_link",
          },
        ],
      },
      {
        title: "C Programming Course",
        issuer: "CSE Pathshala",
        date: "Jan 2025",
        detail: "",
        links: [
          {
            label: "Certificate",
            url: "https://drive.google.com/file/d/1jIxYSS2lWrHj2xP3TNCFZTYgOeJ8nlmp/view?usp=drive_link",
          },
        ],
      },
    ],
    leadership: {
      role: "Vice President",
      organization: "Rotaract Club, LPU",
      period: "Jul 2026 – Jun 2027",
      bullets: [
        "Directed day-to-day club operations and coordinated student committees across campus-wide initiatives.",
        "Planned, documented, and delivered community outreach drives and university events with Rotary partners.",
      ],
    },
    education: {
      institution: "Lovely Professional University",
      location: "Phagwara, Punjab, India",
      degree: "B.Tech in Computer Science & Engineering",
      minor: "Minor: AI & Machine Learning",
      period: "Aug 2024 – Present",
      classOf: "Class of 2028",
    },
  },
  contact: {
    sectionLabel: "Contact",
    email: "adive00001@gmail.com",
    phone: "tel:+916393743010",
    phoneDisplay: "+91 6393743010",
    location: "Phagwara, Punjab · India",
    socials: [
      { name: "GitHub", url: "https://github.com/Aditya-0x" },
      { name: "LinkedIn", url: "https://linkedin.com/in/adivee" },
      { name: "Hugging Face", url: "https://huggingface.co/Adive01" },
    ],
  },
  footer: {
    columns: [
      {
        title: "Navigate",
        links: [
          { label: "Work Index", href: "#work" },
          { label: "Case Studies", href: "#cases" },
          { label: "Architecture", href: "#stack" },
          { label: "Credentials", href: "#credentials" },
          { label: "Contact", href: "#contact" },
        ],
      },
      {
        title: "Live Projects",
        links: [
          { label: "Med-Verify Pro ↗", href: "https://d1kompkv9qkhh1.cloudfront.net/", external: true },
          { label: "RepoLens ↗", href: "https://prompt-flame-psi.vercel.app/", external: true },
          { label: "Cruux ↗", href: "https://huggingface.co/spaces/Adive01/SummaryGenerator", external: true },
          { label: "Kinetic Canvas ↗", href: "https://garbage-collection-visualizer.vercel.app", external: true },
          { label: "Recall ↗", href: "https://simple-contact-manager-ypka.onrender.com/", external: true },
        ],
      },
      {
        title: "Profiles",
        links: [
          { label: "GitHub ↗", href: "https://github.com/Aditya-0x", external: true },
          { label: "LinkedIn ↗", href: "https://linkedin.com/in/adivee", external: true },
          { label: "Hugging Face ↗", href: "https://huggingface.co/Adive01", external: true },
          { label: "Email ↗", href: "mailto:adive00001@gmail.com", external: true },
        ],
      },
    ],
    wordmark: "ADITYA VERMA",
    copyright: "© 2026 Aditya Verma",
  },
};

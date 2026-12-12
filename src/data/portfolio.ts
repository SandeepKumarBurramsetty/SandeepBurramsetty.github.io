/**
 * Portfolio content — the only file you need to edit for personal details.
 * -------------------------------------------------------------------
 * Search for "EDIT" to find every placeholder.
 *
 * Bracket convention
 *   Copy you still need to replace is wrapped in square brackets,
 *   for example "[Start Date]". Write the real text in place of the
 *   whole bracketed phrase.
 *
 * display.showPlaceholders
 *   true  — show placeholder chips, the unfinished previous role, and
 *           empty measured-impact slots.
 *   false — hide those editing aids. Previous roles with
 *           placeholder: true are omitted. A measured-impact line that
 *           still contains brackets is omitted. Real sentences you
 *           wrote (no brackets) stay visible.
 *
 * Do not invent metrics, client names, or technologies. If a number is
 * not confirmed, leave the bracketed line or delete it.
 */

export type SectionCopy = {
  id: string;
  nav: string;
  index: string;
  eyebrow: string;
  title: string;
  lede?: string;
};

export type FocusArea = {
  title: string;
  detail: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  skills: readonly string[];
};

export type Project = {
  id: string;
  name: string;
  summary: string;
  architecture: readonly string[];
  technologies: readonly string[];
  impact: readonly string[];
  /** Keep brackets until you have a figure you can verify. */
  measuredImpact: string;
};

export type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  dates: string;
  current: boolean;
  /** Hide the whole entry when showPlaceholders is false. */
  placeholder: boolean;
  summary?: string;
  contributions: readonly string[];
};

export type RagStage = {
  id: string;
  label: string;
  summary: string;
  handoff: string;
  notes: readonly string[];
};

export type AiTopic = {
  title: string;
  body: string;
};

export type Portfolio = {
  display: {
    showPlaceholders: boolean;
  };
  profile: {
    name: string;
    title: string;
    headline: string;
    headlineLines: {
      before: string;
      emphasis: string;
      after: string;
    };
    heroSupport: string;
    heroIntro: string;
    currentLine: string;
    heroMeta: string;
    summary: readonly string[];
    aboutBridge: string;
    email: string;
    githubUrl: string;
    linkedinUrl: string;
    /** Path in public/, or an absolute URL. EDIT */
    resumeUrl: string;
    resumeDownloadName: string;
    copyrightYear: number;
    contactNote: string;
  };
  cta: {
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
  };
  sections: {
    about: SectionCopy;
    skills: SectionCopy;
    work: SectionCopy;
    experience: SectionCopy;
    ai: SectionCopy;
    contact: SectionCopy;
  };
  focus: readonly FocusArea[];
  skills: readonly SkillGroup[];
  projects: readonly Project[];
  experience: readonly ExperienceEntry[];
  ai: {
    stages: readonly RagStage[];
    topics: readonly AiTopic[];
  };
};

export const portfolio = {
  display: {
    /**
     * Set to false after placeholders below are replaced.
     * EDIT
     */
    showPlaceholders: true,
  },
  profile: {
    name: "Sandeep Kumar Burramsetty",
    title: "AI Software Engineer | Senior .NET Full Stack Developer",
    headline: "Engineering Intelligent Solutions. Building What's Next.",
    headlineLines: {
      before: "Engineering",
      emphasis: "Intelligent Solutions.",
      after: "Building What's Next.",
    },
    heroSupport:
      "AI Software Engineer specializing in Generative AI, enterprise applications, and scalable full-stack solutions.",
    heroIntro:
      "I design and build production systems that make enterprise information easier to reach — through software architecture, intelligent search, and Generative AI.",
    currentLine: "Software Developer 3 · United Wholesale Mortgage",
    heroMeta: "Enterprise · Generative AI · .NET",
    summary: [
      "I am a software engineer passionate about building scalable enterprise applications and AI-powered solutions. My expertise spans full-stack development, cloud engineering, enterprise content management, and Generative AI.",
      "I enjoy transforming complex business challenges into practical software solutions by combining modern application architecture, intelligent search, automation, and AI technologies.",
      "My focus is on building production-ready applications that make information more accessible, improve workflows, and deliver meaningful business value.",
    ],
    aboutBridge:
      "I am taking that enterprise and full-stack practice into AI engineering — RAG, intelligent document search, and cloud-native delivery.",
    /* EDIT: replace with your real email */
    email: "sandeep.burramsetty@example.com",
    /* EDIT: replace with your GitHub profile URL */
    githubUrl: "https://github.com/your-username",
    /* EDIT: replace with your LinkedIn profile URL */
    linkedinUrl: "https://www.linkedin.com/in/your-username",
    /**
     * EDIT: put your PDF in public/ and point this at it,
     * for example "/resume.pdf".
     */
    resumeUrl: "/resume-placeholder.pdf",
    resumeDownloadName: "Sandeep-Kumar-Burramsetty-Resume.pdf",
    copyrightYear: 2026,
    contactNote:
      "I am open to conversations about Generative AI, enterprise search, and full-stack engineering — especially work where the system has to hold up in production.",
  },
  cta: {
    primaryLabel: "View My Work",
    primaryHref: "#work",
    secondaryLabel: "Download Resume",
  },
  sections: {
    about: {
      id: "about",
      nav: "About",
      index: "01",
      eyebrow: "About",
      title: "An enterprise engineer expanding into AI.",
    },
    skills: {
      id: "skills",
      nav: "Skills",
      index: "02",
      eyebrow: "Skills",
      title: "Technical skills",
      lede: "Languages, frameworks, and platforms I use to design, build, and ship software.",
    },
    work: {
      id: "work",
      nav: "Work",
      index: "03",
      eyebrow: "Work",
      title: "Featured projects",
      lede: "Intelligent document search, enterprise content management, and full-stack applications with AI inside the workflow.",
    },
    experience: {
      id: "experience",
      nav: "Experience",
      index: "04",
      eyebrow: "Experience",
      title: "Professional experience",
      lede: "Engineering ownership across enterprise applications, content, search, and AI-powered document discovery.",
    },
    ai: {
      id: "ai",
      nav: "AI",
      index: "05",
      eyebrow: "AI Engineering",
      title: "Exploring the Intersection of Software Engineering & AI",
      lede: "How I think about production AI: retrieve the right context first, then ask a model to answer from it.",
    },
    contact: {
      id: "contact",
      nav: "Contact",
      index: "06",
      eyebrow: "Contact",
      title: "Open to a conversation.",
    },
  },
  focus: [
    {
      title: "Enterprise software development",
      detail: "Applications shaped for ongoing business operations and the teams who depend on them.",
    },
    {
      title: "Full-stack engineering",
      detail: "Interface, APIs, and server-side .NET delivered as one system.",
    },
    {
      title: "Generative AI application development",
      detail: "AI features built into the product, ready for real workflows.",
    },
    {
      title: "RAG architectures",
      detail: "Retrieval-augmented generation, so answers are drawn from source content.",
    },
    {
      title: "Intelligent document search",
      detail: "Question-based discovery of knowledge articles and documents.",
    },
    {
      title: "Cloud-native solutions",
      detail: "Cloud deployment and Azure-based services, including search indexing.",
    },
    {
      title: "Scalable application architecture",
      detail: "Structure that stays understandable as the application and its content grow.",
    },
  ],
  skills: [
    {
      id: "programming",
      title: "Programming",
      skills: ["C#", ".NET", ".NET Core", "ASP.NET Core", "TypeScript", "JavaScript", "SQL"],
    },
    {
      id: "frontend",
      title: "Frontend",
      skills: ["Angular", "HTML5", "CSS3", "Responsive UI Development"],
    },
    {
      id: "backend",
      title: "Backend",
      skills: ["REST APIs", "Microservices", "MVC", "Entity Framework"],
    },
    {
      id: "ai",
      title: "AI & Generative AI",
      skills: [
        "LLM Integration",
        "Retrieval-Augmented Generation (RAG)",
        "Semantic Search",
        "Document Intelligence",
        "Prompt Engineering",
        "AI-powered Applications",
        "Vector Search",
        "Content Chunking",
      ],
    },
    {
      id: "cloud",
      title: "Cloud & DevOps",
      skills: [
        "Microsoft Azure",
        "Azure AI Search",
        "Azure Cognitive Services",
        "AWS",
        "Azure DevOps",
        "Jenkins",
        "CI/CD",
      ],
    },
    {
      id: "enterprise",
      title: "Enterprise Technologies",
      skills: ["Sitecore", "Enterprise Content Management", "Search Indexing", "Jira"],
    },
  ],
  projects: [
    {
      id: "document-search",
      name: "AI-Powered Enterprise Document Search",
      summary:
        "Intelligent document discovery with Generative AI. People ask a question and the system retrieves relevant knowledge articles and documents, then returns a contextual answer. The architecture is RAG: content is ingested, chunked, indexed, and retrieved, with Azure-based search indexing behind retrieval.",
      architecture: [
        "Question-based search over knowledge articles and documents",
        "RAG-based architecture",
        "Content ingestion, chunking, indexing, and retrieval",
        "Azure-based search indexing strategies",
        "Retrieval of relevant content with contextual answers",
      ],
      technologies: [
        "Generative AI",
        "Retrieval-Augmented Generation (RAG)",
        "Content Chunking",
        "Azure-based search indexing",
        "Semantic Search",
      ],
      impact: [
        "Knowledge articles and documents can be reached by asking a question.",
        "Answers stay contextual, grounded in the content that was retrieved.",
      ],
      /* EDIT: replace with a verified result, or leave brackets to hide it later. */
      measuredImpact:
        "[Add a verified result — a figure you can stand behind. Remove this if you would rather publish no number.]",
    },
    {
      id: "ecm",
      name: "Enterprise Content Management Platform",
      summary:
        "Scalable content management for the enterprise, with Sitecore in the content workflow. The work covers content indexing and retrieval, enterprise search, and backend development in C#\u00A0and\u00A0.NET.",
      architecture: [
        "Scalable content management",
        "Sitecore integration",
        "Content indexing and retrieval",
        "Enterprise search",
        "Backend services in C#\u00A0and\u00A0.NET",
      ],
      technologies: [
        "Sitecore",
        "Enterprise Content Management",
        "Search Indexing",
        "Enterprise Search",
        "C#",
        ".NET",
      ],
      impact: [
        "Enterprise content can be managed, indexed, and retrieved from one platform.",
        "Search sits with the content system, backed by C#\u00A0and\u00A0.NET services.",
      ],
      /* EDIT */
      measuredImpact:
        "[Add a verified result — a figure you can stand behind. Remove this if you would rather publish no number.]",
    },
    {
      id: "fullstack-ai",
      name: "AI-Integrated Full Stack Applications",
      summary:
        "Full-stack enterprise applications that bring AI capabilities into existing business workflows. The delivery path is an Angular frontend, a .NET backend, and REST APIs, with cloud deployment and CI/CD.",
      architecture: [
        "Full-stack enterprise applications",
        "AI capabilities integrated into existing business workflows",
        "REST API development",
        "Angular frontend and .NET backend",
        "Cloud deployment and CI/CD",
      ],
      technologies: ["Angular", ".NET", "REST APIs", "CI/CD", "Cloud deployment", "Generative AI"],
      impact: [
        "AI capabilities run inside existing business workflows.",
        "The same applications ship through REST APIs, Angular, .NET, cloud deployment, and CI/CD.",
      ],
      /* EDIT */
      measuredImpact:
        "[Add a verified result — a figure you can stand behind. Remove this if you would rather publish no number.]",
    },
  ],
  experience: [
    {
      id: "uwm",
      role: "Software Developer 3",
      company: "United Wholesale Mortgage (UWM)",
      /* EDIT: replace [Start Date] with the real start, for example "Mar 2024 – Present". */
      dates: "[Start Date] – Present",
      current: true,
      placeholder: false,
      contributions: [
        "Enterprise application development.",
        "AI-powered document search and intelligent knowledge discovery.",
        "Content management and search indexing.",
        "RAG-related implementation and document chunking.",
        "Azure indexing strategies.",
        ".NET application development.",
      ],
    },
    {
      id: "previous-senior-net",
      role: "Senior .NET Full Stack Developer",
      /* EDIT: company, dates, summary, and contributions. Then set placeholder to false. */
      company: "[Previous company]",
      dates: "[Start Date] – [End Date]",
      current: false,
      placeholder: true,
      summary:
        "[One or two sentences on the product and your scope. Replace this placeholder.]",
      contributions: [
        "[A system or feature you owned end to end.]",
        "[A technical decision — architecture, APIs, or delivery — and why it mattered.]",
        "[How the work affected the team, the workflow, or the business. Keep this factual.]",
      ],
    },
  ],
  ai: {
    stages: [
      {
        id: "ingestion",
        label: "Ingestion",
        summary:
          "Source documents and knowledge articles enter the pipeline. In an enterprise CMS that is rarely one clean feed — pages, articles, and files arrive with their own structure, metadata, and update cadence.",
        handoff: "Source documents and knowledge articles, with identity and metadata kept intact.",
        notes: [
          "Treat the content source as the system of record.",
          "Preserve titles, URLs, and document identity so an answer can point back to the source.",
          "Re-ingest when content changes. A stale index produces a confident, outdated answer.",
        ],
      },
      {
        id: "chunking",
        label: "Chunking",
        summary:
          "Documents are split into passages retrieval can return on their own. The split is a design decision: coarse passages carry extra noise, and fine passages can lose the point of the section.",
        handoff: "Passages that still read as a complete thought, tied back to the source document.",
        notes: [
          "Prefer boundaries that follow headings and document structure when the source has them.",
          "Keep enough surrounding context that a retrieved passage stands on its own.",
          "Chunking is part of retrieval quality. It is worth revisiting after the first index.",
        ],
      },
      {
        id: "indexing",
        label: "Embeddings & Indexing",
        summary:
          "Each chunk is embedded and written to a search index. Schema, filters, and how the index is updated decide what production retrieval can actually do.",
        handoff: "Embeddings stored with the passage text, ready to be queried.",
        notes: [
          "Azure-based indexing is the production path for enterprise search in this work, including Azure AI Search.",
          "Store the text that will be shown and cited, along with the vector.",
          "Indexing strategy includes freshness: how and when changed content is re-indexed.",
        ],
      },
      {
        id: "retrieval",
        label: "Semantic Retrieval",
        summary:
          "A question is embedded and matched against the index. Semantic search finds passages by meaning, which is what lets someone ask in their own words.",
        handoff: "Passages relevant to the question, scoped to the right documents.",
        notes: [
          "Retrieval sets the ceiling on answer quality. A model can only ground an answer in passages it received.",
          "Question-based search over knowledge articles and documents is the product surface.",
          "Filters and document scope matter in an enterprise corpus. Relevance is vector distance plus context.",
        ],
      },
      {
        id: "response",
        label: "Grounded LLM Response",
        summary:
          "Retrieved passages are passed to the model as context. The response should answer from that context and stay traceable to the documents that supported it.",
        handoff: "A contextual answer a person can trace back to the retrieved content.",
        notes: [
          "Grounding means the answer is constrained by retrieved content.",
          "Contextual answers are only as good as the passages retrieved for the question.",
          "The production shape is search, then a grounded answer, inside the workflow people already use.",
        ],
      },
    ],
    topics: [
      {
        title: "Large language model integration",
        body: "The model sits behind an application boundary: a question comes in, a grounded answer goes out, called from the same services as the rest of the product.",
      },
      {
        title: "Embeddings and semantic search",
        body: "Meaning is represented numerically so a question can meet a passage that shares the idea, including when the words do not match.",
      },
      {
        title: "Document chunking strategies",
        body: "How a document is split decides what retrieval is able to return. Structure-aware splits keep passages intelligible.",
      },
      {
        title: "Context retrieval",
        body: "The passages selected for a question are the context. Answer quality follows the quality of that selection.",
      },
      {
        title: "AI-powered enterprise search",
        body: "Question-based discovery over knowledge articles and documents, built to live with content management and indexing.",
      },
      {
        title: "Azure AI ecosystem",
        body: "Azure AI Search, Azure Cognitive Services, and Azure indexing strategies are the platform side of this work.",
      },
      {
        title: "Production-ready AI systems",
        body: "An index that stays current, answers that trace back to a source, and a delivery path that matches the rest of the application — including CI/CD and cloud deployment.",
      },
    ],
  },
} satisfies Portfolio;

export const navItems = [
  portfolio.sections.about,
  portfolio.sections.skills,
  portfolio.sections.work,
  portfolio.sections.experience,
  portfolio.sections.ai,
  portfolio.sections.contact,
] as const;

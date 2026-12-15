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
  location?: string;
  client?: string;
  summary?: string;
  contributions: readonly string[];
};

export type Education = {
  school: string;
  credential: string;
  detail: string;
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
    phone: string;
    githubUrl: string;
    linkedinUrl: string;
    portraitSrc: string;
    /** Path in public/, or an absolute URL. EDIT */
    resumeUrl: string;
    resumeDownloadName: string;
    copyrightYear: number;
    contactNote: string;
  };
  visitors: {
    namespace: string;
    key: string;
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
  education: Education;
  certifications: readonly string[];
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
    showPlaceholders: false,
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
    currentLine: "Software Developer III - AI · United Wholesale Mortgage",
    heroMeta: "Enterprise · Generative AI · .NET",
    summary: [
      "I am a software engineer passionate about building scalable enterprise applications and AI-powered solutions. My expertise spans full-stack development, cloud engineering, enterprise content management, and Generative AI.",
      "I enjoy transforming complex business challenges into practical software solutions by combining modern application architecture, intelligent search, automation, and AI technologies.",
      "My focus is on building production-ready applications that make information more accessible, improve workflows, and deliver meaningful business value.",
    ],
    aboutBridge:
      "That practice now includes ChatUWM at United Wholesale Mortgage: a Generative AI chatbot for finding enterprise knowledge through conversation, built with RAG, embeddings, and semantic search.",
    email: "sandeep.emailconnect@gmail.com",
    phone: "+1 806-701-9354",
    /* EDIT: GitHub is not on the resume. Replace this URL when you have a public profile. */
    githubUrl: "https://github.com/your-username",
    linkedinUrl: "https://www.linkedin.com/in/sandeepbk",
    portraitSrc: "/portrait.png",
    resumeUrl: "/Sandeep-Kumar-Burramsetty-Resume.pdf",
    resumeDownloadName: "Sandeep-Kumar-Burramsetty-Resume.pdf",
    copyrightYear: 2026,
    contactNote:
      "I am open to conversations about Generative AI, enterprise search, and full-stack engineering — especially work where the system has to hold up in production.",
  },
  visitors: {
    namespace: "sandeepburramsetty.com",
    key: "visits",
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
      lede: "ChatUWM at United Wholesale Mortgage, material-tracking systems for Johnson and Johnson, and policy applications for Nationwide Insurance.",
    },
    experience: {
      id: "experience",
      nav: "Experience",
      index: "04",
      eyebrow: "Experience",
      title: "Professional experience",
      lede: "Enterprise applications and Generative AI at United Wholesale Mortgage, with earlier full-stack delivery for Johnson and Johnson and Nationwide Insurance.",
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
      skills: ["C#", ".NET", ".NET Core", "ASP.NET Core", "TypeScript", "JavaScript", "Python", "SQL"],
    },
    {
      id: "frontend",
      title: "Frontend",
      skills: ["Angular", "React", "HTML5", "CSS3", "Bootstrap", "Responsive UI Development"],
    },
    {
      id: "backend",
      title: "Backend",
      skills: ["REST APIs", "Microservices", "MVC", "Entity Framework", "ADO.NET", "LINQ"],
    },
    {
      id: "ai",
      title: "AI & Generative AI",
      skills: [
        "LLM Integration",
        "Retrieval-Augmented Generation (RAG)",
        "Embeddings",
        "Semantic Search",
        "Document Chunking",
        "Document Intelligence",
        "Prompt Engineering",
        "AI-powered Applications",
        "Vector Search",
      ],
    },
    {
      id: "cloud",
      title: "Cloud & DevOps",
      skills: [
        "Microsoft Azure",
        "Azure AI Search",
        "Azure Cognitive Services",
        "Azure DevOps",
        "Azure App Service",
        "AWS",
        "Docker",
        "Kubernetes",
        "Jenkins",
        "CI/CD",
      ],
    },
    {
      id: "data",
      title: "Data",
      skills: ["SQL Server", "MySQL", "PostgreSQL", "MongoDB", "Oracle", "SSRS"],
    },
    {
      id: "enterprise",
      title: "Enterprise Technologies",
      skills: ["Sitecore", "Coveo", "Hyland Nuxeo", "Enterprise Content Management", "Enterprise Search", "Jira"],
    },
  ],
  projects: [
    {
      id: "chatuwm",
      name: "ChatUWM",
      summary:
        "An internal Generative AI chatbot at United Wholesale Mortgage. Employees ask questions in natural language and reach relevant enterprise knowledge, content, and information. The work connects retrieval-augmented generation, embeddings, semantic search, and content indexing across Sitecore, Coveo, and Hyland Nuxeo.",
      architecture: [
        "Conversational search over enterprise knowledge and documents",
        "RAG and large language model workflows",
        "Document ingestion, content extraction, and chunking",
        "Embeddings and semantic search over indexed knowledge",
        "Content indexing across Sitecore, Coveo, and Hyland Nuxeo",
      ],
      technologies: [
        "C#",
        ".NET Core",
        "ASP.NET Core",
        "REST APIs",
        "Generative AI",
        "RAG",
        "Embeddings",
        "Semantic Search",
        "Sitecore",
        "Coveo",
        "Hyland Nuxeo",
      ],
      impact: [
        "Employees can discover and access enterprise knowledge, content, and information through conversational interactions.",
        "Documents and knowledge articles are indexed so AI-powered experiences can retrieve them.",
      ],
      measuredImpact: "",
    },
    {
      id: "jnj-manufacturing",
      name: "Material Tracking and Product Delivery",
      summary:
        "Websites for material tracking and product delivery in the lens manufacturing process, built at Euniverse Technologies for Johnson and Johnson in Jacksonville, FL. The stack is Angular on the front end and .NET Core services, microservices, and REST APIs against SQL Server.",
      architecture: [
        "Responsive front ends in Angular, HTML, CSS, and JavaScript",
        "Microservices and REST APIs in .NET Core and C#",
        "SQL Server and MySQL data access, including stored procedures",
        "CI/CD in Azure DevOps and hosting on Azure App Service",
        "Operational reporting with SSRS and Tableau",
      ],
      technologies: [
        "Angular",
        ".NET Core",
        "C#",
        "SQL Server",
        "MySQL",
        "Azure DevOps",
        "Azure App Service",
        "Entity Framework",
        "SSRS",
        "Tableau",
      ],
      impact: [
        "Reduced release cycles by 20% by setting up automated CI/CD pipelines in Azure DevOps.",
        "Enhanced database performance by up to 30% by optimizing MySQL queries, stored procedures, and schemas.",
      ],
      measuredImpact: "",
    },
    {
      id: "nationwide",
      name: "Nationwide Insurance Management Applications",
      summary:
        "Insurance management applications for Nationwide Insurance, supporting policy management and the customer experience. Delivery included ASP.NET and Angular interfaces, REST APIs, and CI/CD, with AWS and Azure used for hosting and storage.",
      architecture: [
        "ASP.NET, MVC, and Angular front ends",
        "REST APIs with ASP.NET Web API, Node.js, and Express",
        "CI/CD pipelines in TeamCity",
        "AWS EC2 for hosting and S3 for storage",
        "Azure deployments and SQL Server data access",
      ],
      technologies: [
        "ASP.NET",
        ".NET",
        "Angular",
        "REST APIs",
        "TeamCity",
        "AWS",
        "Microsoft Azure",
        "SQL Server",
      ],
      impact: [
        "TeamCity CI/CD pipelines automated builds and deployments and improved delivery speed and code integration by up to 70%.",
        "Delivery followed Agile ceremonies — stand-ups, sprint planning, and retrospectives — with unit tests around the C# applications.",
      ],
      measuredImpact: "",
    },
  ],
  experience: [
    {
      id: "uwm",
      role: "Software Developer III - AI",
      company: "United Wholesale Mortgage (UWM)",
      location: "Pontiac, MI",
      dates: "Jan 2025 – Present",
      current: true,
      placeholder: false,
      summary:
        "Develop and maintain enterprise .NET applications and contribute to ChatUWM, an internal Generative AI chatbot that helps employees discover enterprise knowledge through conversation.",
      contributions: [
        "Develop and maintain enterprise applications in C#, .NET Core, and ASP.NET Core, including REST APIs that connect applications, content sources, and AI features.",
        "Contribute to ChatUWM, integrating enterprise content and knowledge into conversational experiences.",
        "Support RAG and LLM workflows, including document ingestion, content extraction, chunking, embeddings, and semantic search.",
        "Index ECM content with Sitecore, Coveo, and Hyland Nuxeo so documents and knowledge articles can be retrieved by AI-powered applications.",
        "Work in Agile teams across the delivery path, including CI/CD, testing, deployment, and production support.",
      ],
    },
    {
      id: "euniverse",
      role: ".NET Full Stack Developer",
      company: "Euniverse Technologies",
      client: "Johnson and Johnson, Jacksonville, FL",
      /* EDIT: the resume leaves the end date as [End Date]. Replace it when you have the month. */
      dates: "Jan 2024 – [End Date]",
      current: false,
      placeholder: false,
      summary:
        "Develop and support websites for material tracking and product delivery in the lens manufacturing process.",
      contributions: [
        "Built responsive interfaces with Angular, HTML, CSS, JavaScript, Node.js, and Bootstrap.",
        "Developed microservices and REST APIs with .NET Core, C#, and SQL Server.",
        "Reduced release cycles by 20% with automated CI/CD pipelines in Azure DevOps.",
        "Improved database performance by up to 30% by optimizing MySQL queries, stored procedures, and schemas.",
        "Shipped reporting with SSRS and Tableau, and hosted applications on Azure App Service.",
      ],
    },
    {
      id: "nationwide",
      role: ".NET Developer",
      company: "Nationwide Insurance (TCS)",
      dates: "Sep 2020 – July 2022",
      current: false,
      placeholder: false,
      summary:
        "Developed and supported insurance management applications, covering policy management and the customer experience, with Agile delivery and CI/CD.",
      contributions: [
        "Built the front end with Bootstrap, HTML5, CSS, and JavaScript, and application services in ASP.NET, C#, and Angular.",
        "Created REST APIs with ASP.NET Web API, Node.js, and Express, and used LINQ and ADO.NET for data access.",
        "Improved delivery speed and code integration by up to 70% with TeamCity CI/CD pipelines.",
        "Hosted workloads on AWS EC2 and S3, and deployed applications and databases with Microsoft Azure.",
      ],
    },
  ],
  education: {
    school: "Texas Tech University",
    credential: "Master’s in Computer and Information Science",
    detail: "CGPA 3.83/4.0",
  },
  certifications: [
    "Microsoft Certified: Azure Developer Associate",
    "Microsoft Certified: Power Platform Developer Associate",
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
          "At UWM, content indexing for enterprise search runs through Coveo, Sitecore, and Hyland Nuxeo.",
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
        body: "Certified Azure Developer Associate. Shipped work includes Azure DevOps, Azure App Service, and Azure API Management, with AWS for hosting and storage on other systems. Azure AI Search and Azure Cognitive Services are part of that cloud toolkit.",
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

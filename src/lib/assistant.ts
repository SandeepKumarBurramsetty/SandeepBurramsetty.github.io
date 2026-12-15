import type { Portfolio } from "../data/portfolio";
import { isKnownPlaceholder } from "./placeholders";

function includesAny(text: string, words: readonly string[]): boolean {
  return words.some((word) => text.includes(word));
}

export function answerQuestion(question: string, site: Portfolio): string {
  const text = question.toLowerCase().replace(/[^a-z0-9+#.\s]/g, " ");
  const { profile, experience, projects, skills, education, certifications } = site;

  if (includesAny(text, ["hello", "hi", "hey", "help"])) {
    return `Ask me about ${profile.name}'s experience, projects, skills, education, or how to get in touch.`;
  }

  if (includesAny(text, ["email", "phone", "call", "contact", "linkedin", "reach", "hire"])) {
    const github = isKnownPlaceholder(profile.githubUrl)
      ? "A public GitHub profile is not listed yet."
      : `GitHub: ${profile.githubUrl}`;
    return `${profile.contactNote} Email ${profile.email}. Phone ${profile.phone}. LinkedIn ${profile.linkedinUrl}. ${github}`;
  }

  if (includesAny(text, ["resume", "cv"])) {
    return `The résumé is available from the Download Resume button. The file is ${profile.resumeDownloadName}.`;
  }

  if (includesAny(text, ["education", "degree", "university", "school", "college", "cgpa", "gpa", "master"])) {
    return `${education.school}: ${education.credential}. ${education.detail}.`;
  }

  if (includesAny(text, ["certif", "azure developer", "power platform"])) {
    return `Certifications: ${certifications.join("; ")}.`;
  }

  const project = projects.find(
    (item) => text.includes(item.name.toLowerCase()) || text.includes(item.id.replaceAll("-", " ")),
  );
  if (project || includesAny(text, ["project", "built", "chatuwm", "johnson", "nationwide"])) {
    if (project) {
      return `${project.name}. ${project.summary} Technologies: ${project.technologies.join(", ")}.`;
    }
    return projects.map((item) => `${item.name}: ${item.summary}`).join(" ");
  }

  if (includesAny(text, ["skill", "technolog", "stack", "language", "angular", "azure", "sitecore", "sql"])) {
    return skills.map((group) => `${group.title}: ${group.skills.join(", ")}.`).join(" ");
  }

  if (includesAny(text, ["experience", "work", "job", "role", "uwm", "mortgage", "euniverse", "company"])) {
    return experience
      .map((role) => {
        const where = [role.company, role.client, role.location].filter(Boolean).join(", ");
        return `${role.role} at ${where} (${role.dates}). ${role.summary ?? ""}`;
      })
      .join(" ");
  }

  if (includesAny(text, ["rag", "llm", "ai", "embedding", "search", "chunk"])) {
    return `${site.sections.ai.lede ?? ""} ${profile.aboutBridge}`;
  }

  return `I answer from this portfolio. You can ask about experience, projects such as ChatUWM, skills, education, the résumé, or contact details.`;
}

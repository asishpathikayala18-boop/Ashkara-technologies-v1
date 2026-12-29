import type { Project } from "../data/project-data";

export interface ProjectOverview {
  summary: string;
  keyFeatures: { title: string; detail: string }[];
  conclusion: string;
}

const SPECIFIC_OVERVIEWS: Record<string, ProjectOverview> = {
  "ai-resume-analyzer": {
    summary:
      "The Campus Placement & Resume Screening Portal is designed to streamline the placement process for students and manage their resumes efficiently.",
    keyFeatures: [
      {
        title: "Resume Generation",
        detail:
          "Helps students create professional, ATS-compliant resumes effortlessly, eliminating the need for design expertise.",
      },
      {
        title: "Interview Management",
        detail:
          "Allows institutions to manage interview scheduling and placement tracking, improving preparation efficiency and recruiter compatibility.",
      },
      {
        title: "AI-Powered Tools",
        detail:
          "Offers AI-driven features for resume parsing, keyword matching, aptitude readiness, and mock interview feedback, enhancing the overall placement experience.",
      },
      {
        title: "Real-Time Tracking",
        detail:
          "Enables institutions to track student readiness, manage multi-round interview pipelines, and broadcast live notices about placement drives.",
      },
    ],
    conclusion:
      "These features collectively enhance the placement process, making it more efficient and effective for both students and institutions.",
  },
};

export function getProjectOverview(project: Project): ProjectOverview {
  if (SPECIFIC_OVERVIEWS[project.id]) {
    return SPECIFIC_OVERVIEWS[project.id];
  }

  const stackList = project.technologyLogos.slice(0, 3).join(", ");
  const deliverablesList = project.deliverables.slice(0, 3).join(", ");

  return {
    summary: `${project.title} is a production-ready ${project.category} solution engineered to solve real-world workflows. ${project.description}`,
    keyFeatures: [
      {
        title: "Core Architecture & Stack",
        detail: `Built with ${stackList || "modern industry-standard frameworks"} following clean, modular, and scalable software engineering practices.`,
      },
      {
        title: "Interactive User Experience",
        detail:
          "Features a responsive, intuitive interface with real-time validation, structured workflows, and clear visual feedback.",
      },
      {
        title: "Security & Performance",
        detail:
          "Implements role-based access, optimized data handling, and reliable error boundaries for smooth academic and production demos.",
      },
      {
        title: "Complete Academic & Deployment Kit",
        detail: `Includes ${deliverablesList || "Source Code, Documentation, and Setup Guide"} with full GitHub and live deployment support.`,
      },
    ],
    conclusion: `These capabilities make ${project.title} an ideal, high-impact ${project.engineeringBranch} project ready for final-year evaluation and portfolio showcasing.`,
  };
}

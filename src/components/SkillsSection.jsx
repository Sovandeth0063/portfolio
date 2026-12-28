import React from "react";
import ExpertiseSection from "./ExpertiseSection";
import TechStackSection from "./TechStackSection";

/** What I do (expertise) and what I do it with (tech stack), as one tab of About. */
export default function SkillsSection({
  onSelectProject,
  onSelectTech,
  onOpenInquiry,
}) {
  return (
    <>
      <ExpertiseSection
        onSelectProject={onSelectProject}
        onOpenInquiry={onOpenInquiry}
      />
      <TechStackSection onSelectTech={onSelectTech} />
    </>
  );
}

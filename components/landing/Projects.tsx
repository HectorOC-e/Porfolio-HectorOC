import ProjectCard from "./ProjectCard";
import { SectionHeading, sectionStyle, CARD_GRID } from "./Section";
import type { Project } from "@/lib/supabase/queries";

export default function Projects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <section id="work" style={sectionStyle()}>
      <SectionHeading index="04" eyebrow="PROYECTOS" title="Trabajo seleccionado" />
      <div className={CARD_GRID} style={{ gap: 24 }}>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}

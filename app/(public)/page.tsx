import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import Stack from "@/components/landing/Stack";
import Experience from "@/components/landing/Experience";
import Projects from "@/components/landing/Projects";
import Testimonials from "@/components/landing/Testimonials";
import Contact from "@/components/landing/Contact";
import {
  getProfile,
  getServices,
  getStackGroups,
  getExperience,
  getProjects,
  getTestimonials,
} from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

const DEFAULT_ROLES = [
  "Full-Stack Developer",
  "AI Engineer",
  "Enterprise / SAP",
  "Product Builder",
];

export default async function HomePage() {
  const [profile, services, stack, experience, projects, testimonials] =
    await Promise.all([
      getProfile(),
      getServices(),
      getStackGroups(),
      getExperience(),
      getProjects(),
      getTestimonials(),
    ]);

  const roles = profile?.rol
    ? [profile.rol, ...DEFAULT_ROLES.filter((r) => r !== profile.rol)]
    : DEFAULT_ROLES;

  return (
    <main>
      <Hero profile={profile} roles={roles} />
      <Services services={services} />
      <Stack groups={stack} />
      <Experience jobs={experience} />
      <Projects projects={projects} />
      <Testimonials testimonials={testimonials} />
      <Contact profile={profile} />
    </main>
  );
}

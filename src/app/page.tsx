import { Hero } from "@/components/sections/Hero";
import { Assemble } from "@/components/sections/Assemble";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { Services } from "@/components/sections/Services";
import { BuildYours } from "@/components/sections/BuildYours";
import { Process } from "@/components/sections/Process";
import { DesignWave } from "@/components/sections/DesignWave";
import { Team } from "@/components/sections/Team";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Assemble />
      <ProjectsShowcase />
      <Services />
      <BuildYours />
      <Process />
      <DesignWave />
      <Team />
      <Contact />
    </>
  );
}

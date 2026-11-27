import { Hero } from "@/components/hero";
import { About, Education, SelectedProjects, ThankYou } from "@/components/sections";
import { Showreel } from "@/components/showreel";

export default function Home() {
  return (
    <>
      <Hero />
      <Showreel />
      <SelectedProjects />
      <About />
      <Education />
      <ThankYou />
    </>
  );
}

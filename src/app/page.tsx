import { Hero } from "@/components/hero";
import { HomeScenes } from "@/components/home-scenes";
import { About, Education, SkillsMarquee, Toc, Work } from "@/components/home-sections";
import { Contact, Events, Reel, Social } from "@/components/media-sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Toc />
      <About />
      <Education />
      <SkillsMarquee />
      <Work />
      <Reel />
      <Social />
      <Events />
      <Contact />
      <HomeScenes />
    </>
  );
}

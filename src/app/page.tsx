import { Hero } from "@/components/hero/Hero";
import { Marquee } from "@/components/ui/Marquee";
import { About } from "@/components/about/About";
import { Projects } from "@/components/projects/Projects";
import { Expertise } from "@/components/expertise/Expertise";
import { CreativeLab } from "@/components/creative-lab/CreativeLab";
import { Experience } from "@/components/experience/Experience";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Expertise />
        <CreativeLab />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

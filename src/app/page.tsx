import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import ClientProof from "@/components/sections/ClientProof";
import LatestArticles from "@/components/sections/LatestArticles";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

// Re-render at most once a day so the "years building" stat stays current.
export const revalidate = 86400;

/**
 * The sales landing page: proof first (stats, clients, featured work), then services, a short intro
 * and the quote form.
 * Skills, experience and GitHub activity live on /about; the full form and FAQ on /contact.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ClientProof />
      <Projects />
      <Services />
      <About teaser />
      <LatestArticles />
      <Contact />
    </>
  );
}

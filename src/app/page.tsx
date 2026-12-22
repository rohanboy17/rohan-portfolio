import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import ClientProof from "@/components/sections/ClientProof";
import LatestArticles from "@/components/sections/LatestArticles";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import PartnerOffers from "@/components/sections/PartnerOffers";
import WorkTogether from "@/components/sections/WorkTogether";

// Re-render at most once a day so the "years building" stat stays current.
export const revalidate = 86400;

/**
 * The sales landing page. It says what my outreach promises: a development partner for agencies
 * (white-label) and businesses (online store), per project or weekly, starting small. Then proof,
 * services, how we work together, a short intro and the contact form.
 * Skills, experience and GitHub activity live on /about; the full form and FAQ on /contact.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <PartnerOffers />
      <ClientProof />
      <Projects />
      <Services />
      <WorkTogether />
      <About teaser />
      <LatestArticles />
      <Contact />
    </>
  );
}

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/home/Hero";
import TrustMarquee from "@/components/home/TrustMarquee";
import WhoWeHelp from "@/components/home/WhoWeHelp";
import Roles from "@/components/home/Roles";
import EmployerServices from "@/components/home/EmployerServices";
import CandidateServices from "@/components/home/CandidateServices";
import Testimonials from "@/components/home/Testimonials";
import About from "@/components/home/About";
import Process from "@/components/home/Process";
import MarketFocus from "@/components/home/MarketFocus";
import ContactCta from "@/components/home/ContactCta";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustMarquee />
        <WhoWeHelp />
        <Roles />
        <EmployerServices />
        <CandidateServices />
        <Testimonials />
        <About />
        <Process />
        <MarketFocus />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}

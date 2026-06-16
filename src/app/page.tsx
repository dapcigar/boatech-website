import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustedTechnologies from "@/components/sections/TrustedTechnologies";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Solutions from "@/components/sections/Solutions";
import Industries from "@/components/sections/Industries";
import WhyBoa from "@/components/sections/WhyBoa";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedTechnologies />
        <About />
        <Services />
        <Solutions />
        <Industries />
        <WhyBoa />
        <ProcessTimeline />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

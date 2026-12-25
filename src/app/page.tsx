import Navigation from "@/components/sections/Navigation";
import Hero from "@/components/sections/Hero";
import TrackRecord from "@/components/sections/TrackRecord";
import Marquee from "@/components/sections/Marquee";
import Testimonials from "@/components/sections/Testimonials";
import Solutions from "@/components/sections/Solutions";
import Showcase from "@/components/sections/Showcase";
import CompanyProfile from "@/components/sections/CompanyProfile";
import Projects from "@/components/sections/Projects";
import CaseStudies from "@/components/sections/CaseStudies";
import Engagements from "@/components/sections/Engagements";
import Team from "@/components/sections/Team";
import Blog from "@/components/sections/Blog";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Marquee />
        <TrackRecord />
        <div className="section-divider" />
        <Testimonials />
        <div className="section-divider" />
        <Projects />
        <div className="section-divider" />
        <CaseStudies />
        <div className="section-divider" />
        <Solutions />
        <div className="section-divider" />
        <Showcase />
        <div className="section-divider" />
        <CompanyProfile />
        <div className="section-divider" />
        <Engagements />
        <div className="section-divider" />
        <Team />
        <div className="section-divider" />
        <Blog />
        <div className="section-divider" />
        <FAQ />
        <div className="section-divider" />
        <CTA />
        <div className="section-divider" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

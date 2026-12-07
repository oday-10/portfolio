import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Navbar } from "../components/portfolio/Navbar";
import { Hero } from "../components/portfolio/Hero";
import { Projects } from "../components/portfolio/Projects";
import { Skills } from "../components/portfolio/Skills";
import { About } from "../components/portfolio/About";
import { Contact } from "../components/portfolio/Contact";
import { BackToTop, Footer } from "../components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "oday shkir" },
      { name: "description", content: "معرض أعمال عدي شقير مطوّر Full-Stack يبني تجارب رقمية فاخرة بـ Django و React." },
      { property: "og:title", content: "Oday Shkir — Full-Stack Developer" },
      { property: "og:description", content: "Building luxury digital experiences with Django & React." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index(): ReactNode {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

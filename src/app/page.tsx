import Intro from "@/components/intro";
import About from "@/components/about";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
// import Contact from "@/components/context";
import Skill from "@/components/skills";

export default function Home() {
  return (
    <>
      <header className="w-full bg-gradient-to-r from-lime-50 to-emerald-100 text-green-700 py-10 text-center font-semibold text-2xl sm:text-3xl overflow-hidden">
        <span className="inline-block animate-slideInLeft">
          Think • Build • Improve
        </span>
      </header>
      <main className="max-w-5xl mx-auto space-y-15 px-4 sm:px-16 pt-14 pb-32">
        <Intro />
        <About />
        <Skill />
        <Projects />
        <Experience />
        {/* <Contact /> */}
      </main>
    </>
  );
}

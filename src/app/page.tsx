import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Reveal><Hero /></Reveal>
      <Reveal><Education /></Reveal>
      <Reveal><Projects /></Reveal>
      <Reveal><Skills /></Reveal>
      <Reveal><Certifications /></Reveal>
      <Reveal><Contact /></Reveal>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(700px_500px_at_20%_10%,rgba(120,119,198,0.25),transparent_60%),radial-gradient(500px_400px_at_80%_20%,rgba(16,185,129,0.20),transparent_60%)]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="relative z-10">
            <p className="text-xs uppercase tracking-wider text-foreground/60">Hello, I’m</p>
            <h1 className="mt-2 text-4xl sm:text-5xl font-semibold tracking-tight">Navena RK</h1>
            <p className="mt-4 text-foreground/80">
              MCA student passionate about clean, user-centric solutions and data-driven web experiences.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center rounded-xl bg-foreground text-background px-5 py-2.5 text-sm font-medium shadow-lg shadow-black/20 hover:opacity-90 transition">
                View Projects
              </a>
              <a href="#contact" className="inline-flex items-center rounded-xl border border-white/15 px-5 py-2.5 text-sm backdrop-blur bg-white/5 hover:bg-white/10 transition">
                Contact
              </a>
              <a href="/Navena.pdf" download className="inline-flex items-center rounded-xl border border-white/15 px-5 py-2.5 text-sm backdrop-blur bg-white/5 hover:bg-white/10 transition">
                Download Resume
              </a>
            </div>
          </div>
          <div className="relative flex justify-center md:justify-end">
            <div className="relative h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64 rounded-full p-[2px] bg-gradient-to-b from-white/40 to-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
              <div className="h-full w-full rounded-full backdrop-blur bg-white/5 flex items-center justify-center overflow-hidden">
                <Image src="/Navena.jpeg" alt="Navena RK" width={320} height={320} className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { TrendingUp, Building2, Target, Users } from "lucide-react";
import PipelineLine from "@/components/PipelineLine";
import Reveal from "@/components/Reveal";
import TeamCard from "@/components/TeamCard";

const services = [
  { icon: TrendingUp, title: "Sales Strategy & Execution" },
  { icon: Building2, title: "Management Consulting" },
  { icon: Target, title: "Go-To-Market Advisory" },
  { icon: Users, title: "Fractional Sales Leadership" },
];

const approach = [
  { stage: "Diagnose", detail: "We sit inside your pipeline before recommending anything." },
  { stage: "Design", detail: "A plan built around your team's actual capacity and market." },
  { stage: "Deploy", detail: "We stay hands-on through execution, measured against your numbers." },
];

const team = [
  {
    initials: "JAS",
    name: "Jose Antonio Santiago",
    title: "Owner & Founder",
    years: "30+ years in sales",
    companies: ["Murray Benjamin Electric"],
    offsetClass: "md:translate-y-0",
  },
  {
    initials: "CC",
    name: "Catherine Chinkhan",
    title: "Associate Advisor",
    years: "30 years in finance",
    companies: ["Citi Bank", "KeyBank", "Valley National Bank", "TD Bank"],
    offsetClass: "md:translate-y-16",
  },
  {
    initials: "KM",
    name: "Karenann Marini",
    title: "Purchasing & Procurement Advisor",
    years: "20+ years in procurement",
    companies: ["Pubworx", "Condé Nast"],
    offsetClass: "md:-translate-y-8",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#top" className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight">
            Caitlex
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-slate md:flex">
            <a href="#services" className="transition-colors hover:text-ink">Services</a>
            <a href="#approach" className="transition-colors hover:text-ink">Approach</a>
            <a href="#team" className="transition-colors hover:text-ink">Experience</a>
            <a href="#contact" className="transition-colors hover:text-ink">Contact</a>
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-paper transition-all hover:bg-brick hover:scale-[1.03]"
          >
            Start a conversation
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0">
          <img
            src="/images/hero-rockland.png"
            alt="Rockland County, NY waterfront town"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 pl-10 py-28 text-paper md:pl-14 md:py-40">
          <PipelineLine />
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-brick-tint">
            Consulting & Sales · Rockland County, NY
          </p>
          <h1 className="mt-6 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            We turn stalled pipelines into signed contracts.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-cloud/90">
            Three friends with a combined 80+ years of experience, betting on
            instinct to help other people and companies grow.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-brick px-6 py-3 text-sm font-medium text-paper transition-all hover:bg-brick-tint hover:scale-[1.03]"
            >
              Book an intro call
            </a>
            <a
              href="#services"
              className="rounded-full border border-paper/30 px-6 py-3 text-sm font-medium text-paper transition-colors hover:border-paper/70"
            >
              See what we do
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-6 py-24">
        <Reveal className="max-w-xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-brick">
            What we do
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
            Four ways we get involved
          </h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <div className="group flex h-full flex-col items-start gap-4 rounded-2xl border border-line bg-paper p-8 transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper transition-colors duration-300 group-hover:bg-brick">
                  <s.icon size={22} strokeWidth={2.25} />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold leading-snug">
                  {s.title}
                </h3>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="border-y border-line bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-brick-tint">
              How we work
            </p>
            <h2 className="mt-4 max-w-xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
              Diagnose, design, deploy
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            {approach.map((a, i) => (
              <Reveal key={a.stage} delay={i * 120} className="relative border-l border-white/15 pl-6">
                <span className="font-[family-name:var(--font-mono)] text-xs text-brick-tint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold">
                  {a.stage}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-light">
                  {a.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience / Team */}
      <section id="team" className="mx-auto max-w-6xl px-6 py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-brick">
            The experience
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
            Three friends, selling their instinct.
          </h2>
          <p className="mt-5 text-slate leading-relaxed">
            Caitlex started as a conversation between three people who&apos;d
            already spent decades in sales, finance, and procurement &mdash;
            and decided the instinct they&apos;d built was worth betting on
            together, for other people&apos;s businesses.
          </p>
        </Reveal>

        <Reveal className="mt-16 flex justify-center">
          <div className="font-[family-name:var(--font-display)] text-6xl font-semibold text-brick md:text-7xl">
            80<span className="text-ink">+</span>
          </div>
        </Reveal>
        <p className="-mt-2 text-center font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-slate-light">
          years of combined experience
        </p>

        <div className="mt-20 grid grid-cols-1 gap-16 md:grid-cols-3 md:items-start md:gap-8">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 150} className="flex justify-center">
              <TeamCard {...member} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA / Contact */}
      <section id="contact" className="border-t border-line bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-brick-tint">
                Get in touch
              </p>
              <h2 className="mt-4 max-w-lg font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
                Let&apos;s look at your pipeline together.
              </h2>
              <p className="mt-4 max-w-md text-slate-light">
                Tell us where things are stalling. We&apos;ll respond within
                one business day.
              </p>
            </div>
            <a
              href="mailto:cdchinkhan@caitlexrealty.com"
              className="whitespace-nowrap rounded-full bg-brick px-8 py-4 text-sm font-medium text-paper transition-all hover:scale-[1.03] hover:bg-brick-tint"
            >
              cdchinkhan@caitlexrealty.com
            </a>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-xs text-slate sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Caitlex Consulting & Sales.</span>
          <span>Rockland County, NY · Serving clients nationwide</span>
        </div>
      </footer>
    </div>
  );
}

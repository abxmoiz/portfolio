import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, HeartHandshake, TrendingUp } from "lucide-react";
import { JourneyMap } from "@/components/life/JourneyMap";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata: Metadata = {
  title: "My Journey | Abdul Moiz",
  description: "From Pakistan to Germany: the story behind the CV, and the places along the way.",
};

const CHAPTERS = [
  { when: "Pakistan", title: "Born curious", text: "I was born in Pakistan, always eager to learn and to earn my own way." },
  { when: "Age 17", title: "First clients", text: "I started my career as a freelancer on Fiverr, working on real websites and apps for real people." },
  { when: "2020 – 2024", title: "Degree and industry", text: "B.S. in Computer Science at Iqra University, then QA roles including Huawei Technologies." },
  { when: "2025 – today", title: "Germany", text: "Master's at the University of Bonn and software engineering at Premergency." },
];

const VALUES = [
  { icon: TrendingUp, title: "Keep learning", text: "New country, new language, new stack. I treat each one as the next thing to get good at." },
  { icon: Compass, title: "Own my path", text: "Freelancing early taught me to find the work, deliver it and stand behind it." },
  { icon: HeartHandshake, title: "Be useful", text: "I want my work to matter to people. Today that means software for public emergency services." },
];

export default function LifePage() {
  return (
    <div className="space-y-10 sm:space-y-14">
      <section>
        <SpotlightCard className="p-5 sm:p-8 lg:p-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-7">
              <p className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-orange-400">Beyond the CV</p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
                <span className="text-gradient-arctic">From Pakistan to Europe</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                I started working at 17, moved to Germany for my Master&apos;s, and have kept exploring since. This is the
                person behind the pull requests.
              </p>
              <a
                href="#map"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/15 px-5 py-2.5 text-sm font-medium text-orange-100 transition-colors hover:border-orange-400"
              >
                Explore the map
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <figure className="lg:col-span-5">
              <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/50">
                <Image src="/life/farewell.webp" alt="A goodbye hug at the airport departure hall" fill priority sizes="384px" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-center text-xs text-slate-400">The goodbye before a new chapter.</figcaption>
            </figure>
          </div>
        </SpotlightCard>
      </section>

      <section className="space-y-6">
        <SectionTitle n="01" eyebrow="Story">How I got here</SectionTitle>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CHAPTERS.map((c, i) => (
            <li key={c.title}>
              <SpotlightCard delay={i * 0.06} className="h-full p-5">
                <p className="font-mono-code text-[11px] font-bold text-orange-300">{c.when}</p>
                <div className="my-3 h-px bg-gradient-to-r from-orange-400 via-blue-400/50 to-transparent" />
                <h3 className="text-base font-bold text-white">{c.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">{c.text}</p>
              </SpotlightCard>
            </li>
          ))}
        </ol>
      </section>

      <section id="map" className="scroll-mt-28 space-y-6">
        <SectionTitle n="02" eyebrow="Places" hint="Pick a country on the map or from the list.">
          Where I&apos;ve been
        </SectionTitle>
        <JourneyMap />
      </section>

      <section className="space-y-6">
        <SectionTitle n="03" eyebrow="Mindset">What drives me</SectionTitle>
        <div className="grid gap-4 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <SpotlightCard key={v.title} delay={i * 0.06} className="h-full p-6">
              <v.icon className="h-6 w-6 text-orange-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-white">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{v.text}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <SpotlightCard className="p-6 text-center sm:p-10">
        <p className="text-lg font-semibold text-white sm:text-2xl">Want to work together?</p>
        <Link
          href="/#contact"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-orange-600 px-6 py-3 text-sm font-semibold text-white"
        >
          Get in touch
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </SpotlightCard>
    </div>
  );
}

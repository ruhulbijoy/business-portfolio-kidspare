import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import maze from "@/assets/maze.png.asset.json";
import stemKit from "@/assets/stem-kit.jpg.asset.json";
import boat from "@/assets/boat.png.asset.json";
import compass from "@/assets/compass.png.asset.json";
import solarCar from "@/assets/solar-car.png.asset.json";
import marsRobot from "@/assets/mars-robot.png.asset.json";
import spaceExplorer from "@/assets/space-explorer.png.asset.json";
import walkingRobot from "@/assets/walking-robot.png.asset.json";
import blocks from "@/assets/blocks.png.asset.json";
import bijoy from "@/assets/bijoy.jpg.asset.json";
import muhir from "@/assets/muhir.png.asset.json";
import kidspareLogo from "@/assets/kidspare-logo-new.png.asset.json";
import puzzleBook from "@/assets/puzzle-book.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KIDSPARE — স্ক্রিন ছাড়াই শেখা, খেলার মধ্যেই বিকাশ" },
      {
        name: "description",
        content:
          "KIDSPARE — বাংলাদেশের স্ক্রিন-ফ্রি শিক্ষামূলক গেম, STEM কিট ও অ্যাক্টিভিটি ব্র্যান্ড। শিশুর মনোযোগ, যুক্তি, সৃজনশীলতা ও আত্মবিশ্বাস বিকাশের অর্থবহ খেলনা।",
      },
      { name: "author", content: "KIDSPARE" },
      { property: "og:title", content: "KIDSPARE — স্ক্রিন ছাড়াই শেখা, খেলার মধ্যেই বিকাশ" },
      {
        property: "og:description",
        content:
          "শিশুর জন্য অর্থবহ, স্ক্রিন-ফ্রি শিক্ষামূলক গেম, STEM কিট ও অ্যাক্টিভিটি — KIDSPARE।",
      },
      { property: "og:image", content: maze.url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: maze.url },
    ],
  }),
  component: Index,
});

const NAV = [
  { id: "hero", label: "হোম" },
  { id: "about", label: "আমাদের সম্পর্কে" },
  { id: "products", label: "আমাদের পণ্য" },
  { id: "skills", label: "শিশুর বিকাশ" },
  { id: "founders", label: "কো-ফাউন্ডার&nbsp;" },
  { id: "contact", label: "যোগাযোগ" },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#hero" className={`flex items-center gap-2 ${className}`} aria-label="KIDSPARE">
      <img
        src={kidspareLogo.url}
        alt="KIDSPARE"
        className="h-14 w-auto object-contain"
      />
    </a>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 ${
            scrolled ? "glass shadow-soft" : "bg-transparent"
          }`}
        >
          <Logo />
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-primary-soft hover:text-ink"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-primary-soft shadow-soft transition-transform hover:-translate-y-0.5 md:inline-flex"
          >
            যোগাযোগ
          </a>
          <button
            aria-label="menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl bg-card shadow-soft md:hidden"
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-ink" />
              <span className="block h-0.5 w-5 bg-ink" />
            </span>
          </button>
        </div>
        {open && (
          <div className="mt-2 grid gap-1 rounded-2xl glass p-3 shadow-soft md:hidden">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-ink hover:bg-primary-soft"
              >
                {n.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-hero pt-32 pb-24 md:pt-40 md:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "oklch(0.88 0.06 185 / 0.5)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full blur-3xl"
        style={{ background: "oklch(0.85 0.14 75 / 0.18)" }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 md:grid-cols-12">
        <div className="md:col-span-6">
          <div className="reveal inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-ink shadow-soft">
            <span className="h-2 w-2 rounded-full bg-amber-grad" />
            বাংলাদেশের স্ক্রিন-ফ্রি লার্নিং ব্র্যান্ড
          </div>
          <h1 className="reveal mt-6 font-display text-4xl font-bold leading-[1.15] text-ink sm:text-5xl md:text-6xl">
            খেলার মধ্যেই <br className="hidden sm:block" />
            <span className="relative inline-block">
              শেখা, বিকাশ
              <span
                aria-hidden
                className="absolute -bottom-2 left-0 h-2 w-full rounded-full bg-amber-grad opacity-80"
              />
            </span>{" "}
            ও আত্মবিশ্বাস
          </h1>
          <p className="reveal mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            KIDSPARE এমন সব শিক্ষামূলক গেম, সাইন্স এক্সপেরিমেন্ট কিট এবং অ্যাক্টিভিটি বুক তৈরি করে যা শিশুদের মনোযোগ,
            যুক্তি, সৃজনশীলতা এবং আত্মবিশ্বাস গড়ে তুলতে সাহায্য করে।
          </p>
          <div className="reveal mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-primary-soft shadow-lift transition-transform hover:-translate-y-0.5"
            >
              আমাদের পণ্য দেখুন
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full bg-card px-7 py-3.5 text-sm font-semibold text-ink shadow-soft transition-colors hover:bg-primary-soft"
            >
              আমাদের গল্প
            </a>
          </div>

          <dl className="reveal mt-10 grid max-w-md grid-cols-3 gap-6">
            {[
              { k: "৪+", v: "ইউনিক পণ্য" },
              { k: "১০০%", v: "স্ক্রিন-ফ্রি" },
              { k: "৬+", v: "STEM প্রজেক্ট" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-2xl font-bold text-ink">{s.k}</dt>
                <dd className="text-xs text-ink-soft">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal md:col-span-6">
          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            {/* Backplate */}
            <div className="absolute inset-6 rounded-[2.5rem] bg-mint shadow-glow" />
            <div className="absolute inset-10 rounded-[2rem] glass" />

            {/* Main floating product */}
            <div className="absolute inset-0 grid place-items-center">
              <img
                src={maze.url}
                alt="ফোকাস প্র্যাকটিস গেম"
                className="float-slow w-[78%] drop-shadow-2xl"
                loading="eager"
              />
            </div>

            {/* Small floating cards */}
            <div className="float-med absolute -left-2 bottom-10 w-36 rounded-2xl bg-card p-3 shadow-lift sm:left-4">
              <img src={solarCar.url} alt="সোলার কার" className="h-20 w-full object-contain" />
              <p className="mt-1 text-center font-display text-xs font-semibold text-ink">
                সোলার কার
              </p>
            </div>
            <div className="float-fast absolute -right-2 top-10 w-36 rounded-2xl bg-card p-3 shadow-lift sm:right-2">
              <img
                src={walkingRobot.url}
                alt="ওয়াকিং রোবট"
                className="h-20 w-full object-contain"
              />
              <p className="mt-1 text-center font-display text-xs font-semibold text-ink">
                ওয়াকিং রোবট
              </p>
            </div>
            <div className="float-med absolute right-8 -bottom-2 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-primary-soft shadow-lift">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Screen-Free Play
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  desc,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={`reveal mx-auto max-w-2xl ${align === "center" ? "text-center" : "text-left"}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-ink">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {desc && <p className="mt-4 text-base leading-relaxed text-ink-soft">{desc}</p>}
    </div>
  );
}

function About() {
  const paragraphs = [
    "বর্তমান সময়ে শিশুদের জীবনে স্ক্রিনের উপস্থিতি আগের যেকোনো সময়ের চেয়ে বেশি।",
    "অনেক অভিভাবক এমন বিকল্প খুঁজছেন যা একইসাথে মজার, শিক্ষণীয় এবং শিশুর বিকাশে সহায়ক।",
    "সেই প্রয়োজন থেকেই KIDSPARE-এর যাত্রা।",
    "আমরা বিশ্বাস করি অর্থবহ খেলা শিশুর মনোযোগ, কৌতূহল ও আত্মবিশ্বাস গড়ে তোলে।",
  ];
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader eyebrow="আমাদের সম্পর্কে" title="কেন KIDSPARE" />
        <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="reveal md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lift">
              <img
                src={stemKit.url}
                alt="খুদে বিজ্ঞানী এক্সপেরিমেন্ট কিট"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="md:col-span-7">
            <ol className="space-y-6">
              {paragraphs.map((p, i) => (
                <li key={i} className="reveal flex gap-4">
                  <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-amber-grad font-display text-sm font-bold text-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-lg leading-relaxed text-ink-soft md:text-xl">{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section id="mission" className="px-4 pb-24 md:pb-32">
      <div className="reveal mx-auto max-w-6xl overflow-hidden rounded-3xl bg-ink p-8 shadow-lift md:p-16">
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary-soft">
              আমাদের লক্ষ্য
            </span>
            <div className="mt-4 font-display text-6xl font-bold text-accent">“</div>
          </div>
          <p className="font-display text-2xl font-semibold leading-snug text-primary-soft md:col-span-9 md:text-4xl">
            অর্থবহ, স্ক্রিন-ফ্রি খেলাধুলার মাধ্যমে শিশুদের মনোযোগী, আত্মবিশ্বাসী ও কৌতূহলী করে গড়ে
            তুলতে সাহায্য করা।
          </p>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  const items = [
    { t: "উদ্দেশ্যমূলক খেলা", d: "প্রতিটি গেইম বাচ্চাদের মধ্যে শেখার উদ্দীপনা তৈরী করবে। " },
    { t: "স্ক্রিন ছাড়া শেখা", d: "ডিজিটাল স্লেভারি থেকে ওদেরকে দূরে রাখা চেষ্টা। " },
    { t: "সহজ খেলা, গভীর প্রভাব", d: "ছোট অ্যাক্টিভিটি, বড় পরিবর্তন।" },
    { t: "দক্ষতার বিকাশ", d: "জীবনব্যাপী দক্ষতার ভিত্তি।" },
    { t: "শিশুর নিজস্ব অনুসন্ধান", d: "নিজে নিজে শেখার আনন্দ।" },
    { t: "কৌতূহল থেকে শেখা", d: "প্রশ্ন থেকেই তৈরী হয় সকল সমস্যার সমাধান। " },
  ];
  return (
    <section id="philosophy" className="bg-primary-soft/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader eyebrow="লক্ষ" title="আমাদের লক্ষ " />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <div
              key={it.t}
              className="reveal group relative overflow-hidden rounded-3xl bg-card p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="font-display text-sm font-bold text-accent">
                ০{i + 1}
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-ink">{it.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{it.d}</p>
              <span
                aria-hidden
                className="absolute -right-12 -bottom-12 h-32 w-32 rounded-full bg-mint opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemSolution() {
  const left = [
    "অতিরিক্ত স্ক্রিন টাইম",
    "মনোযোগ কমে যাওয়া",
    "অফলাইন কার্যক্রমের অভাব",
    "হাত-চোখের সমন্বয়ের দুর্বলতা",
    "উপকারী খেলনা বেছে নিতে দ্বিধা",
  ];
  const right = [
    "মনোযোগ বৃদ্ধি",
    "যুক্তিভিত্তিক চিন্তা",
    "হ্যান্ডস-অন শেখা",
    "কৌতূহল তৈরি",
    "আত্মবিশ্বাস বৃদ্ধি",
  ];
  return (
    <section id="problem" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="সমস্যা ও সমাধান"
          title="যে সমস্যাগুলো আমরা সমাধান করতে চাই"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="reveal rounded-3xl border border-border bg-card p-8 shadow-soft">
            <span className="inline-block rounded-full bg-destructive/10 px-3 py-1 text-xs font-semibold text-destructive">
              সমস্যা
            </span>
            <ul className="mt-6 space-y-4">
              {left.map((x) => (
                <li key={x} className="flex items-start gap-3 text-ink-soft">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-destructive" />
                  <span className="text-base">{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-3xl bg-mint p-8 shadow-lift">
            <span className="inline-block rounded-full bg-ink px-3 py-1 text-xs font-semibold text-primary-soft">
              KIDSPARE সমাধান
            </span>
            <ul className="mt-6 space-y-4">
              {right.map((x) => (
                <li key={x} className="flex items-start gap-3 text-ink">
                  <span className="mt-1 grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] font-bold text-primary-soft">
                    ✓
                  </span>
                  <span className="text-base font-medium">{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const PRODUCTS = [
  {
    name: "ফোকাস প্র্যাকটিস গেম",
    image: maze.url,
    description:
      "শিশুর মনোযোগ, ধৈর্য এবং হাত-চোখের সমন্বয় উন্নত করার জন্য ডিজাইন করা স্ক্রিন-ফ্রি গেম।",
    benefits: ["Concentration", "Hand-Eye Coordination", "Patience", "Screen-Free Engagement"],
  },
  {
    name: "খুদে বিজ্ঞানী সাইন্স এক্সপেরিমেন্ট কিট",
    image: stemKit.url,
    description: "৬টি মজার বিজ্ঞানভিত্তিক প্রজেক্টের মাধ্যমে STEM শেখার হাতে-কলমে অভিজ্ঞতা।",
    experiments: [
      { name: "Walking Robot", img: walkingRobot.url },
      { name: "Solar Mars Robot", img: marsRobot.url },
      { name: "Solar Car", img: solarCar.url },
      { name: "Space Explorer", img: spaceExplorer.url },
      { name: "Pedestal Compass", img: compass.url },
      { name: "Water Running Boat", img: boat.url },
    ],
  },
  {
    name: "KIDSPARE SmartBuild Building Blocks",
    image: blocks.url,
    description:
      "শিশুদের সৃজনশীলতা, গঠনমূলক চিন্তা ও সমস্যা সমাধানের দক্ষতা বাড়াতে সহায়ক।",
    badges: ["৫+ বছর", "120 পিস", "STEM Learning"],
  },
  {
    name: "কিডস্পেয়ার পাজল বুক",
    status: "Launching Soon",
    image: puzzleBook.url,
    description:
      "ছবি পাজল, সংখ্যা ধাঁধা, মেজ ধাঁধা ও শব্দ খেলা — বুদ্ধি, মজা আর শেখার অসাধারণ এক বই।",
  },
];

function Products() {
  return (
    <section id="products" className="bg-primary-soft/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="আমাদের পণ্যসমূহ"
          title="অর্থবহ খেলার একটি সম্পূর্ণ ইকোসিস্টেম"
          desc="প্রতিটি KIDSPARE পণ্য তৈরি হয়েছে একটি স্পষ্ট শেখার লক্ষ্যে — মনোযোগ, যুক্তি, সৃজনশীলতা ও আত্মবিশ্বাসের বিকাশে।"
        />

        <div className="mt-16 space-y-10">
          {/* Product 1 */}
          <article className="reveal grid items-center gap-8 overflow-hidden rounded-3xl bg-card p-6 shadow-soft md:grid-cols-12 md:gap-12 md:p-10">
            <div className="md:col-span-6 order-2 md:order-1">
              <span className="inline-block rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-ink">
                পণ্য ০১
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-ink md:text-3xl">
                {PRODUCTS[0].name}
              </h3>
              <p className="mt-3 text-ink-soft">{PRODUCTS[0].description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {PRODUCTS[0].benefits!.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-ink-soft"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative md:col-span-6 order-1 md:order-2">
              <div className="aspect-square overflow-hidden rounded-3xl bg-mint shadow-glow">
                <img
                  src={PRODUCTS[0].image}
                  alt={PRODUCTS[0].name}
                  className="float-slow h-full w-full object-contain p-6"
                  loading="lazy"
                />
              </div>
            </div>
          </article>

          {/* Product 2 STEM */}
          <article className="reveal overflow-hidden rounded-3xl bg-ink p-6 shadow-lift md:p-10">
            <div className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-6">
                <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-ink">
                  পণ্য ০২ · STEM
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-primary-soft md:text-3xl">
                  {PRODUCTS[1].name}
                </h3>
                <p className="mt-3 text-primary-soft/80">{PRODUCTS[1].description}</p>
              </div>
              <div className="md:col-span-6">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                  <img
                    src={PRODUCTS[1].image}
                    alt={PRODUCTS[1].name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent">
                ৬টি প্রজেক্ট
              </h4>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {PRODUCTS[1].experiments!.map((e) => (
                  <div
                    key={e.name}
                    className="group rounded-2xl bg-primary-soft/10 p-3 transition-colors hover:bg-primary-soft/20"
                  >
                    <div className="aspect-square overflow-hidden rounded-xl bg-card">
                      <img
                        src={e.img}
                        alt={e.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <p className="mt-2 text-center text-xs font-medium text-primary-soft">
                      {e.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Product 3 Blocks */}
          <article className="reveal grid items-center gap-8 overflow-hidden rounded-3xl bg-card p-6 shadow-soft md:grid-cols-12 md:gap-12 md:p-10">
            <div className="md:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-mint">
                <img
                  src={PRODUCTS[2].image}
                  alt={PRODUCTS[2].name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="md:col-span-6">
              <span className="inline-block rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-ink">
                পণ্য ০৩
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-ink md:text-3xl">
                {PRODUCTS[2].name}
              </h3>
              <p className="mt-3 text-ink-soft">{PRODUCTS[2].description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {PRODUCTS[2].badges!.map((b) => (
                  <span
                    key={b}
                    className="rounded-full bg-amber-grad px-3 py-1.5 text-xs font-semibold text-ink"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Product 4 Coming soon */}
          <article className="reveal grid items-center gap-8 overflow-hidden rounded-3xl bg-card p-6 shadow-soft md:grid-cols-12 md:gap-12 md:p-10">
            <div className="md:col-span-6 order-2 md:order-1">
              <span className="inline-block rounded-full bg-ink px-3 py-1 text-xs font-semibold text-primary-soft">
                পণ্য ০৪ · Launching Soon
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-ink md:text-3xl">
                {PRODUCTS[3].name}
              </h3>
              <p className="mt-3 max-w-xl text-ink-soft">{PRODUCTS[3].description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["ছবি পাজল", "সংখ্যা ধাঁধা", "মেজ ধাঁধা", "শব্দ খেলা"].map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-ink-soft"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <div className="md:col-span-6 order-1 md:order-2">
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-mint shadow-glow">
                <img
                  src={PRODUCTS[3].image}
                  alt={PRODUCTS[3].name}
                  className="float-slow h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const items = [
    { t: "মনোযোগ", i: "◎" },
    { t: "লজিক্যাল চিন্তা", i: "◇" },
    { t: "সমস্যা সমাধান", i: "✦" },
    { t: "হাত-চোখের সমন্বয়", i: "✛" },
    { t: "ফাইন মোটর স্কিল", i: "❖" },
    { t: "সৃজনশীলতা", i: "✺" },
    { t: "কৌতূহল", i: "?" },
    { t: "আত্মবিশ্বাস", i: "★" },
  ];
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="শিশুর বিকাশ"
          title="শিশুরা কী শিখে"
          desc="প্রতিটি KIDSPARE অভিজ্ঞতা শিশুর মধ্যে গড়ে তোলে এই মৌলিক দক্ষতাগুলো।"
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {items.map((s, i) => (
            <div
              key={s.t}
              className="reveal group flex flex-col items-start rounded-3xl bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:bg-ink hover:shadow-lift"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mint font-display text-xl text-ink transition-colors group-hover:bg-accent">
                {s.i}
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-ink transition-colors group-hover:text-primary-soft">
                {s.t}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Founders() {
  const founders = [
    {
      name: "Ruhul Amin Bijoy",
      designation: "Co-Founder",
      image: bijoy.url,
      bio: "KIDSPARE-এর ব্র্যান্ড, মার্কেটিং এবং শিক্ষামূলক ভিশন পরিচালনা করেন।",
    },
    {
      name: "Md. Muhir Uddin",
      designation: "Co-Founder",
      image: muhir.url,
      bio: "KIDSPARE-এর অপারেশন, প্রোডাক্ট এবং সিস্টেম ডেভেলপমেন্ট পরিচালনা করেন।",
    },
  ];
  return (
    <section id="founders" className="bg-primary-soft/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader eyebrow="টিম" title="কো-ফাউন্ডার&nbsp;" />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {founders.map((f) => (
            <div
              key={f.name}
              className="reveal group overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="aspect-[5/4] overflow-hidden bg-mint">
                {f.image ? (
                  <img
                    src={f.image}
                    alt={f.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center">
                    <span className="font-display text-7xl font-bold text-ink/40">
                      {f.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {f.designation}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink">{f.name}</h3>
                <p className="mt-3 text-ink-soft">{f.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandStatement() {
  return (
    <section className="px-4 py-24 md:py-32">
      <div className="reveal mx-auto max-w-5xl text-center">
        <span className="font-display text-7xl text-accent">“</span>
        <p className="mt-2 font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl md:text-4xl">
          KIDSPARE অর্থবহ, স্ক্রিন-ফ্রি গেম তৈরি করে যা শিশুদের মনোযোগ, বুদ্ধিমত্তা এবং আত্মবিশ্বাস
          গড়ে তুলতে সাহায্য করে—একটি চিন্তাশীল খেলার মাধ্যমে।
        </p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-4 pb-24 md:pb-32">
      <div className="reveal mx-auto max-w-6xl overflow-hidden rounded-3xl bg-ink p-8 shadow-lift md:p-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <span className="inline-block rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary-soft">
              যোগাযোগ
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-primary-soft md:text-5xl">
              চলুন একসাথে শিশুদের জন্য আরও ভালো শেখার অভিজ্ঞতা তৈরি করি।
            </h2>
            <p className="mt-4 text-primary-soft/70">
              পার্টনারশিপ, অর্ডার বা যেকোনো প্রশ্নে আমাদের সাথে যুক্ত হোন।
            </p>
          </div>
          <div className="space-y-4 md:col-span-6">
            {[
              { l: "Phone", v: "+880 1XXX-XXXXXX", href: "tel:+880" },
              { l: "Email", v: "hello@kidspare.com", href: "mailto:hello@kidspare.com" },
              { l: "Facebook", v: "facebook.com/kidspare", href: "https://facebook.com/kidspare" },
            ].map((c) => (
              <a
                key={c.l}
                href={c.href}
                className="group flex items-center justify-between rounded-2xl bg-primary-soft/5 px-6 py-5 ring-1 ring-primary-soft/10 transition-colors hover:bg-primary-soft/10"
              >
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-accent">
                    {c.l}
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold text-primary-soft">
                    {c.v}
                  </div>
                </div>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-accent font-bold text-ink transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-primary-soft/30 py-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4">
        <Logo />
        <p className="text-sm text-ink-soft">
          KIDSPARE — Screen-Free Learning For Growing Minds
        </p>
        <p className="text-xs text-ink-soft">
          © {new Date().getFullYear()} KIDSPARE. সর্বস্বত্ব সংরক্ষিত।
        </p>
      </div>
    </footer>
  );
}

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <About />
        <Mission />
        <Philosophy />
        <ProblemSolution />
        <Products />
        <Skills />
        <Founders />
        <BrandStatement />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

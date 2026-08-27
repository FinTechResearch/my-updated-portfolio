"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ChipCanvas } from "@/components/chip-canvas";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SECTION_IDS = ["#s0", "#builds", "#s4", "#s5", "#s6", "#s7"];

const NAV_LINKS = [
  { href: "#builds", label: "BUILDS" },
  { href: "#s4", label: "PHILOSOPHY" },
  { href: "#s5", label: "CONTACT" },
  { href: "#s6", label: "BOOK" },
  { href: "#s7", label: "GIG" },
];

const MARQUEE_A = [
  "PYTHON",
  "AI & AUTOMATION",
  "LLM PIPELINES · GROQ / LLAMA 3.3",
  "SAAS · BROWSER EXTENSIONS",
  "WEB AUDIO API",
  "PROMPT ENGINEERING",
];

const MARQUEE_B = [
  "HTML5 / CSS3",
  "JAVASCRIPT",
  "JAVA · ANDROID",
  "SQLITE",
  "GIT & GITHUB",
  "TTS PIPELINES",
  "SHIP EARLY · SHIP OFTEN",
];

const HERO_STATS = [
  { count: 5, pad: 2, suffix: "", label: "TOOLS SHIPPED" },
  { count: 100, pad: 0, suffix: "%", label: "SELF-TAUGHT" },
  { count: 1, pad: 2, suffix: "", label: "INSTINCT, REPEATED" },
  { count: 0, pad: 2, suffix: "", label: "PERMISSIONS WAITED FOR" },
];

type Build = {
  id: string;
  num: string;
  tag: string;
  title: string;
  copy: string[];
  tags: string[];
  file: string;
  badge: string;
  visual: "pipe" | "eq" | "script";
  caption: React.ReactNode;
};

const BUILDS: Build[] = [
  {
    id: "s1",
    num: "01",
    tag: "THE ORIGIN",
    title: "It started with a PDF that took too long to read.",
    copy: [
      "The kind of chore everyone puts up with. A document too long to skim, text you just need copied out, and no reason it should take more than one click. So I built the click, taught myself the rest from whatever free tutorial was open in the next tab, and shipped it as a real tool, priced and listed on my own.",
      "Then I noticed something worth noticing. That same extracted text could become an audiobook, if it passed through one more tool I had already built. Two small utilities, designed to talk to each other.",
    ],
    tags: ["Python", "Text Extraction", "TTS Pipeline", "Sold Independently"],
    file: "pipeline.py",
    badge: "SHIPPED · SELF-PRICED",
    visual: "pipe",
    caption: null,
  },
  {
    id: "s2",
    num: "02",
    tag: "THE ITCH",
    title: "The browser felt flat. So I made it move.",
    copy: [
      "Music in one tab, coursework in another, most of the day. Everyone's browser looks like that. It always felt static. So I built FREQUENZ, a real time visualizer that turns whatever is playing into motion, live, in the new tab page.",
      "Nobody asked for it. I just wanted the thing I stared at for eight hours a day to feel alive. When it turned out other people wanted that too, I priced it myself, in tiers, and shipped it.",
    ],
    tags: ["Web Audio API", "Canvas Rendering", "Real-Time Frequency Analysis", "Self-Built Licensing Tiers"],
    file: "frequenz.ts",
    badge: "LIVE · TIER-PRICED",
    visual: "eq",
    caption: null,
  },
  {
    id: "s3",
    num: "03",
    tag: "THE ESCALATION",
    title: "Then I built for someone else's time, not my own.",
    copy: [
      "A task most creators know too well. Watching a video back just to write it up, scrubbing, pausing, transcribing by hand. So I built ScriptWave. Point it at any video, and it pulls the transcript, runs it through Llama 3.3, and hands back a structured, ready to record script.",
      "Hook, body, CTA, teleprompter included. This is where it stopped being just for me.",
    ],
    tags: ["AI Integration, Groq / Llama 3.3", "Transcript Extraction", "Prompt Engineering", "Built-In Teleprompter"],
    file: "scriptwave.ai",
    badge: "AI PIPELINE",
    visual: "script",
    caption: null,
  },
];

/* ---------- Small presentational helpers ---------- */

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="font-mono text-[11px] tracking-[0.35em] text-[#B794FF]">
      <span className="text-[#FB7185]">/</span>/ {children}
    </p>
  );
}

function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-md border border-[#3A3554] bg-[#B794FF]/5 px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#C9BFFF]">
      {children}
    </span>
  );
}

/** Terminal-style "module die" wrapper with PCB pin strips on the sides. */
function ModuleCard({
  file,
  badge,
  children,
}: {
  file: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <div className="no-print pointer-events-none absolute -left-2 top-8 bottom-8 w-2 bg-[repeating-linear-gradient(180deg,#4A4370_0px,#4A4370_5px,transparent_5px,transparent_14px)]" />
      <div className="no-print pointer-events-none absolute -right-2 top-8 bottom-8 w-2 bg-[repeating-linear-gradient(180deg,#4A4370_0px,#4A4370_5px,transparent_5px,transparent_14px)]" />
      <div className="relative rounded-xl border border-white/10 bg-[#0D0D16]/90 shadow-[0_0_60px_rgba(183,148,255,0.07)]">
        <div className="flex items-center gap-3 rounded-t-xl border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <span className="flex gap-1.5">
            <i className="size-2 rounded-full bg-[#FB7185]/70" />
            <i className="size-2 rounded-full bg-[#B794FF]/70" />
            <i className="size-2 rounded-full bg-[#7DD3FC]/70" />
          </span>
          <span className="font-mono text-xs text-[#A3A0B8]">{file}</span>
          <span className="ml-auto rounded border border-[#B794FF]/40 bg-[#B794FF]/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.18em] text-[#B794FF]">
            {badge}
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Vertical signal chain: IN pad -> logic -> OUT pad. */
function Pipe({
  steps,
}: {
  steps: { icon: string; text: string; kind: "in" | "fn" | "out" }[];
}) {
  return (
    <div className="flex flex-col px-6 py-6">
      {steps.map((s, i) => (
        <div key={i} className="contents">
          {i > 0 && (
            <div className="mx-auto my-1 flex h-5 items-center justify-center font-mono text-[10px] text-[#5F5C74]">
              ↓
            </div>
          )}
          <div className="pipe-step flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] px-4 py-2.5 font-mono text-[12.5px]">
            <span className={s.kind === "out" ? "text-[#7DD3FC]" : "text-[#FB7185]"}>
              {s.icon}
            </span>
            <span
              className={
                s.kind === "out"
                  ? "font-medium text-[#7DD3FC]"
                  : s.kind === "fn"
                    ? "text-[#B794FF]"
                    : "text-[#A3A0B8]"
              }
            >
              {s.text}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Horizontal signal chain (for the gig band). */
function PipeH({ steps }: { steps: { text: string; kind: "in" | "fn" | "out" }[] }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {steps.map((s, i) => (
        <div key={i} className="flex items-center gap-3">
          {i > 0 && <span className="font-mono text-[#5F5C74]">→</span>}
          <span
            className={`pipe-step rounded-lg border px-4 py-2.5 font-mono text-xs ${
              s.kind === "out"
                ? "border-[#7DD3FC]/40 bg-[#7DD3FC]/10 text-[#7DD3FC]"
                : s.kind === "fn"
                  ? "border-[#B794FF]/40 bg-[#B794FF]/10 text-[#B794FF]"
                  : "border-white/10 bg-white/[0.02] text-[#A3A0B8]"
            }`}
          >
            {s.text}
          </span>
        </div>
      ))}
    </div>
  );
}

/** FREQUENZ EQ bars. */
function EqVisual() {
  const bars = [55, 85, 40, 95, 65, 75, 45, 90, 60];
  return (
    <div className="px-6 pb-6 pt-7">
      <div className="eq-visual flex h-52 items-end justify-center gap-2">
        {bars.map((h, i) => (
          <div
            key={i}
            className="eq-bar w-2.5 rounded-t bg-gradient-to-t from-[#3A3554] via-[#B794FF] to-[#FB7185] shadow-[0_0_14px_rgba(183,148,255,0.35)]"
            style={
              {
                "--h": `${h}%`,
                height: `${h * 0.55}%`,
                animation: `eq 1.1s ease-in-out ${i * 0.1}s infinite`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <div className="mt-5 flex justify-between font-mono text-[10px] tracking-[0.16em] text-[#5F5C74]">
        <span>
          INPUT: <b className="text-[#FB7185]">WHATEVER IS PLAYING</b>
        </span>
        <span>
          OUTPUT: <b className="text-[#FB7185]">LIVE MOTION</b>
        </span>
      </div>
    </div>
  );
}

/** ScriptWave structured-script lines. */
function ScriptVisual() {
  const rows = [
    { tag: "HOOK", w: "w-[38%]" },
    { tag: "BODY", w: "w-[86%]" },
    { tag: "BODY", w: "w-[72%]" },
    { tag: "CTA", w: "w-[52%]" },
  ];
  return (
    <div className="px-6 py-7">
      {rows.map((row, i) => (
        <div key={i} className="mb-3.5 flex items-center gap-2.5">
          <span className="shrink-0 rounded bg-gradient-to-r from-[#FB7185] to-[#B794FF] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#07070D]">
            {row.tag}
          </span>
          <div
            className={`script-line h-2 flex-1 rounded-sm bg-gradient-to-r from-white/10 to-[#3A3554] ${row.w}`}
          />
        </div>
      ))}
      <div className="mt-5 font-mono text-[10px] tracking-[0.16em] text-[#5F5C74]">
        MODEL: <b className="text-[#B794FF]">LLAMA 3.3</b> · OUTPUT:{" "}
        <b className="text-[#B794FF]">READY TO RECORD</b>
      </div>
    </div>
  );
}

function BuildVisual({ build }: { build: Build }) {
  if (build.visual === "eq") return <EqVisual />;
  if (build.visual === "script") return <ScriptVisual />;
  return (
    <Pipe
      steps={[
        { icon: "▸", text: "PDF_INPUT.pdf", kind: "in" },
        { icon: "λ", text: "extract_text()", kind: "fn" },
        { icon: "λ", text: "synthesize_speech()", kind: "fn" },
        { icon: "✔", text: "audiobook.mp3", kind: "out" },
      ]}
    />
  );
}

export function ChipPortfolio() {
  const mainRef = useRef<HTMLElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const safe = contextSafe ?? ((fn: (e: Event) => void) => fn);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        gsap.set(".reveal-line, .panel-copy, .panel-visual, .bento-tile, .sr", {
          autoAlpha: 1,
          y: 0,
          scale: 1,
        });
        return;
      }

      /* ---------- Lenis smooth scroll <-> GSAP ticker ---------- */
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      /* ---------- Anchor navigation through Lenis ---------- */
      const onAnchor = safe((e: Event) => {
        const a = e.currentTarget as HTMLAnchorElement;
        const href = a.getAttribute("href");
        if (href && href.length > 1 && document.querySelector(href)) {
          e.preventDefault();
          lenis.scrollTo(href, { offset: -60, duration: 1.4 });
        }
      });
      const anchors = gsap.utils.toArray<HTMLAnchorElement>('a[href^="#"]');
      anchors.forEach((a) => a.addEventListener("click", onAnchor));

      /* ---------- Scroll progress + topbar ---------- */
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          gsap.set(".progress-fill", { scaleX: self.progress });
        },
      });
      ScrollTrigger.create({
        start: 60,
        end: "max",
        onToggle: (self) => {
          document.querySelector(".topbar")?.classList.toggle("scrolled", self.isActive);
        },
      });

      /* ---------- Section counter (bottom-right) ---------- */
      const counterEl = document.querySelector<HTMLElement>(".page-counter");
      SECTION_IDS.forEach((id, i) => {
        ScrollTrigger.create({
          trigger: id,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            document
              .querySelector(`[data-nav="${id}"]`)
              ?.classList.toggle("active", self.isActive);
            if (counterEl && self.isActive) {
              counterEl.textContent = `${String(i + 1).padStart(2, "0")} / ${String(
                SECTION_IDS.length
              ).padStart(2, "0")}`;
            }
          },
        });
      });

      /* ---------- Hero intro: line-mask reveals ---------- */
      gsap.from(".hero-line-inner", {
        yPercent: 110,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.14,
        delay: 0.2,
      });
      gsap.from(".hero-fade", {
        y: 26,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.8,
      });
      gsap.from(".hero-chip", {
        scale: 0.8,
        autoAlpha: 0,
        rotation: -20,
        duration: 1.3,
        ease: "back.out(1.6)",
        delay: 0.5,
      });

      /* ---------- Hero: floating chip + scroll-scrubbed rotation ---------- */
      gsap.to(".hero-chip-float", {
        y: -18,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
      gsap.to(".hero-chip", {
        rotation: 12,
        y: -70,
        ease: "none",
        scrollTrigger: { trigger: "#s0", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-content", {
        yPercent: -18,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: "#s0", start: "top top", end: "bottom 25%", scrub: true },
      });

      /* ---------- Hero: stat counters ---------- */
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const target = Number(el.dataset.count ?? 0);
        const pad = Number(el.dataset.pad ?? 0);
        const suffix = el.dataset.suffix ?? "";
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          delay: 1.2,
          onUpdate: () => {
            let s = String(Math.round(obj.v));
            if (pad) s = s.padStart(pad, "0");
            el.textContent = s + suffix;
          },
          scrollTrigger: { trigger: el, start: "top 95%" },
        });
      });

      /* ---------- Dual velocity-reactive marquees ---------- */
      const m1 = gsap.to(".marquee-a", {
        xPercent: -50,
        duration: 22,
        repeat: -1,
        ease: "none",
      });
      const m2 = gsap.fromTo(
        ".marquee-b",
        { xPercent: -50 },
        { xPercent: 0, duration: 28, repeat: -1, ease: "none" }
      );
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const ts = gsap.utils.clamp(1, 5, Math.abs(self.getVelocity()) / 900);
          m1.timeScale(ts);
          m2.timeScale(ts);
          gsap.to([m1, m2], { timeScale: 1, duration: 1.2, overwrite: true, delay: 0.15 });
        },
      });

      /* ---------- Generic scroll reveals ---------- */
      gsap.utils.toArray<HTMLElement>(".sr").forEach((el) => {
        gsap.from(el, {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          delay: Number(el.dataset.delay ?? 0) * 0.15,
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      /* ---------- BUILDS: pinned horizontal showcase ---------- */
      const track = document.querySelector<HTMLElement>(".builds-track");
      let buildTween: gsap.core.Tween | undefined;
      if (track) {
        buildTween = gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: ".builds",
            start: "top top",
            end: () => `+=${track.scrollWidth - window.innerWidth}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.to(".builds-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".builds",
            start: "top top",
            end: () => `+=${track.scrollWidth - window.innerWidth}`,
            scrub: true,
          },
        });
        /* Per-panel parallax riding on the horizontal tween */
        gsap.utils.toArray<HTMLElement>(".panel-copy, .panel-visual").forEach((el) => {
          gsap.from(el, {
            y: 70,
            autoAlpha: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              containerAnimation: buildTween,
              start: "left 85%",
            },
          });
        });
        gsap.utils.toArray<HTMLElement>(".panel-num").forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: 12 },
            {
              xPercent: -12,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                containerAnimation: buildTween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
      }

      /* ---------- Pipe steps boot when their card enters ---------- */
      gsap.utils.toArray<HTMLElement>(".builds .pipe-card").forEach((card) => {
        gsap.from(card.querySelectorAll(".pipe-step"), {
          x: -24,
          autoAlpha: 0,
          stagger: 0.16,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            containerAnimation: buildTween!,
            start: "left 80%",
          },
        });
      });
      gsap.utils.toArray<HTMLElement>(".pipe-card-vert").forEach((card) => {
        gsap.from(card.querySelectorAll(".pipe-step"), {
          x: -24,
          autoAlpha: 0,
          stagger: 0.16,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: { trigger: card, start: "top 80%" },
        });
      });

      /* ---------- EQ + script visuals ---------- */
      gsap.from(".eq-bar", {
        scaleY: 0,
        transformOrigin: "bottom center",
        stagger: 0.06,
        duration: 0.6,
        ease: "back.out(2)",
        scrollTrigger: { trigger: ".eq-visual", containerAnimation: buildTween!, start: "left 80%" },
      });
      gsap.from(".script-line", {
        scaleX: 0.2,
        autoAlpha: 0,
        transformOrigin: "left center",
        stagger: 0.15,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".script-visual",
          containerAnimation: buildTween!,
          start: "left 80%",
        },
      });

      /* ---------- PHILOSOPHY: drawn line + activating steps ---------- */
      gsap.fromTo(
        ".phil-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: ".phil-steps",
            start: "top 70%",
            end: "bottom 55%",
            scrub: true,
          },
        }
      );
      gsap.utils.toArray<HTMLElement>(".phil-step").forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 65%",
          end: "bottom 40%",
          onToggle: (self) => step.classList.toggle("step-active", self.isActive),
        });
      });

      /* ---------- BENTO tiles: staggered rise ---------- */
      gsap.from(".bento-tile", {
        y: 60,
        autoAlpha: 0,
        scale: 0.97,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".bento", start: "top 75%" },
      });

      /* ---------- GIG band: outline marquee ---------- */
      gsap.to(".gig-marquee", {
        xPercent: -50,
        duration: 18,
        repeat: -1,
        ease: "none",
      });

      /* ---------- FOOTER: name fills on scroll ---------- */
      gsap.fromTo(
        ".footer-fill",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          ease: "none",
          scrollTrigger: {
            trigger: ".footer-name",
            start: "top 90%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );

      /* ---------- Cursor glow ---------- */
      const glow = document.querySelector(".cursor-glow");
      let onMove: ((e: MouseEvent) => void) | undefined;
      if (glow && window.matchMedia("(pointer: fine)").matches) {
        gsap.set(glow, { xPercent: -50, yPercent: -50 });
        const gx = gsap.quickTo(glow, "x", { duration: 0.5, ease: "power3" });
        const gy = gsap.quickTo(glow, "y", { duration: 0.5, ease: "power3" });
        onMove = (e) => {
          gx(e.clientX);
          gy(e.clientY);
        };
        window.addEventListener("mousemove", onMove, { passive: true });
      }

      /* ---------- Cleanup ---------- */
      return () => {
        if (onMove) window.removeEventListener("mousemove", onMove);
        anchors.forEach((a) => a.removeEventListener("click", onAnchor));
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    },
    { scope: mainRef }
  );

  const onClickPrint = (e: React.MouseEvent) => {
    e.preventDefault();
    window.print();
  };

  return (
    <main
      ref={mainRef}
      className="page-root relative min-h-screen overflow-x-clip bg-[#07070D] text-[#F2F0FA]"
    >
      {/* ================= ATMOSPHERE ================= */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_120%_100%_at_50%_0%,#000_20%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(700px_500px_at_10%_-5%,rgba(139,92,246,0.18),transparent_60%),radial-gradient(650px_480px_at_92%_25%,rgba(251,113,133,0.10),transparent_60%),radial-gradient(800px_600px_at_50%_100%,rgba(125,211,252,0.08),transparent_60%)]"
      />
      <ChipCanvas />
      <div
        aria-hidden="true"
        className="cursor-glow no-print pointer-events-none fixed left-0 top-0 z-[1] size-[620px] rounded-full bg-[radial-gradient(circle,rgba(183,148,255,0.09),transparent_60%)] mix-blend-screen"
      />

      {/* Scroll progress + section counter */}
      <div className="no-print fixed inset-x-0 top-0 z-[60] h-0.5 bg-white/5">
        <div className="progress-fill h-full origin-left scale-x-0 bg-gradient-to-r from-[#B794FF] via-[#FB7185] to-[#7DD3FC]" />
      </div>
      <div className="page-counter no-print fixed bottom-6 right-6 z-40 font-mono text-[11px] tracking-[0.25em] text-[#5F5C74]">
        01 / 06
      </div>

      {/* ================= TOPBAR ================= */}
      <header className="topbar no-print fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#s0" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-md border border-[#B794FF]/40 bg-[#B794FF]/10 font-mono text-xs font-semibold text-[#B794FF] shadow-[0_0_18px_rgba(183,148,255,0.25)]">
              AM
            </span>
            <span className="hidden font-mono text-xs tracking-[0.25em] text-[#F2F0FA] sm:block">
              ADITYA&nbsp;MADHOK
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-[#A3A0B8] md:flex">
              <i className="size-1.5 animate-[blink_1.4s_ease-in-out_infinite] rounded-full bg-[#FB7185]" />
              OPEN TO BUILD
            </span>
          </a>
          <nav className="hidden gap-6 font-mono text-[11px] tracking-[0.14em] lg:flex">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} data-nav={l.href} className="top-link">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#s5"
            className="rounded-lg border border-[#B794FF]/40 bg-[#B794FF]/10 px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#B794FF] transition-all hover:bg-[#B794FF]/20 hover:shadow-[0_0_24px_rgba(183,148,255,0.25)]"
          >
            LET&apos;S&nbsp;BUILD&nbsp;→
          </a>
        </div>
      </header>

      <div className="relative z-10">
        {/* ================= S0 — HERO ================= */}
        <section
          id="s0"
          className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pb-20 pt-32 md:px-[8vw]"
        >
          <p className="no-print absolute left-4 top-1/2 hidden origin-left -rotate-90 font-mono text-[10px] tracking-[0.4em] text-[#5F5C74] xl:block">
            PORTFOLIO — SILICON EDITION v2.0
          </p>
          <div
            aria-hidden="true"
            className="scanline no-print pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-[#B794FF]/[0.05] to-transparent"
          />

          {/* floating chip */}
          <div className="hero-chip no-print pointer-events-none absolute right-[7%] top-[14%] hidden lg:block">
            <div className="hero-chip-float relative size-60 rotate-6 rounded-2xl border border-[#B794FF]/25 bg-gradient-to-br from-[#171426] to-[#0D0D16] p-5 shadow-[0_0_80px_rgba(183,148,255,0.12)]">
              <span className="absolute -top-2 left-8 right-8 h-2 bg-[repeating-linear-gradient(90deg,#4A4370_0px,#4A4370_5px,transparent_5px,transparent_14px)]" />
              <span className="absolute -bottom-2 left-8 right-8 h-2 bg-[repeating-linear-gradient(90deg,#4A4370_0px,#4A4370_5px,transparent_5px,transparent_14px)]" />
              <span className="absolute -left-2 bottom-8 top-8 w-2 bg-[repeating-linear-gradient(180deg,#4A4370_0px,#4A4370_5px,transparent_5px,transparent_14px)]" />
              <span className="absolute -right-2 bottom-8 top-8 w-2 bg-[repeating-linear-gradient(180deg,#4A4370_0px,#4A4370_5px,transparent_5px,transparent_14px)]" />
              <div className="grid h-full w-full place-items-center rounded-lg border border-[#B794FF]/15 bg-[#07070D]/60">
                <div className="grid size-16 place-items-center rounded-full border border-[#FB7185]/40">
                  <i className="size-4 animate-[blink_1.6s_ease-in-out_infinite] rounded-full bg-[#FB7185] shadow-[0_0_24px_rgba(251,113,133,0.8)]" />
                </div>
              </div>
            </div>
          </div>

          <div className="hero-content relative">
            <div className="hero-fade mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#B794FF]/30 bg-[#B794FF]/5 px-4 py-1.5 font-mono text-[10px] tracking-[0.22em] text-[#B794FF]">
                <i className="size-1.5 animate-[blink_1.4s_ease-in-out_infinite] rounded-full bg-[#B794FF]" />
                AVAILABLE FOR THE NEXT BUILD
              </span>
            </div>

            <h1 className="font-sans text-[clamp(3.8rem,13vw,10.5rem)] font-black leading-[0.86] tracking-tighter">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">
                  ADITYA<span className="text-[#B794FF]">.</span>
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner text-outline block">MADHOK</span>
              </span>
            </h1>

            <p className="hero-fade mt-8 font-mono text-[11px] tracking-[0.28em] text-[#A3A0B8] md:text-xs">
              <span className="text-[#FB7185]">AI SOFTWARE ENGINEER</span>
              <span className="mx-2 text-[#5F5C74]">|</span>
              PYTHON<span className="text-[#B794FF]">.</span>AUTOMATION
              <span className="text-[#B794FF]">.</span>SAAS
              <span className="text-[#B794FF]">.</span>BROWSER EXTENSIONS
            </p>

            <p className="hero-fade mt-8 max-w-xl text-xl leading-relaxed text-[#C6C2D8] md:text-2xl">
              I build the fix{" "}
              <b className="font-semibold text-[#F2F0FA]">
                before someone else gets around to it.
              </b>
            </p>

            <p className="hero-fade mt-4 font-mono text-[10px] tracking-[0.25em] text-[#5F5C74]">
              PYTHON<span className="mx-2 text-[#FB7185]">·</span>AI &amp; AUTOMATION
              <span className="mx-2 text-[#FB7185]">·</span>5 TOOLS SHIPPED
              <span className="mx-2 text-[#FB7185]">·</span>1 INSTINCT
            </p>

            {/* stat strip */}
            <div className="hero-fade mt-16 grid grid-cols-2 gap-y-8 border-t border-white/10 pt-8 md:grid-cols-4">
              {HERO_STATS.map((s) => (
                <div
                  key={s.label}
                  className="border-l border-white/10 pl-5 first:border-l-0 first:pl-0"
                >
                  <span
                    className="stat-num block font-mono text-3xl font-semibold text-[#B794FF] md:text-4xl"
                    data-count={s.count}
                    data-pad={s.pad}
                    data-suffix={s.suffix}
                  >
                    {String(s.count).padStart(Math.max(s.pad, String(s.count).length), "0")}
                    {s.suffix}
                  </span>
                  <span className="mt-2 block font-mono text-[9px] tracking-[0.18em] text-[#5F5C74]">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-8 left-6 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.18em] text-[#5F5C74] md:left-[8vw]">
            <span className="animate-[bob_1.8s_ease-in-out_infinite] text-[#B794FF]">↓</span>
            <span>SCROLL TO SEE HOW</span>
          </div>
        </section>

        {/* ================= DUAL MARQUEES ================= */}
        <div className="no-print relative overflow-hidden border-y border-white/10 py-5" aria-hidden="true">
          <div className="flex w-max items-center">
            <div className="marquee-a flex w-max items-center gap-10 pr-10">
              {[...MARQUEE_A, ...MARQUEE_A].map((t, i) => (
                <span
                  key={i}
                  className="flex items-center gap-10 whitespace-nowrap font-mono text-[11px] tracking-[0.22em] text-[#B794FF]/70"
                >
                  {t}
                  <span className="text-[7px] text-[#FB7185]">◆</span>
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4 flex w-max items-center">
            <div className="marquee-b flex w-max items-center gap-10 pr-10">
              {[...MARQUEE_B, ...MARQUEE_B].map((t, i) => (
                <span
                  key={i}
                  className="text-outline flex items-center gap-10 whitespace-nowrap font-mono text-[11px] tracking-[0.22em]"
                >
                  {t}
                  <span className="text-[7px] text-[#7DD3FC]">◆</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ================= BUILDS — pinned horizontal showcase ================= */}
        <section id="builds" className="builds relative h-screen overflow-hidden">
          <div className="flex h-full flex-col justify-center">
            <div className="builds-track flex items-center gap-[6vw] px-[8vw] pt-14">
              {/* intro panel */}
              <div className="w-[38vw] shrink-0">
                <Eyebrow>SELECTED BUILDS</Eyebrow>
                <h2 className="mt-6 text-5xl font-black tracking-tighter md:text-7xl">
                  Three builds,
                  <br />
                  one instinct
                  <span className="text-[#FB7185]">.</span>
                </h2>
                <p className="mt-6 max-w-sm leading-relaxed text-[#A3A0B8]">
                  Scroll — the board slides sideways. Each module is something I noticed,
                  built and shipped.
                </p>
                <p className="mt-10 animate-[bob_1.8s_ease-in-out_infinite] font-mono text-[11px] tracking-[0.2em] text-[#5F5C74]">
                  SCROLL →
                </p>
              </div>

              {/* project panels */}
              {BUILDS.map((b) => (
                <article
                  key={b.id}
                  id={b.id}
                  className="relative grid h-[72vh] w-[88vw] shrink-0 grid-cols-1 items-center gap-10 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0D0D16] to-[#0A0A12] p-8 md:w-[74vw] md:p-12 lg:grid-cols-2"
                >
                  <span
                    aria-hidden="true"
                    className="panel-num pointer-events-none absolute -right-6 -top-10 select-none font-sans text-[11rem] font-black leading-none text-white/[0.04] md:text-[16rem]"
                  >
                    {b.num}
                  </span>
                  <div className="panel-copy relative">
                    <Eyebrow>{b.tag}</Eyebrow>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-4xl">
                      {b.title}
                    </h3>
                    {b.copy.map((c, i) => (
                      <p key={i} className="mt-4 text-sm leading-relaxed text-[#A3A0B8] md:text-base">
                        {c}
                      </p>
                    ))}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {b.tags.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  </div>
                  <div className="panel-visual relative">
                    <div className="pipe-card">
                      <ModuleCard file={b.file} badge={b.badge}>
                        <BuildVisual build={b} />
                      </ModuleCard>
                    </div>
                  </div>
                </article>
              ))}

              {/* outro nudge */}
              <div className="w-[30vw] shrink-0">
                <p className="font-mono text-[11px] tracking-[0.25em] text-[#5F5C74]">
                  MORE BELOW ↓
                </p>
              </div>
            </div>

            {/* horizontal progress */}
            <div className="mx-[8vw] mt-10 h-0.5 bg-white/10">
              <div className="builds-progress h-full origin-left scale-x-0 bg-gradient-to-r from-[#B794FF] to-[#FB7185]" />
            </div>
          </div>
        </section>

        {/* ================= S4 — PHILOSOPHY / ANCHOR ================= */}
        <section id="s4" className="relative px-6 py-32 md:px-[8vw]">
          <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1fr_1.15fr]">
            {/* sticky column */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>THE ANCHOR</Eyebrow>
              <h2 className="sr mt-5 text-4xl font-black tracking-tighter md:text-6xl">
                Not every problem is about
                <span className="text-[#FB7185]"> saving time.</span>
              </h2>
              <div className="sr mt-10 max-w-md rounded-xl border border-[#B794FF]/25 bg-gradient-to-b from-[#B794FF]/10 to-[#0D0D16]/80 p-7 shadow-[0_0_50px_rgba(183,148,255,0.12)]" data-delay="1">
                <div className="mb-2 font-serif text-5xl leading-none text-[#FB7185] [text-shadow:0_0_18px_rgba(251,113,133,0.4)]">
                  &ldquo;
                </div>
                <p className="text-base italic leading-relaxed text-[#E5E2F2] md:text-lg">
                  Thy word is a lamp unto my feet, and a light unto my path.
                </p>
                <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.18em] text-[#5F5C74]">
                  PSALM 119:105 · SPIRITUAL BIBLE READER
                </div>
              </div>
              <p className="sr mt-8 max-w-md leading-relaxed text-[#A3A0B8]" data-delay="2">
                <strong className="text-[#F2F0FA]">Spiritual Bible Reader</strong> is a
                verse, a clean screen, a voice reading it aloud when reading is not
                possible but listening is. Different tool, same instinct: notice the gap,
                close it, keep it simple.
              </p>
            </div>

            {/* scrolling column */}
            <div>
              <h3 className="sr text-2xl font-semibold tracking-tight md:text-3xl">
                Five tools. One instinct, repeated at every scale.
              </h3>
              <p className="sr mt-6 leading-relaxed text-[#A3A0B8]" data-delay="1">
                From a one click utility sold for a little extra money, to an AI
                pipeline, to something built for someone&apos;s quiet morning, the pattern
                never changed. I build it, ship it, and find out later who else needed
                it.
              </p>
              <p className="sr mt-5 leading-relaxed text-[#A3A0B8]" data-delay="2">
                Somewhere along the way, it stopped feeling like a string of side
                projects and started feeling like a direction.{" "}
                <strong className="text-[#F2F0FA]">
                  I want to build SaaS products and browser extensions that put my
                  skillset to work for people at scale
                </strong>
                , not just for the person sitting next to me with the same problem.
              </p>
              <p className="sr mt-5 leading-relaxed text-[#A3A0B8]" data-delay="3">
                AI native products, built and shipped the same way I always have, end to
                end, on my own, without waiting for a title or a resume line to make it
                official.
              </p>

              {/* drawn-line steps */}
              <div className="phil-steps relative mt-14 space-y-12 pl-10">
                <span className="absolute left-[5px] top-1 h-full w-px bg-white/10" />
                <span className="phil-line absolute left-[5px] top-1 h-full w-px origin-top scale-y-0 bg-gradient-to-b from-[#B794FF] via-[#FB7185] to-[#7DD3FC] shadow-[0_0_12px_rgba(183,148,255,0.6)]" />
                {[
                  {
                    num: "01",
                    title: "Notice the gap",
                    body: "The gap nobody asked to fill. The chore everyone puts up with. That flicker of \"why is this still manual?\" — that's the input signal.",
                  },
                  {
                    num: "02",
                    title: "Build it end to end",
                    body: "Design, code, price, list, support — on my own. Self-taught from whatever free tutorial was open in the next tab.",
                  },
                  {
                    num: "03",
                    title: "Ship, then find out",
                    body: "Ship it, then find out who else needed it. Five tools later, the pattern is the product.",
                  },
                ].map((s) => (
                  <div key={s.num} className="phil-step relative transition-opacity duration-500">
                    <span className="absolute -left-10 top-1 grid size-[11px] place-items-center">
                      <i className="size-[11px] rounded-full border border-[#3A3554] bg-[#0D0D16] transition-all duration-500 phil-dot" />
                    </span>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-[#B794FF]">
                      {s.num}
                    </div>
                    <div className="mt-2 text-xl font-semibold tracking-tight">{s.title}</div>
                    <p className="mt-2 max-w-md leading-relaxed text-[#A3A0B8]">{s.body}</p>
                  </div>
                ))}
              </div>

              <div className="sr mt-14 flex flex-wrap gap-2.5" data-delay="1">
                {[
                  "Python",
                  "AI & Automation",
                  "HTML5 / CSS3",
                  "JavaScript",
                  "Java (Android)",
                  "SQLite",
                  "Git & GitHub",
                ].map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= S5 — CONTACT (bento) ================= */}
        <section id="s5" className="relative px-6 py-32 md:px-[8vw]">
          <div className="mx-auto max-w-6xl">
            <Eyebrow>NEXT BUILD</Eyebrow>
            <h2 className="sr mt-5 text-4xl font-black tracking-tighter md:text-7xl">
              Have a problem worth{" "}
              <span className="bg-gradient-to-r from-[#B794FF] via-[#FB7185] to-[#7DD3FC] bg-clip-text text-transparent">
                fixing?
              </span>
            </h2>
            <p className="sr mt-6 max-w-xl leading-relaxed text-[#A3A0B8]" data-delay="1">
              SaaS, browser extensions, AI-native tools, or a one-off fix that needs to
              exist yesterday. If it&apos;s a gap, I&apos;ll close it.
            </p>

            <div className="bento mt-14 grid gap-4 md:grid-cols-3">
              {/* email — hero tile */}
              <a
                href="mailto:adityamadhok2026@gmail.com"
                className="bento-tile group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl border border-[#B794FF]/30 bg-gradient-to-br from-[#B794FF]/15 to-transparent p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B794FF] hover:shadow-[0_0_60px_rgba(183,148,255,0.2)] md:col-span-2"
              >
                <span className="font-mono text-[10px] tracking-[0.25em] text-[#B794FF]">
                  PRIMARY CHANNEL
                </span>
                <span className="mt-6 break-all font-mono text-xl text-[#F2F0FA] transition-colors group-hover:text-[#B794FF] md:text-3xl">
                  adityamadhok2026@gmail.com
                </span>
                <span className="absolute right-6 top-6 text-2xl text-[#B794FF] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2">
                  ↗
                </span>
              </a>

              {/* phone */}
              <a
                href="tel:+918429254399"
                className="bento-tile group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7DD3FC]/60 hover:shadow-[0_0_50px_rgba(125,211,252,0.15)]"
              >
                <span className="font-mono text-[10px] tracking-[0.25em] text-[#5F5C74]">
                  DIRECT LINE
                </span>
                <span className="mt-6 font-mono text-lg text-[#F2F0FA] md:text-2xl">
                  +91 84292 54399
                </span>
                <span className="absolute right-6 top-6 text-xl text-[#7DD3FC] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2">
                  ↗
                </span>
              </a>

              {/* book */}
              <a
                href="https://calendly.com/adityamadhok2026/30min"
                target="_blank"
                rel="noopener"
                className="bento-tile group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FB7185]/60 hover:shadow-[0_0_50px_rgba(251,113,133,0.15)]"
              >
                <span className="font-mono text-[10px] tracking-[0.25em] text-[#FB7185]">
                  BOOK A SESSION
                </span>
                <span className="mt-6 text-lg font-semibold text-[#F2F0FA]">
                  30 min, no pitch —
                  <br />
                  just a real talk.
                </span>
                <span className="absolute right-6 top-6 text-xl text-[#FB7185] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2">
                  ↗
                </span>
              </a>

              {/* fiverr */}
              <a
                href="https://www.fiverr.com/adityamadhokdev/build-custom-ai-powered-web-apps-and-automation-tools"
                target="_blank"
                rel="noopener"
                className="bento-tile group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B794FF]/60 hover:shadow-[0_0_50px_rgba(183,148,255,0.15)]"
              >
                <span className="font-mono text-[10px] tracking-[0.25em] text-[#B794FF]">
                  FREELANCE
                </span>
                <span className="mt-6 text-lg font-semibold text-[#F2F0FA]">
                  Custom AI web apps
                  <br />
                  &amp; automation tools.
                </span>
                <span className="absolute right-6 top-6 text-xl text-[#B794FF] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2">
                  ↗
                </span>
              </a>

              {/* socials + download */}
              <div className="bento-tile flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-7">
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {[
                    { label: "LINKEDIN ↗", href: "https://www.linkedin.com/in/aditya-madhok-035359l44a" },
                    { label: "GITHUB ↗", href: "https://github.com/FinTechResearch" },
                    { label: "ALL LINKS ↗", href: "https://linktr.ee/adityamadhok" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener"
                      className="border-b border-white/10 pb-0.5 font-mono text-xs tracking-[0.14em] text-[#A3A0B8] transition-colors hover:border-[#B794FF] hover:text-[#B794FF]"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
                <a
                  href="#"
                  onClick={onClickPrint}
                  title="Save as PDF"
                  className="mt-6 inline-flex items-center gap-3 self-start rounded-lg border border-[#B794FF]/35 bg-[#B794FF]/10 px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-[#EAEEF5] transition-all hover:border-[#B794FF] hover:shadow-[0_0_30px_rgba(183,148,255,0.2)]"
                >
                  <span className="grid size-6 place-items-center rounded-md bg-gradient-to-br from-[#B794FF] to-[#FB7185] text-[#07070D]">
                    ↓
                  </span>
                  <span>PORTFOLIO AS PDF</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= S6 — BOOK ================= */}
        <section id="s6" className="relative px-6 py-32 md:px-[8vw]">
          <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow>BOOK A SESSION</Eyebrow>
              <div className="mt-6 flex items-end gap-6">
                <span className="sr bg-gradient-to-b from-[#FB7185] to-[#B794FF] bg-clip-text font-sans text-[7rem] font-black leading-none tracking-tighter text-transparent md:text-[10rem]">
                  30
                </span>
                <span className="pb-4 font-mono text-sm tracking-[0.3em] text-[#5F5C74]">
                  MIN
                </span>
              </div>
              <h2 className="sr mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                Let&apos;s talk it through, one on one.
              </h2>
              <p className="sr mt-6 max-w-lg leading-relaxed text-[#A3A0B8]" data-delay="1">
                No pitch. Just a real conversation about your idea, your problem, or
                your build. Whether you need a second brain on a SaaS, an AI tool, a
                browser extension, or just someone to think through the architecture
                with — this is that call.
              </p>
              <p className="sr mt-4 max-w-lg leading-relaxed text-[#A3A0B8]" data-delay="2">
                I do this because some problems are better solved in a conversation than
                in a README.
              </p>
              <a
                href="https://calendly.com/adityamadhok2026/30min"
                target="_blank"
                rel="noopener"
                className="sr mt-9 inline-flex items-center justify-between gap-6 rounded-xl border border-[#FB7185]/40 bg-gradient-to-r from-[#FB7185]/15 to-transparent px-7 py-5 font-mono text-sm text-[#FB7185] transition-all duration-300 hover:-translate-y-1 hover:border-[#FB7185] hover:shadow-[0_0_50px_rgba(251,113,133,0.2)] md:text-base"
                data-delay="3"
              >
                <span>BOOK 30 MIN TALK → CALENDLY</span>
                <span>→</span>
              </a>
            </div>
            <div className="sr" data-delay="1">
              <div className="pipe-card-vert">
                <ModuleCard file="calendly.sh" badge="BOOK A SLOT">
                  <Pipe
                    steps={[
                      { icon: "▸", text: "PICK A TIME", kind: "in" },
                      { icon: "λ", text: "30_MIN_SESSION", kind: "fn" },
                      { icon: "✔", text: "REAL CONVERSATION", kind: "out" },
                    ]}
                  />
                </ModuleCard>
                <p className="mt-3 text-center font-mono text-[10px] tracking-[0.16em] text-[#5F5C74]">
                  {"// no pitch → "}
                  <b className="text-[#FB7185]">just a conversation</b>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= S7 — GIG BAND ================= */}
        <section id="s7" className="relative overflow-hidden py-24">
          <div className="no-print overflow-hidden border-y border-white/10 py-6" aria-hidden="true">
            <div className="gig-marquee flex w-max items-center">
              {Array.from({ length: 4 }).map((_, i) => (
                <span
                  key={i}
                  className="text-outline whitespace-nowrap pr-10 font-sans text-6xl font-black tracking-tighter md:text-8xl"
                >
                  OPEN FOR WORK ✦ FIVERR ✦ AI WEB APPS ✦ AUTOMATION ✦&nbsp;
                </span>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-16 grid max-w-6xl items-center gap-14 px-6 md:px-[8vw] lg:grid-cols-2 lg:px-0">
            <div>
              <Eyebrow>FREELANCE WORK</Eyebrow>
              <h2 className="sr mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
                I will build custom AI-powered web apps and automation tools.
              </h2>
              <p className="sr mt-6 leading-relaxed text-[#A3A0B8]" data-delay="1">
                Need a web app, an AI pipeline, an automation tool, or a SaaS product
                built from scratch? I do it end to end — Python, LLMs, APIs, frontends,
                databases, deployment. The same instinct I use for my own tools, applied
                to yours.
              </p>
              <p className="sr mt-4 leading-relaxed text-[#A3A0B8]" data-delay="2">
                Available on Fiverr for fixed-scope projects. Fast turnaround, clean
                code, no templates.
              </p>
              <a
                href="https://www.fiverr.com/adityamadhokdev/build-custom-ai-powered-web-apps-and-automation-tools"
                target="_blank"
                rel="noopener"
                className="sr mt-8 inline-flex items-center justify-between gap-6 rounded-xl border border-[#B794FF]/40 bg-gradient-to-r from-[#B794FF]/15 to-transparent px-7 py-5 font-mono text-sm text-[#B794FF] transition-all duration-300 hover:-translate-y-1 hover:border-[#B794FF] hover:shadow-[0_0_50px_rgba(183,148,255,0.2)] md:text-base"
                data-delay="3"
              >
                <span>VIEW ON FIVERR</span>
                <span>→</span>
              </a>
            </div>
            <div className="sr" data-delay="1">
              <div className="rounded-2xl border border-white/10 bg-[#0D0D16]/80 p-8">
                <div className="mb-6 font-mono text-[10px] tracking-[0.2em] text-[#5F5C74]">
                  fiverr_gig.md — SIGNAL CHAIN
                </div>
                <PipeH
                  steps={[
                    { text: "YOUR IDEA / REQUIREMENT", kind: "in" },
                    { text: "AI_POWERED_BUILD()", kind: "fn" },
                    { text: "SHIPPED PRODUCT", kind: "out" },
                  ]}
                />
                <p className="mt-6 font-mono text-[10px] tracking-[0.16em] text-[#5F5C74]">
                  {"// gig: "}
                  <b className="text-[#B794FF]">custom AI web apps &amp; automation tools</b>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer className="relative border-t border-white/10 px-6 pb-10 pt-20 md:px-[8vw]">
          <div className="footer-name relative mx-auto max-w-6xl select-none text-center">
            <span
              aria-hidden="true"
              className="text-outline block whitespace-nowrap font-sans text-[10.5vw] font-black leading-none tracking-tighter"
            >
              ADITYA MADHOK
            </span>
            <span
              aria-hidden="true"
              className="footer-fill absolute inset-0 block whitespace-nowrap bg-gradient-to-r from-[#B794FF] via-[#FB7185] to-[#7DD3FC] bg-clip-text font-sans text-[10.5vw] font-black leading-none tracking-tighter text-transparent"
            >
              ADITYA MADHOK
            </span>
          </div>
          <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-3.5 border-t border-white/10 pt-8 font-mono text-[11px] tracking-[0.12em] text-[#5F5C74]">
            <span>
              © <span className="text-[#B794FF]">ADITYA MADHOK</span> — BUILT BY HAND,
              NO TEMPLATE
            </span>
            <span>SHIP EARLY · SHIP OFTEN · SHIP YOURSELF</span>
          </div>
        </footer>
      </div>
    </main>
  );
}





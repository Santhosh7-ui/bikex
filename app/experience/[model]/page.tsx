"use client";

import { useEffect, useMemo, useRef } from "react";

import Link from "next/link";
import { useParams } from "next/navigation";
import gsap from "gsap";

import { BikeStage2D } from "@/components/BikeStage2D";
import { IntroAnimation } from "@/components/IntroAnimation";
import { Phase, useExperience } from "@/lib/experience-context";
import { getBikeModel } from "@/lib/models";

export default function ExperiencePage() {
  const params = useParams<{ model: string | string[] }>();
  const routeModelId = Array.isArray(params.model) ? params.model[0] : params.model;

  const model = useMemo(() => getBikeModel(routeModelId ?? ""), [routeModelId]);

  const { phase, setPhase, setSelectedColor, setSelectedModel } = useExperience();

  const bikeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const introTimelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!model) {
      return;
    }

    setSelectedModel(model.id);
    setSelectedColor(model.defaultColor);
    setPhase(Phase.INTRO);

    if (bikeRef.current) {
      gsap.set(bikeRef.current, { x: -2000, scale: 1.03, opacity: 1 });
    }

    if (titleRef.current) {
      gsap.set(titleRef.current, { opacity: 0 });
    }
    if (subtitleRef.current) {
      gsap.set(subtitleRef.current, { opacity: 0, x: 140 });
    }

    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => setPhase(Phase.HERO)
    });

    if (bikeRef.current) {
      timeline.to(
        bikeRef.current,
        {
          x: 0,
          duration: 2.4,
          ease: "power4.out"
        },
        0
      );
      timeline.to(
        bikeRef.current,
        {
          scale: 1,
          duration: 2.2,
          ease: "power2.out"
        },
        0.2
      );
    }

    if (titleRef.current) {
      timeline.to(
        titleRef.current,
        {
          opacity: 0.08,
          duration: 1.45
        },
        0.45
      );
    }

    if (subtitleRef.current) {
      timeline.to(
        subtitleRef.current,
        {
          opacity: 1,
          x: 0,
          duration: 1.2
        },
        0.88
      );
    }

    introTimelineRef.current = timeline;

    return () => {
      timeline.kill();
    };
  }, [model, setPhase, setSelectedColor, setSelectedModel]);

  if (!model) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-center text-slate-100">
        <div className="glass-panel max-w-lg rounded-3xl p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/80">Model Not Found</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">This bike profile is unavailable.</h1>
          <p className="mt-4 text-sm text-slate-300/90">Return to the model selection page and choose one of the available builds.</p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-full border border-white/35 px-5 py-2 text-xs uppercase tracking-[0.2em] text-slate-100 transition hover:border-cyan-100/70"
          >
            Back To Selection
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05070b] text-slate-100">
      <BikeStage2D ref={bikeRef} imagePath={model.imagePath} modelName={model.name} />

      <IntroAnimation
        modelName={model.name}
        subtitle={model.subtitle}
        phase={phase}
        titleRef={titleRef}
        subtitleRef={subtitleRef}
      />

      <header className="glass-panel absolute left-4 top-4 z-30 flex items-center gap-3 rounded-full px-3 py-2 md:left-6 md:top-6 md:px-4">
        <Link
          href="/"
          className="rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-slate-100 transition hover:border-cyan-100/70"
        >
          Models
        </Link>
        <span className="text-[10px] uppercase tracking-[0.26em] text-slate-300/95">{phase}</span>
      </header>

      <section className="glass-panel absolute bottom-4 left-4 z-20 max-w-[calc(100%-8rem)] rounded-2xl p-4 md:bottom-6 md:left-6 md:max-w-sm md:p-5">
        <p className="text-[10px] uppercase tracking-[0.3em] text-cyan-100/90">{model.brand}</p>
        <p className="text-[10px] uppercase tracking-[0.32em] text-cyan-100/80">{model.subtitle}</p>
        <h2 className="mt-2 text-3xl font-semibold uppercase tracking-[0.08em] text-white">{model.name}</h2>
        <p className="mt-3 text-sm text-slate-300/90">{model.description}</p>

        <dl className="mt-4 grid grid-cols-3 gap-3 text-xs">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.24em] text-slate-400">Power</dt>
            <dd className="mt-1 text-sm text-slate-100">{model.specs.power}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.24em] text-slate-400">Top Speed</dt>
            <dd className="mt-1 text-sm text-slate-100">{model.specs.topSpeed}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.24em] text-slate-400">Weight</dt>
            <dd className="mt-1 text-sm text-slate-100">{model.specs.weight}</dd>
          </div>
        </dl>
      </section>

      <div className="absolute bottom-8 right-8 z-20 h-16 w-16 rounded-full border border-dashed border-white/20" />
    </main>
  );
}

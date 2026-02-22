import type { RefObject } from "react";

import { Phase } from "@/lib/experience-context";

type IntroAnimationProps = {
  modelName: string;
  subtitle: string;
  phase: Phase;
  titleRef: RefObject<HTMLHeadingElement>;
  subtitleRef: RefObject<HTMLParagraphElement>;
};

export function IntroAnimation({
  modelName,
  subtitle,
  phase,
  titleRef,
  subtitleRef
}: IntroAnimationProps) {
  const hideSubtitle = phase === Phase.VIEW_360;

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_68%_24%,rgba(83,129,175,0.28),transparent_48%)]" />
      <h1
        ref={titleRef}
        className="absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 px-6 text-center text-[20vw] font-black uppercase tracking-[0.18em] text-white/0 md:text-[15vw]"
      >
        {modelName}
      </h1>
      <p
        ref={subtitleRef}
        className={`absolute left-1/2 top-[19%] w-full -translate-x-1/2 px-6 text-center text-xs uppercase tracking-[0.55em] text-slate-100 transition-opacity duration-500 md:text-sm ${
          hideSubtitle ? "opacity-0" : "opacity-100"
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
}

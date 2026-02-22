"use client";

import Image from "next/image";
import { forwardRef } from "react";

type BikeStage2DProps = {
  imagePath: string;
  modelName: string;
};

export const BikeStage2D = forwardRef<HTMLDivElement, BikeStage2DProps>(function BikeStage2D(
  { imagePath, modelName },
  ref
) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(90,135,192,0.25),transparent_44%),radial-gradient(circle_at_78%_72%,rgba(62,94,146,0.22),transparent_48%)]" />

      <div
        ref={ref}
        className="absolute left-1/2 top-[56%] w-[90vw] max-w-[1500px] -translate-x-1/2 -translate-y-1/2 opacity-0"
      >
        <div className="relative mx-auto aspect-[16/9] w-full">
          <Image
            src={imagePath}
            alt={`${modelName} bike image`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 90vw"
            className="object-contain drop-shadow-[0_24px_75px_rgba(0,0,0,0.72)]"
          />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[28vh] bg-gradient-to-t from-[#05070b] via-[#05070b]/60 to-transparent" />
    </div>
  );
});

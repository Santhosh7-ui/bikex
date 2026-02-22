"use client";

import { useMemo, useState } from "react";

import { useRouter } from "next/navigation";

import { Phase, useExperience } from "@/lib/experience-context";
import { bikeModels } from "@/lib/models";

export default function ModelSelectionPage() {
  const router = useRouter();
  const { setPhase, setSelectedColor, setSelectedModel } = useExperience();

  const [selectedModelId, setSelectedModelId] = useState<string>(bikeModels[0]?.id ?? "");

  const selectedModel = useMemo(
    () => bikeModels.find((model) => model.id === selectedModelId) ?? bikeModels[0],
    [selectedModelId]
  );

  const handleOpenExperience = (modelId: string) => {
    const model = bikeModels.find((entry) => entry.id === modelId);
    if (!model) {
      return;
    }

    setSelectedModel(model.id);
    setSelectedColor(model.defaultColor);
    setPhase(Phase.SELECT);
    router.push(`/experience/${model.id}`);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 md:px-8 md:py-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(108,159,218,0.3),transparent_38%),radial-gradient(circle_at_78%_72%,rgba(88,117,175,0.24),transparent_42%)]" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="text-center md:text-left">
          <p className="mb-3 text-xs uppercase tracking-[0.46em] text-cyan-100/90">BikeX Collection</p>
          <h1 className="text-balance text-4xl font-bold leading-tight text-white md:text-6xl">
            Choose Your Machine.
            <span className="block text-slate-300/80">Select an Indian bike model and enter the cinematic studio.</span>
          </h1>
        </header>

        <section className="glass-panel grid gap-4 rounded-3xl border border-white/20 p-5 md:grid-cols-[1fr_auto] md:items-end md:p-6">
          <div>
            <label htmlFor="model-select" className="mb-2 block text-[10px] uppercase tracking-[0.32em] text-cyan-100/90">
              Select Bike Model
            </label>
            <select
              id="model-select"
              value={selectedModelId}
              onChange={(event) => setSelectedModelId(event.target.value)}
              className="w-full rounded-xl border border-white/25 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-200/70"
            >
              {bikeModels.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.brand} {model.name}
                </option>
              ))}
            </select>
            {selectedModel ? (
              <p className="mt-3 text-xs text-slate-300/90">
                {selectedModel.subtitle} • {selectedModel.specs.power} • {selectedModel.specs.topSpeed}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => selectedModel && handleOpenExperience(selectedModel.id)}
            className="rounded-full border border-cyan-100/70 bg-cyan-300/15 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-50 transition hover:scale-[1.02] hover:bg-cyan-300/25"
          >
            Start Experience
          </button>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {bikeModels.map((model) => (
            <button
              key={model.id}
              type="button"
              onClick={() => {
                setSelectedModelId(model.id);
                handleOpenExperience(model.id);
              }}
              className={`group glass-panel relative h-72 overflow-hidden rounded-3xl border p-6 text-left transition-all duration-500 hover:-translate-y-1 hover:border-cyan-100/50 ${
                selectedModelId === model.id ? "border-cyan-100/70" : "border-white/20"
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${model.posterGradient} opacity-75 transition-opacity duration-500 group-hover:opacity-95`} />
              <div className="absolute inset-x-6 bottom-9 h-20 rounded-full bg-black/45 blur-2xl" />

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-cyan-50/90">{model.brand}</p>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-slate-100/90">{model.subtitle}</p>
                  <h2 className="mt-3 text-2xl font-semibold uppercase tracking-[0.06em] text-white md:text-3xl">{model.name}</h2>
                </div>

                <div className="space-y-4">
                  <p className="text-sm text-slate-200/85">{model.description}</p>
                  <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-cyan-50/90 transition-transform duration-300 group-hover:translate-x-1">
                    Launch Experience
                    <span aria-hidden="true">→</span>
                  </p>
                </div>
              </div>
            </button>
          ))}
        </section>
      </div>
    </main>
  );
}

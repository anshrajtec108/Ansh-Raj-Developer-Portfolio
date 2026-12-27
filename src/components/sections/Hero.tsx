import { usePortfolio } from "../../contexts/PortfolioContext";
import { Button } from "../ui/button";
import { ArrowDownRight, ArrowRight, GitBranch, Link as LinkIcon, Mail, RotateCw } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export function Hero() {
  const { data } = usePortfolio();
  const [roadmapVisible, setRoadmapVisible] = useState(false);
  const firstName = data.profile.name.split(" ")[0];
  const roadmap = [
    ["Software Developer", "Full-Stack Foundations"],
    ["Backend Engineering", "Node.js, APIs, SQL"],
    ["System Design", "Caching, Queues, Concurrency"],
    ["Production-Grade Systems", "Fault Tolerance & Load Testing"],
    ["Applied AI & RAG Systems", "LLMs, Embeddings, Vector DBs"],
  ];

  return (
    <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden pt-24 pb-16">
      <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
      </div>

      <div className="container mx-auto grid items-center gap-14 px-6 md:px-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col items-start gap-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 font-mono text-xs tracking-wide text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            BACKEND · SYSTEMS · AI
          </div>

          <div className="space-y-5">
            <p className="font-mono text-sm text-primary">Hello, I’m {firstName}.</p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-foreground md:text-7xl">
              I build backend systems
              <span className="text-muted-foreground"> and explore what comes next.</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {data.profile.headline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-12 px-6">
              <a href="#projects">
                Explore my work <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-6">
              <a href="#engineering">
                Explore Engineering <ArrowDownRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <a href={data.profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-lg border border-border bg-card/70 p-2.5 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
              <GitBranch className="h-4 w-4" />
            </a>
            <a href={data.profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-lg border border-border bg-card/70 p-2.5 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
              <LinkIcon className="h-4 w-4" />
            </a>
            <a href={`mailto:${data.profile.email}`} aria-label="Email Ansh" className="rounded-lg border border-border bg-card/70 p-2.5 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="mx-auto w-full max-w-sm lg:ml-auto"
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/20">
            <button
              type="button"
              className={`profile-flip-scene ${roadmapVisible ? "is-flipped" : ""}`}
              onClick={() => setRoadmapVisible(visible => !visible)}
              aria-pressed={roadmapVisible}
              aria-label={roadmapVisible ? "Show profile photo" : "Show developer roadmap"}
            >
              <span className="profile-flip-inner">
                <span className="profile-flip-face profile-flip-front">
                  <img
                    src={data.profile.profilePhotoUrl}
                    alt={`${data.profile.name}, developer`}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                  <span className="profile-flip-hint">
                    <RotateCw className="h-3.5 w-3.5" />
                    Hover or click to view roadmap
                  </span>
                </span>
                <span className="profile-flip-face profile-flip-back">
                  <span className="mb-3 block text-left">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">
                      The Roadmap
                    </span>
                    <span className="mt-1 block text-lg font-semibold text-white">Building systems that scale</span>
                  </span>
                  <span className="profile-roadmap-list">
                    {roadmap.map(([title, detail], index) => (
                      <span
                        key={title}
                        className="profile-roadmap-step"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <span className="profile-roadmap-marker">{index + 1}</span>
                        <span className="min-w-0 text-left">
                          <span className="block text-xs font-semibold leading-tight text-slate-100">{title}</span>
                          <span className="mt-0.5 block text-[10px] leading-tight text-slate-400">{detail}</span>
                        </span>
                      </span>
                    ))}
                  </span>
                  <span className="mt-2 block text-center font-mono text-[9px] uppercase tracking-wider text-slate-500">
                    Click to return to profile
                  </span>
                </span>
              </span>
            </button>
            <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-foreground">{data.profile.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{data.profile.location}</p>
              </div>
              <span className="rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Building & learning
              </span>
            </div>
          </div>
          <p className="mt-4 text-center font-mono text-xs text-muted-foreground">
            Backend engineering <span className="text-primary">→</span> Distributed systems <span className="text-primary">→</span> AI engineering
          </p>
        </motion.div>
      </div>
    </section>
  );
}

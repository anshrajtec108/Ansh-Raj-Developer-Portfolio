import { useEffect, useState } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GitBranch,
  Maximize2,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const githubUrl = "https://github.com/anshrajtec108/distributed-delayed-execution-engine";

const slides = [
  {
    image: `${import.meta.env.BASE_URL}projects/01-architecture.png.jpg`,
    title: "01. System Architecture & Pipeline Overview",
    explanation:
      "Express API writes durably to PostgreSQL first and pushes near-term jobs (≤ 15 min) straight into a Redis ZSET hot window. Every second, an atomic Lua script pops due tasks—eliminating double-dispatch across multiple instances—and dispatches them to RabbitMQ and standalone workers.",
  },
  {
    image: `${import.meta.env.BASE_URL}projects/02-crud-vs-production.png.jpg`,
    title: "02. Basic CRUD Loop vs. Production Worker",
    explanation:
      "Side-by-side comparison showing why a 6-line setInterval loop fails in production versus a decoupled worker.js consuming from a persistent RabbitMQ queue with prefetch(1) fair dispatch.",
  },
  {
    image: `${import.meta.env.BASE_URL}projects/03-fast-path-flow.png.jpg`,
    title: "03. End-to-End Fast-Path Execution (2.47s Verified)",
    explanation:
      "Traces a single live task from POST /api/tasks (201 Created in 103ms) through Redis Lua claiming and RabbitMQ dispatch to COMPLETED status—cutting latency from ~35s down to 2.22s–2.47s.",
  },
  {
    image: `${import.meta.env.BASE_URL}projects/04-idempotency-protection.png.jpg`,
    title: "04. Idempotency & Duplicate-Execution Protection",
    explanation:
      "When a client retries with the same Idempotency-Key header, the API intercepts it before touching Redis or RabbitMQ and returns 200 OK (76ms) with idempotentReplay: true—preventing duplicate webhooks.",
  },
  {
    image: `${import.meta.env.BASE_URL}projects/05-load-and-resilience.png.jpg`,
    title: "05. Load Testing, Redis Outage & Backoff Retries",
    explanation:
      "Verified on an 8 GB RAM machine: ingested 1,000 concurrent requests in 1.28s (781 req/s, 0 failures), survived a live Redis outage (ECONNREFUSED) via PostgreSQL fallback with zero crashes, and executed 2s → 4s → 8s exponential backoff retries when downstream APIs returned HTTP 429.",
  },
];

const stack = [
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Redis",
  "Lua Scripts",
  "RabbitMQ",
  "Docker",
  "Zod",
  "Pino",
];

const metrics = [
  "781 req/s Ingestion (1,000 in 1.28s)",
  "2.47s Live End-to-End Latency",
  "0 Dropped Jobs / 0 Failed Ingestions",
  "60x/min → 1x/min DB Poll Reduction",
];

const testCases = [
  ["Bulk Ingestion Load Test", "1,000 requests in 1.28s (781 req/s)", "0 failures"],
  ["End-to-End Fast-Path", "POST → Redis ZSET → RabbitMQ → Worker", "2.47s live latency"],
  ["Idempotency Replay", "Duplicate Idempotency-Key", "200 OK, idempotentReplay: true"],
  ["Live Redis Outage", "docker stop redis (ECONNREFUSED)", "0 crashes, PostgreSQL fallback"],
  ["Exponential Backoff", "Downstream HTTP 429 rate limit", "2s → 4s → 8s retries up to max_retries: 3"],
];

const challenges = [
  {
    title: "Latency drop (~35s → 2.47s)",
    detail:
      "Added a Redis ZSET write-through fast path in the API controller when created && executeAt <= now + 15 min.",
    accent: "text-cyan-300",
  },
  {
    title: "Replay safety",
    detail:
      "Guarded Redis ZADD with created && so idempotent retries never re-queue completed tasks.",
    accent: "text-emerald-300",
  },
  {
    title: "RabbitMQ startup handshake",
    detail:
      "Fixed abrupt handshake drops on boot by switching localhost to 127.0.0.1 and checking server readiness.",
    accent: "text-amber-300",
  },
];

const learnings = [
  "Keep PostgreSQL as the single durable source of truth while treating Redis as a disposable hot window.",
  "Use atomic Lua scripts (ZRANGEBYSCORE + ZREM) to prevent race conditions across concurrent schedulers.",
  "Design circuit-breaker graceful degradation (FOR UPDATE SKIP LOCKED) so cache outages don't crash the app.",
  "Decouple scheduling from webhook delivery via RabbitMQ to protect API latency.",
];

export default function DelayedExecutionProject() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const slide = slides[activeSlide];

  useEffect(() => {
    document.title = "Distributed Delayed-Execution Engine | Case Study";
  }, []);

  const changeSlide = (direction: number) => {
    setActiveSlide(current => (current + direction + slides.length) % slides.length);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#020617] text-slate-100">
      <Navbar />
      <main className="flex-grow bg-[#020617] pb-24 pt-28">
        <article className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 md:px-10">
          <Link
            href="/#projects"
            className="inline-flex items-center font-medium text-slate-400 transition-colors hover:text-cyan-300"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to all projects
          </Link>

          <header className="rounded-3xl border border-[#334155] bg-[#0f172a] p-6 shadow-2xl shadow-black/20 sm:p-10">
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Distributed systems · Production case study
            </p>
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Distributed Delayed-Execution Engine
            </h1>
            <p className="mt-6 max-w-4xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              Fault-tolerant distributed job scheduler and webhook execution engine built with Node.js,
              PostgreSQL, Redis (ZSET + Lua), and RabbitMQ.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {stack.map(technology => (
                <Badge
                  key={technology}
                  variant="outline"
                  className="border-[#334155] bg-[#1e293b] text-slate-200"
                >
                  {technology}
                </Badge>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {metrics.map((metric, index) => (
                <div
                  key={metric}
                  className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                    index % 3 === 0
                      ? "border-cyan-400/20 bg-cyan-400/5 text-cyan-100"
                      : index % 3 === 1
                        ? "border-emerald-400/20 bg-emerald-400/5 text-emerald-100"
                        : "border-amber-400/20 bg-amber-400/5 text-amber-100"
                  }`}
                >
                  {metric}
                </div>
              ))}
            </div>

            <Button asChild size="lg" className="mt-8 rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300">
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                <GitBranch className="mr-2 h-5 w-5" /> View project on GitHub
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </header>

          <section aria-labelledby="comparison-heading">
            <SectionHeading
              eyebrow="Architecture"
              title="Problem vs. Solution"
              id="comparison-heading"
            />
            <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div className="min-w-0 rounded-2xl border border-[#334155] bg-[#1e293b] p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-amber-200">Basic CRUD Approach</h3>
                <pre className="mt-5 max-w-full overflow-x-auto rounded-xl border border-[#334155] bg-[#020617] p-4 text-sm leading-relaxed text-slate-300">
                  <code>{`setInterval(async () => {
  const jobs = await db.query("SELECT * FROM jobs WHERE run_at <= NOW()");
  for (const job of jobs.rows) {
    await executeWebhook(job);
  }
}, 60_000);`}</code>
                </pre>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300">
                  {[
                    "Jobs can be lost on server crash or restart.",
                    "Polling PostgreSQL creates 60x/min database load.",
                    "Multiple instances can select and execute the same job.",
                    "Slow webhooks block the loop from processing other work.",
                  ].map(problem => (
                    <li key={problem} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      {problem}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0 rounded-2xl border border-emerald-400/25 bg-[#0f172a] p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-emerald-200">Production-Grade Engine</h3>
                <ul className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300">
                  {[
                    ["PostgreSQL", "Durable source of truth for every task."],
                    ["Redis ZSET", "15-minute hot window for near-term tasks."],
                    ["Atomic Lua claiming", "Claims due jobs without cross-instance double-dispatch."],
                    ["RabbitMQ", "Durable queue isolates scheduling from delivery."],
                    ["Standalone worker.js", "Consumes with prefetch(1) for fair dispatch."],
                  ].map(([label, description]) => (
                    <li key={label} className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <span>
                        <strong className="text-slate-100">{label}:</strong> {description}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section aria-labelledby="architecture-heading">
            <SectionHeading
              eyebrow="Interactive architecture & proof"
              title="See the system in action"
              id="architecture-heading"
            />
            <div
              className="overflow-hidden rounded-2xl border border-[#334155] bg-[#0f172a]"
              aria-roledescription="carousel"
              aria-label="Architecture and proof slides"
            >
              <div className="border-b border-[#334155] px-5 py-4 sm:px-7">
                <p className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  Slide {activeSlide + 1} of {slides.length}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">{slide.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Zoom slide: ${slide.title}`}
                className="group relative block aspect-video w-full overflow-hidden bg-[#020617] p-2 sm:p-4"
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  loading={activeSlide === 0 ? "eager" : "lazy"}
                  className="h-full w-full rounded-lg border border-[#1e293b] object-contain"
                />
                <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#020617]/90 px-3 py-2 text-xs text-slate-200 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" /> Click to zoom
                </span>
              </button>
              <div className="flex items-center justify-between gap-3 border-t border-[#334155] px-4 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={() => changeSlide(-1)}
                  aria-label="Previous slide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#334155] text-slate-200 transition-colors hover:bg-[#1e293b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-2" aria-label="Choose slide">
                  {slides.map((item, index) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Show slide ${index + 1}: ${item.title}`}
                      aria-current={index === activeSlide ? "true" : undefined}
                      className={`h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        index === activeSlide ? "w-7 bg-cyan-300" : "w-2.5 bg-slate-600 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => changeSlide(1)}
                  aria-label="Next slide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#334155] text-slate-200 transition-colors hover:bg-[#1e293b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <p className="px-5 pb-6 text-sm leading-relaxed text-slate-300 sm:px-7">
                {slide.explanation}
              </p>
            </div>

            <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
              <DialogContent className="w-[96vw] max-w-6xl border-[#334155] bg-[#020617] p-3 text-slate-100 sm:p-5">
                <DialogTitle className="sr-only">{slide.title}</DialogTitle>
                <DialogDescription className="sr-only">
                  Enlarged architecture slide. Close the dialog to return to the carousel.
                </DialogDescription>
                <div className="flex max-h-[88vh] flex-col gap-3">
                  <p className="pr-10 text-sm font-medium text-slate-200">{slide.title}</p>
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="min-h-0 w-full flex-1 rounded-lg border border-[#1e293b] object-contain"
                  />
                </div>
              </DialogContent>
            </Dialog>
          </section>

          <section aria-labelledby="tests-heading">
            <SectionHeading eyebrow="Verified results" title="Production Test Cases" id="tests-heading" />
            <div className="overflow-x-auto rounded-2xl border border-[#334155] bg-[#0f172a]">
              <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                <thead className="bg-[#1e293b] text-xs uppercase tracking-wider text-slate-300">
                  <tr>
                    <th scope="col" className="px-5 py-4">Test case</th>
                    <th scope="col" className="px-5 py-4">Scenario</th>
                    <th scope="col" className="px-5 py-4">Verified result</th>
                    <th scope="col" className="px-5 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#334155] text-slate-300">
                  {testCases.map(([name, scenario, result]) => (
                    <tr key={name} className="align-top">
                      <th scope="row" className="px-5 py-4 font-semibold text-slate-100">{name}</th>
                      <td className="px-5 py-4">{scenario}</td>
                      <td className="px-5 py-4">{result}</td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Passed
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="challenges-heading">
            <SectionHeading eyebrow="Implementation" title="Engineering Challenges & Solutions" id="challenges-heading" />
            <div className="grid gap-4 md:grid-cols-3">
              {challenges.map(challenge => (
                <article key={challenge.title} className="rounded-2xl border border-[#334155] bg-[#1e293b] p-6">
                  <h3 className={`text-lg font-semibold ${challenge.accent}`}>{challenge.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{challenge.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="learnings-heading">
            <SectionHeading eyebrow="Reflection" title="What I Learned" id="learnings-heading" />
            <div className="rounded-2xl border border-[#334155] bg-[#0f172a] p-6 sm:p-8">
              <ul className="grid gap-5 sm:grid-cols-2">
                {learnings.map((learning, index) => (
                  <li key={learning} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 font-mono text-xs text-cyan-200">
                      {index + 1}
                    </span>
                    {learning}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="quick-start-heading">
            <SectionHeading eyebrow="Try it locally" title="Quick Start" id="quick-start-heading" />
            <div className="overflow-hidden rounded-2xl border border-[#334155] bg-[#0f172a]">
              <div className="flex items-center gap-2 border-b border-[#334155] px-5 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-xs text-slate-400">terminal</span>
              </div>
              <pre className="overflow-x-auto p-5 text-sm leading-7 text-emerald-200 sm:p-7">
                <code>{`docker compose up -d
node src/server.js
node src/worker.js`}</code>
              </pre>
            </div>
            <Button asChild variant="outline" className="mt-6 rounded-full border-[#334155] bg-[#0f172a] text-slate-100 hover:bg-[#1e293b]">
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                Explore the source repository <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}

function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <div className="mb-6">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

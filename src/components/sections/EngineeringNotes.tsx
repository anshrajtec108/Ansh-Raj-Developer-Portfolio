import { usePortfolio } from "../../contexts/PortfolioContext";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  ArrowRight,
  ArrowUpRight,
  Lightbulb,
  LockKeyhole,
  Wrench,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

const upcomingProblemStatements = [
  {
    id: "smart-inventory-planning",
    categories: ["Full-Stack", "Applied AI / LLM", "Manufacturing SaaS"],
    title: "Smart Inventory & Planning Layer (Built on Top of SAP)",
    status:
      "Stage: Requirements discovery, data modeling & workflow mapping (Active build starts after Jan 15, 2027)",
    problemStatement:
      "Not a replacement for SAP—an intelligent operational layer sitting on top of existing ERP records. Designed to track exact, point-accurate inventory, job-work outsourcing, and scrap accounting (zero averaging/approximations) with an LLM-powered assistant that lets plant teams query live stock, bottlenecks, and planning data in plain language.",
    engineeringFocus: [
      "Exact batch/item-level reconciliation instead of averaged estimates",
      "Structured data ingestion on top of SAP exports & third-party job-work logs",
      "RAG/LLM assistant grounded strictly in verified operational data",
    ],
  },
  {
    id: "opening-bell-execution",
    categories: ["Low-Latency Systems", "Risk Engine", "Algorithmic Execution"],
    title: "Deterministic Opening-Bell Execution Engine (09:15–09:30)",
    status:
      "Stage: Strategy backtesting, data collection & upskilling (Active build starts after Jan 15, 2027)",
    problemStatement:
      "Built as an engineering study—not a get-rich-quick bot—to understand how fast, rule-based systems behave when real money is at risk. After experiencing firsthand how emotional decision-making can undo months of disciplined trading in a single session, I am designing a purely mathematical, quick-execution scalping system operating strictly within the 09:15:30–09:30:00 IST window (1–2 minute average holding time) to remove human emotion and psychology from execution.",
    engineeringFocus: [
      "Deterministic rule evaluation and hard time-based auto-exit guards",
      "Strict pre-trade risk limits and automated kill-switches",
      "Sub-second order state tracking, slippage logging, and failure handling",
    ],
  },
];

export function EngineeringNotes() {
  const { data } = usePortfolio();
  const visibleNotes =
    data.engineeringNotes?.filter(note => note.visible).sort((a, b) => a.order - b.order) || [];

  return (
    <section id="engineering" className="section-surface bg-[#020617] py-24 text-slate-100">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-6xl"
        >
          <div className="mb-12 flex flex-col gap-4 text-center">
            <h2 className="flex items-center justify-center gap-2 text-xl font-semibold tracking-tight text-cyan-300">
              <Lightbulb className="h-4 w-4" /> Engineering
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
              Upcoming problem statements, system explorations, and real-world architectures I am actively scoping and building.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {upcomingProblemStatements.map((statement, index) => (
              <Dialog key={statement.id}>
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#334155] bg-[#0f172a] p-6 shadow-lg shadow-black/10 transition-colors hover:border-cyan-400/40 sm:p-7"
                >
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      aria-label={`Read problem statement: ${statement.title}`}
                      className="absolute inset-0 z-0 w-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-inset"
                    >
                      <span className="sr-only">Read full problem statement</span>
                    </button>
                  </DialogTrigger>

                  <div className="pointer-events-none relative z-10 flex h-full flex-col">
                    <div className="mb-5 flex flex-wrap gap-2">
                      {statement.categories.map(category => (
                        <Badge
                          key={category}
                          variant="outline"
                          className="border-[#334155] bg-[#1e293b] text-xs text-cyan-100"
                        >
                          {category}
                        </Badge>
                      ))}
                    </div>

                    <div className="mb-5 flex flex-wrap gap-2">
                      <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 font-mono text-[10px] font-semibold leading-snug text-amber-200 sm:text-xs">
                        In Discovery • Build Starts After Jan 15, 2027
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-600 bg-[#1e293b] px-3 py-1.5 font-mono text-[10px] font-semibold text-slate-300 sm:text-xs">
                        <LockKeyhole className="h-3 w-3" />
                        Private Repository
                      </span>
                    </div>

                    <h3 className="mb-4 text-xl font-bold leading-snug text-white sm:text-2xl">
                      {statement.title}
                    </h3>

                    <div className="mb-5 rounded-xl border border-[#334155] bg-[#1e293b] p-4">
                      <p className="font-mono text-xs leading-relaxed text-slate-300">
                        {statement.status}
                      </p>
                    </div>

                    <p className="mb-6 line-clamp-4 text-sm leading-relaxed text-slate-300">
                      {statement.problemStatement}
                    </p>

                    <div className="pointer-events-auto mt-auto flex flex-col gap-3 border-t border-[#334155] pt-5 sm:flex-row sm:flex-wrap sm:items-center">
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          className="border-[#334155] bg-[#1e293b] text-slate-100 hover:bg-[#334155] hover:text-white"
                        >
                          Read Problem Statement
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <a
                        href={data.profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-3 text-center text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-400/20"
                      >
                        Follow Updates on LinkedIn
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.article>

                <DialogContent className="max-h-[85vh] w-[calc(100vw-2rem)] max-w-2xl overflow-y-auto border-[#334155] bg-[#020617] p-6 text-slate-100 sm:p-8 [&>button]:text-slate-300 [&>button:hover]:text-white">
                  <DialogHeader className="pr-8">
                    <div className="mb-2 flex flex-wrap gap-2">
                      {statement.categories.map(category => (
                        <Badge
                          key={category}
                          variant="outline"
                          className="border-[#334155] bg-[#1e293b] text-cyan-100"
                        >
                          {category}
                        </Badge>
                      ))}
                    </div>
                    <DialogTitle className="text-left text-xl leading-snug text-white sm:text-2xl">
                      {statement.title}
                    </DialogTitle>
                    <DialogDescription className="sr-only">
                      Full project problem statement, current stage, and engineering focus.
                    </DialogDescription>
                  </DialogHeader>

                  <section className="mt-3">
                    <h4 className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                      Problem Statement
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {statement.problemStatement}
                    </p>
                  </section>

                  <section className="rounded-xl border border-[#334155] bg-[#1e293b] p-4">
                    <h4 className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-amber-200">
                      Current Stage
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-200">
                      {statement.status}
                    </p>
                  </section>

                  <section>
                    <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-emerald-300">
                      <Wrench className="h-4 w-4" />
                      Key Engineering Focus
                    </h4>
                    <ul className="space-y-3">
                      {statement.engineeringFocus.map(focus => (
                        <li key={focus} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                          {focus}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="rounded-xl border border-[#334155] bg-[#0f172a] p-4">
                    <p className="font-mono text-xs font-bold uppercase tracking-widest text-slate-400">
                      Visibility Note
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      Private Repository — Follow regular build updates on LinkedIn.
                    </p>
                  </section>

                  <a
                    href={data.profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-4 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-400/20"
                  >
                    Follow Updates on LinkedIn
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </DialogContent>
              </Dialog>
            ))}
          </div>

          {visibleNotes.map(note => (
            <div
              key={note.id}
              className="mt-8 flex flex-col gap-3 rounded-xl border border-[#334155] bg-[#0f172a] p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    Existing Engineering Note
                  </p>
                  <p className="mt-1 font-semibold text-slate-100">{note.title}</p>
                  <p className="mt-1 text-sm text-slate-400">{note.summary}</p>
                </div>
              </div>
              <Link
                href={`/notes/${note.slug}`}
                className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-md border border-[#334155] bg-[#1e293b] px-3 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
              >
                Open Entry <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

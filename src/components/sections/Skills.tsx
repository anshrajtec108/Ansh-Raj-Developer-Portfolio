import { usePortfolio } from "../../contexts/PortfolioContext";
import { earlierProjects } from "../../data/earlierProjects";
import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { Badge } from "../ui/badge";
import { Link } from "wouter";
import { SkillCategory, type Project, type ProofType } from "../../types";
import {
  FileText,
  Award,
  Code,
  Image as ImageIcon,
  Link as LinkIcon,
  Video,
  Newspaper,
  FolderOpen,
  ChevronDown,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

interface SkillProjectTarget {
  id: string;
  title: string;
  href: string;
  external: boolean;
}

const getProofIcon = (type: ProofType) => {
  switch (type) {
    case "document": return <FileText className="h-4 w-4" />;
    case "certificate": return <Award className="h-4 w-4" />;
    case "code": return <Code className="h-4 w-4" />;
    case "screenshot": return <ImageIcon className="h-4 w-4" />;
    case "link": return <LinkIcon className="h-4 w-4" />;
    case "video": return <Video className="h-4 w-4" />;
    case "article": return <Newspaper className="h-4 w-4" />;
    default: return <FileText className="h-4 w-4" />;
  }
};

const skillOrder: Record<SkillCategory, string[]> = {
  "Backend & Data": [
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "Redis",
    "RabbitMQ",
    "Lua",
    "REST APIs",
    "Zod",
    "Pino",
    "Socket.io",
    "JWT",
  ],
  "Frontend (Foundational)": ["React.js", "Tailwind CSS", "Redux Toolkit"],
  "Tools & DevOps": ["Docker", "Git & GitHub"],
  "Currently Learning": ["System Design", "Python", "FastAPI", "AI Engineering (LLMs, RAG)"],
};

const resolveSkillProjects = (ids: string[], projects: Project[]): SkillProjectTarget[] =>
  ids.flatMap<SkillProjectTarget>(id => {
    const project = projects.find(item => item.id === id);
    if (project) {
      return [{ id: project.id, title: project.title, href: `/projects/${project.slug}`, external: false }];
    }

    const earlierProject = earlierProjects.find(item => item.id === id);
    return earlierProject
      ? [{ id: earlierProject.id, title: earlierProject.title, href: earlierProject.githubUrl, external: true }]
      : [];
  });

export function Skills() {
  const { data } = usePortfolio();
  const categories: SkillCategory[] = [
    "Backend & Data",
    "Frontend (Foundational)",
    "Tools & DevOps",
    "Currently Learning",
  ];

  return (
    <section id="skills" className="section-surface py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px bg-border flex-1" />
            <h2 className="text-sm font-mono font-bold tracking-widest uppercase text-primary">Technical Arsenal</h2>
            <div className="h-px bg-border flex-1" />
          </div>

          <div className="grid gap-12 md:grid-cols-2">
            {categories.map(category => {
              const categorySkills = data.skills
                .filter(skill => skill.category === category)
                .sort((a, b) => skillOrder[category].indexOf(a.name) - skillOrder[category].indexOf(b.name));
              if (categorySkills.length === 0) return null;

              return (
                <div key={category} className="space-y-6">
                  <h3 className="border-b border-border pb-2 text-xl font-bold text-foreground">{category}</h3>
                  <Accordion type="single" collapsible className="w-full">
                    {categorySkills.map(skill => {
                      const linkedProjects = resolveSkillProjects(skill.linkedProjectIds, data.projects);
                      return (
                        <AccordionItem key={skill.id} value={skill.id} className="border-border">
                          <div className="flex min-w-0 items-center gap-3">
                            <SkillProjectLink skillName={skill.name} linkedProjects={linkedProjects} />
                            <AccordionTrigger
                              aria-label={`Show details for ${skill.name}`}
                              className="ml-auto w-auto flex-none py-2 pl-1 pr-0 hover:no-underline"
                            >
                              <span className="sr-only">Show skill details</span>
                            </AccordionTrigger>
                          </div>
                          <AccordionContent className="pb-4 pt-2 text-muted-foreground">
                            <p className="mb-6 text-sm leading-relaxed">{skill.notes}</p>

                            <div className="space-y-6">
                              {skill.linkedProofIds.length > 0 && (
                                <div className="space-y-3">
                                  <p className="text-xs font-mono uppercase tracking-wider text-foreground">Evidence & Proofs:</p>
                                  <div className="grid gap-2">
                                    {skill.linkedProofIds.map(proofId => {
                                      const proof = data.proofs.find(item => item.id === proofId);
                                      if (!proof) return null;
                                      return (
                                        <Link key={proof.id} href={`/proofs/${proof.slug}`}>
                                          <div className="group flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:border-primary/50 hover:bg-accent/50">
                                            <div className="shrink-0 rounded-md bg-primary/10 p-2 text-primary transition-transform group-hover:scale-110">
                                              {getProofIcon(proof.type)}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                              <p className="truncate text-sm font-semibold text-foreground">{proof.title}</p>
                                              <p className="truncate text-xs text-muted-foreground">{proof.shortDescription}</p>
                                            </div>
                                          </div>
                                        </Link>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}

                              {linkedProjects.length > 0 && (
                                <div className="space-y-3">
                                  <p className="text-xs font-mono uppercase tracking-wider text-foreground">Applied In Projects:</p>
                                  <div className="flex flex-wrap gap-2">
                                    {linkedProjects.map(project => (
                                      project.external ? (
                                        <a
                                          key={project.id}
                                          href={project.href}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Badge variant="secondary" className="cursor-pointer transition-colors hover:bg-primary hover:text-primary-foreground">
                                            {project.title}
                                          </Badge>
                                        </a>
                                      ) : (
                                        <Link key={project.id} href={project.href}>
                                          <Badge variant="secondary" className="cursor-pointer transition-colors hover:bg-primary hover:text-primary-foreground">
                                            {project.title}
                                          </Badge>
                                        </Link>
                                      )
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SkillProjectLink({
  skillName,
  linkedProjects,
}: {
  skillName: string;
  linkedProjects: SkillProjectTarget[];
}) {
  if (linkedProjects.length === 0) {
    return <span className="font-semibold">{skillName}</span>;
  }

  const projectNameList = linkedProjects.map(project => project.title).join(", ");
  const label = (
    <>
      <span className="truncate">{skillName}</span>
      <FolderOpen className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
    </>
  );

  if (linkedProjects.length === 1) {
    const project = linkedProjects[0];
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          {project.external ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-0 items-center gap-2 rounded-sm font-semibold hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {label}
            </a>
          ) : (
            <Link
              href={project.href}
              className="inline-flex min-w-0 items-center gap-2 rounded-sm font-semibold hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {label}
            </Link>
          )}
        </TooltipTrigger>
        <TooltipContent>Open project: {projectNameList}</TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Tooltip>
      <DropdownMenu>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="inline-flex min-w-0 items-center gap-2 rounded-sm text-left font-semibold hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {label}
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
            </button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <DropdownMenuContent align="start">
          {linkedProjects.map(project => (
            <DropdownMenuItem key={project.id} asChild>
              {project.external ? (
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  {project.title}
                </a>
              ) : (
                <Link href={project.href}>{project.title}</Link>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <TooltipContent>Projects using this skill: {projectNameList}</TooltipContent>
    </Tooltip>
  );
}

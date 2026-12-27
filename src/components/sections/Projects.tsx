import { usePortfolio } from "../../contexts/PortfolioContext";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Badge } from "../ui/badge";
import { ArrowRight, GitBranch } from "lucide-react";
import { earlierProjects } from "../../data/earlierProjects";

export function Projects() {
  const { data } = usePortfolio();
  const featuredProjects = data.projects.filter(p => p.featured);

  if (featuredProjects.length === 0) return null;

  return (
    <section id="projects" className="section-surface py-24 bg-card border-y border-border">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-sm font-mono font-bold tracking-widest uppercase text-primary">Selected Engineering Work</h2>
            <div className="h-px bg-border flex-1" />
          </div>

          <div className="flex flex-col gap-16">
            {featuredProjects.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col md:flex-row gap-8 items-center"
              >
                <div className={`w-full md:w-1/2 aspect-[16/9] overflow-hidden rounded-2xl border border-border shadow-sm ${index % 2 !== 0 ? 'md:order-last' : ''}`}>
                  <Link href={`/projects/${project.slug}`}>
                    <div className="w-full h-full relative cursor-pointer">
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300 z-10" />
                      <img 
                        src={project.thumbnailUrl} 
                        alt={project.title} 
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>
                  </Link>
                </div>
                
                <div className="w-full md:w-1/2 flex flex-col gap-4">
                  <h3 className="text-3xl font-bold text-foreground">
                    <Link href={`/projects/${project.slug}`} className="hover:text-primary transition-colors">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-muted-foreground text-lg">
                    {project.shortDescription}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.techStack.slice(0, 4).map(tech => (
                      <Badge key={tech} variant="outline" className="bg-background">
                        {tech}
                      </Badge>
                    ))}
                    {project.techStack.length > 4 && (
                      <Badge variant="outline" className="bg-background text-muted-foreground">
                        +{project.techStack.length - 4}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="mt-4 flex flex-wrap items-center gap-5">
                    <Link href={`/projects/${project.slug}`} className="inline-flex items-center text-primary font-medium hover:underline underline-offset-4">
                      Read Case Study <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                        Project source
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <section id="earlier-foundations" className="mt-24">
            <div className="mb-8 max-w-3xl">
              <h3 className="font-mono text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">
                Earlier Full-Stack Foundations
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                Pure-code MERN & security applications built during my learning phase before transitioning to distributed backend systems. Shown without cover images using a clean text-first card layout.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {earlierProjects.map(project => (
                <article
                  id={project.id}
                  key={project.id}
                  className="flex min-w-0 flex-col rounded-2xl border border-[#334155] bg-[#0f172a] p-5 sm:p-6"
                >
                  <span className="mb-4 w-fit rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
                    {project.badge}
                  </span>
                  <h3 className="text-lg font-semibold leading-snug text-white sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map(technology => (
                      <Badge
                        key={technology}
                        variant="outline"
                        className="border-[#334155] bg-[#1e293b] px-2 py-0.5 text-[10px] text-slate-300"
                      >
                        {technology}
                      </Badge>
                    ))}
                  </div>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg border border-[#334155] bg-[#1e293b] px-3 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <GitBranch className="h-4 w-4" />
                    GitHub
                  </a>
                </article>
              ))}
            </div>
          </section>
        </motion.div>
      </div>
    </section>
  );
}

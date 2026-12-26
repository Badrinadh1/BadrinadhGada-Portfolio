import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { ArrowUpRight, Dna, HeartPulse, Users } from 'lucide-react';
import { featuredProjects, moreProjects, type FeaturedProject } from '../data/site';

const icons = { dna: Dna, health: HeartPulse, team: Users };
const panelRadius = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';

interface ProjectCardProps {
  project: FeaturedProject;
  index: number;
  progress: MotionValue<number>;
}

function ProjectCard({ project, index, progress }: ProjectCardProps) {
  const targetScale = 1 - (featuredProjects.length - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / featuredProjects.length, 1], [1, targetScale]);
  const isLast = index === featuredProjects.length - 1;
  // How far through the stack the next card finishes covering this one.
  const covered = ((index + 1) * 0.85 - 0.13) / (featuredProjects.length * 0.85 - 1);
  // Spans 0 to 1 so the contents stay hidden after fading, all the way to the end of the stack.
  const fadeRange = isLast ? [0, 0.3, 0.6, 1] : [0, covered - 0.27, covered - 0.09, 1];
  const fade = useTransform(progress, fadeRange, [1, 1, 0, 0]);
  const Icon = icons[project.icon];

  return (
    // The sticky wrappers are siblings, so each stays pinned while the next slides over it.
    <div className="sticky top-24 h-[85vh] md:top-32">
      <motion.article
        className="relative mx-auto w-full max-w-7xl rounded-[40px] border-2 border-ink bg-card p-4 text-ink sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
        style={{ scale, top: `${index * 28}px`, transformOrigin: 'top center' }}
      >
        {/* The card stays solid. Only its contents fade, so its words never show beside the next card's. */}
        <motion.div className="flex flex-col gap-4 sm:gap-5 md:gap-6" style={{ opacity: isLast ? 1 : fade }}>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-2 sm:px-4">
            <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
              <span className="font-black leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-1">
                <span
                  className="font-light uppercase tracking-wide opacity-[var(--soft-text)]"
                  style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.25rem)' }}
                >
                  {project.category}
                </span>
                <h3 className="font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                  {project.name}
                </h3>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {project.links.map(({ label, url }) => (
                <LiveProjectButton key={url} label={label} url={url} description={project.name} />
              ))}
              {project.status && (
                <span className="py-3 text-sm font-medium uppercase tracking-widest sm:py-3.5 sm:text-base">
                  {project.status}
                </span>
              )}
            </div>
          </div>

          <div className="flex gap-3 sm:gap-4">
            <div className="flex w-[40%] flex-col gap-3 sm:gap-4">
              <div
                className={`project-panel-top flex items-center justify-center overflow-hidden ${panelRadius}`}
                style={{ background: project.gradient }}
              >
                {project.screenshot ? (
                  <img
                    src={project.screenshot}
                    alt={`${project.name} screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Icon className="h-1/2 w-1/2 text-white" strokeWidth={1.25} aria-hidden="true" />
                )}
              </div>
              <ul
                className={`project-panel-bottom flex list-none flex-col justify-center gap-1 border-2 border-ink/30 px-5 font-medium uppercase leading-tight sm:px-8 md:px-10 ${panelRadius}`}
                style={{ fontSize: 'clamp(0.7rem, 1.7vw, 1.6rem)' }}
              >
                {project.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
            <div className={`flex flex-1 items-center bg-feature p-5 text-feature-ink sm:p-8 md:p-12 ${panelRadius}`}>
              <p className="leading-snug" style={{ fontSize: 'clamp(0.85rem, 2.1vw, 1.9rem)' }}>
                {project.description}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-page px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div ref={stackRef} className="relative">
        {featuredProjects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} progress={scrollYProgress} />
        ))}
      </div>

      <div className="mx-auto mt-20 max-w-7xl text-ink md:mt-28">
        <FadeIn>
          <h3
            className="mb-6 font-black uppercase leading-none tracking-tight md:mb-10"
            style={{ fontSize: 'clamp(1.75rem, 5vw, 4rem)' }}
          >
            More builds
          </h3>
        </FadeIn>
        <ul className="list-none">
          {moreProjects.map(({ name, description, url }) => (
            <FadeIn
              as="li"
              key={name}
              y={20}
              className="grid gap-x-8 gap-y-2 border-t border-ink/20 py-6 md:grid-cols-[1fr_1.6fr_7rem] md:items-center"
            >
              <h4 className="text-lg font-medium uppercase leading-tight md:text-2xl">{name}</h4>
              <p className="font-light leading-relaxed opacity-70 md:text-lg">{description}</p>
              {url && (
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Code: ${name}`}
                  className="inline-flex items-center gap-1 py-1 font-medium uppercase tracking-widest transition-opacity duration-200 hover:opacity-70 md:justify-self-end"
                >
                  Code <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              )}
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}

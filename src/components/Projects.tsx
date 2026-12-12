import { PROJECTS } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
          Selected Work
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Featured Engineering &amp; AI Project
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Building practical AI-powered software for coding interview preparation and online assessment practice.
        </p>

        <div
          className={
            PROJECTS.length === 1
              ? 'mx-auto mt-10 max-w-3xl'
              : 'mt-10 grid gap-6 lg:grid-cols-3'
          }
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Code2 } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onViewProject: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  index,
  onViewProject,
}: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.38,
        delay: prefersReducedMotion ? 0 : index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB] hover:shadow-lg dark:border-[#27272A] dark:bg-[#111111] dark:shadow-none dark:hover:border-[#3B82F6]"
    >
      {project.image && !imageError ? (
        <img
          src={project.image}
          alt={`${project.name} preview`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#2563EB]/10 via-transparent to-[#2563EB]/5 p-6 text-center dark:from-[#3B82F6]/15 dark:to-[#3B82F6]/5">
          <Code2
            className="h-8 w-8 text-[#2563EB] dark:text-[#3B82F6]"
            aria-hidden="true"
          />
          <span className="font-display text-sm font-semibold text-[#111827] dark:text-white">
            {project.name}
          </span>
        </div>
      )}

      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/65 to-black/25 p-4 text-left opacity-100 transition-opacity duration-300 sm:p-6 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
        <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-white/80 sm:text-[11px]">
          {project.category}
        </p>

        <h3 className="font-display mt-1 text-base font-bold tracking-tight text-white sm:mt-1.5 sm:text-xl">
          {project.name}
        </h3>

        <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-white/85 sm:mt-1 sm:text-sm">
          {project.tagline}
        </p>

        <div className="mt-2.5 sm:mt-4">
          <button
            type="button"
            onClick={() => onViewProject(project)}
            className="inline-flex min-h-[34px] items-center justify-center rounded-xl bg-[#2563EB] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[40px] sm:px-5 sm:py-2 sm:text-sm dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
          >
            View Project
          </button>
        </div>
      </div>
    </motion.article>
  );
}

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  Github,
  X,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  projects,
  type ProjectItem,
} from '../data/projects';
import {
  filterProjects,
  getVisibleProjects,
  type ProjectFilterCategory,
} from '../utils/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectsProps {
  onNavigate: (sectionId: string) => void;
}

const INITIAL_VISIBLE_COUNT = 3;

export function Projects({ onNavigate }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectFilterCategory>('All');
  const [showAll, setShowAll] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(
    () => filterProjects(projects, selectedCategory),
    [selectedCategory]
  );

  const visibleProjects = useMemo(
    () => getVisibleProjects(filteredProjects, showAll, INITIAL_VISIBLE_COUNT),
    [filteredProjects, showAll]
  );

  const hasMoreProjects = filteredProjects.length > INITIAL_VISIBLE_COUNT;

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const handleCategoryChange = (category: ProjectFilterCategory) => {
    setSelectedCategory(category);
    setShowAll(false);
  };

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="scroll-mt-14 border-t border-[#E5E7EB] bg-white py-14 sm:scroll-mt-16 sm:py-28 dark:border-[#27272A] dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#64748B] sm:px-3.5 sm:py-1 sm:text-[11px] dark:border-[#27272A] dark:bg-[#111111] dark:text-[#A1A1AA]">
            FEATURED PROJECTS
          </span>
          <h2
            id="portfolio-heading"
            className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#111827] [text-wrap:balance] sm:mt-4 sm:text-5xl dark:text-white"
          >
            Selected{' '}
            <span className="text-[#2563EB] dark:text-[#3B82F6]">Work</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:mt-4 sm:text-base dark:text-[#A1A1AA]">
            A curated collection of web development and automation projects
            showcasing modern architecture and technical craft.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-8 sm:gap-2.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={isActive}
                className={`min-h-[34px] rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:min-h-[40px] sm:px-5 sm:py-2 sm:text-sm ${
                  isActive
                    ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-sm dark:border-[#3B82F6] dark:bg-[#3B82F6]'
                    : 'border-[#E5E7EB] bg-white text-[#64748B] hover:border-[#2563EB]/60 hover:text-[#111827] dark:border-[#27272A] dark:bg-[#111111] dark:text-[#A1A1AA] dark:hover:border-[#3B82F6]/60 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {visibleProjects.length > 0 ? (
          <>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:mt-12 sm:gap-6">
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onViewProject={setActiveProject}
                />
              ))}
            </div>

            {hasMoreProjects && (
              <div className="mt-7 flex justify-center sm:mt-10">
                <button
                  type="button"
                  aria-expanded={showAll}
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-5 py-2 text-xs font-semibold text-[#111827] transition-all duration-200 hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:min-h-[44px] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-sm dark:border-[#27272A] dark:bg-[#111111] dark:text-white dark:hover:border-[#3B82F6] dark:hover:text-[#3B82F6]"
                >
                  <span>{showAll ? 'Show Less' : 'More'}</span>
                  {showAll ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div
            data-testid="projects-empty-state"
            className="mx-auto mt-12 max-w-3xl rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] px-6 py-14 text-center sm:px-12 sm:py-16 dark:border-[#27272A] dark:bg-[#111111]"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E5E7EB] bg-white text-[#2563EB] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#3B82F6]">
              <FolderGit2 className="h-6 w-6" aria-hidden="true" />
            </div>

            <h3 className="font-display mt-5 text-xl font-semibold tracking-tight text-[#111827] dark:text-white">
              {selectedCategory === 'All'
                ? 'Selected Case Studies Coming Soon'
                : `No ${selectedCategory} Projects Published Yet`}
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
              {selectedCategory === 'All'
                ? 'I keep this showcase reserved exclusively for verified live builds and real client work. New case studies and repository links will appear here soon.'
                : `Projects under ${selectedCategory} have not been added yet. Switch categories or reach out directly to discuss relevant work samples.`}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] whitespace-nowrap shrink-0 dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {selectedCategory !== 'All' && (
                <button
                  type="button"
                  onClick={() => handleCategoryChange('All')}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#111827] transition-colors duration-200 hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] whitespace-nowrap shrink-0 dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-white dark:hover:border-[#3B82F6] dark:hover:text-[#3B82F6]"
                >
                  Show All Categories
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl dark:border-[#27272A] dark:bg-[#111111]"
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-2.5 right-2.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:top-3 sm:right-3 sm:h-9 sm:w-9"
            >
              <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB] bg-[#F8FAFC] dark:border-[#27272A] dark:bg-[#0A0A0A]">
              <img
                src={activeProject.image}
                alt={`${activeProject.name} full preview`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-4 sm:p-8">
              <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#2563EB] sm:text-[11px] dark:text-[#3B82F6]">
                {activeProject.category}
              </p>

              <h3
                id="project-modal-title"
                className="font-display mt-1 text-lg font-bold tracking-tight text-[#111827] sm:mt-1.5 sm:text-2xl dark:text-white"
              >
                {activeProject.name}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#64748B] sm:mt-3 sm:text-base dark:text-[#A1A1AA]">
                {activeProject.description}
              </p>

              {activeProject.techStack.length > 0 && (
                <p className="mt-3 font-mono text-[11px] text-[#64748B] sm:mt-4 sm:text-xs dark:text-[#A1A1AA]">
                  {activeProject.techStack.join(' · ')}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#E5E7EB] pt-4 sm:mt-6 sm:gap-3 sm:pt-5 dark:border-[#27272A]">
                {activeProject.liveDemoUrl && (
                  <a
                    href={activeProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] sm:min-h-[42px] sm:gap-2 sm:px-5 sm:py-2 sm:text-sm dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  </a>
                )}

                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] sm:min-h-[42px] sm:gap-2 sm:px-5 sm:py-2 sm:text-sm dark:border-[#27272A] dark:bg-[#18181B] dark:text-white dark:hover:border-[#3B82F6] dark:hover:text-[#3B82F6]"
                  >
                    <Github className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    <span>View on GitHub</span>
                  </a>
                )}

                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    setActiveProject(null);
                    onNavigate('contact');
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] sm:min-h-[42px] sm:gap-2 sm:px-5 sm:py-2 sm:text-sm dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
                >
                  <span>Build Something Similar</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

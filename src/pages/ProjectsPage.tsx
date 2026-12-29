import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/handyData';
import { ResilientImage } from '../components/ResilientImage';

interface ProjectsPageProps {
  onSelectProject: (projectId: string) => void;
}

type ProjectFilter = 'All' | 'Kitchen & Bath' | 'Plumbing' | 'Electrical' | 'Carpentry';
const PROJECT_FILTERS: ProjectFilter[] = [
  'All',
  'Kitchen & Bath',
  'Plumbing',
  'Electrical',
  'Carpentry',
];

export function ProjectsPage({ onSelectProject }: ProjectsPageProps) {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  const visible =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <div className="bg-white text-[#0A2540]">
      <section className="bg-[#0A2540] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <p className="text-sm font-semibold text-[#F97316]">
            Portfolio
          </p>
          <h1 className="mt-3 font-display text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-2xl">
            Completed repairs &amp; home upgrades
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Real residential jobs completed with documented scope, timelines, and final pricing.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-200">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full">
            {PROJECT_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  filter === cat ? 'bg-[#0A2540] text-white' : 'text-slate-600 hover:text-[#0A2540]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-sm text-slate-500 tabular-nums">
            {visible.length} {visible.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {visible.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project.id)}
              className="group bg-white border border-slate-200 hover:border-[#0A2540]/40 rounded-lg overflow-hidden flex flex-col cursor-pointer transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt || project.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  fallbackLabel={project.title}
                />
              </div>

              <div className="p-7 flex-1 flex flex-col">
                <p className="text-xs text-slate-500 tabular-nums">
                  {project.category} · {project.neighborhood} · {project.completedDate}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#0A2540] group-hover:text-[#F97316] transition-colors">
                  {project.title}
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {project.summary}
                </p>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                  <span className="text-slate-600 tabular-nums">
                    {project.duration} · <strong className="text-[#0A2540]">{project.investment}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A2540] group-hover:text-[#F97316] transition-colors">
                    View Case Study
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

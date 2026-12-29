import { useEffect } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import { ProjectItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onBookSimilar: (serviceTitle: string) => void;
}

export function ProjectModal({ project, onClose, onBookSimilar }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A2540]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white text-[#0A2540] rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-slate-100">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt || project.title}
            className="w-full h-full object-cover"
            fallbackLabel={project.title}
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#0A2540] hover:bg-[#F97316] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
            aria-label="Close project details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs text-slate-500 tabular-nums">
            {project.category} · {project.neighborhood} · Completed {project.completedDate} ·{' '}
            {project.duration} · Lead: {project.leadTech}
          </p>
          <h2
            id="project-modal-title"
            className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A2540]"
          >
            {project.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {project.summary}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-slate-200">
            <div>
              <h3 className="text-sm font-semibold text-[#F97316]">
                Challenge
              </h3>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">{project.challenge}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#0A2540]">
                Solution
              </h3>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-bold text-[#0A2540]">Deliverables Completed</h3>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-slate-500">Completed Total</span>
              <p className="font-display text-2xl font-bold text-[#0A2540] tabular-nums">
                {project.investment}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookSimilar(project.title);
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors cursor-pointer"
            >
              Book a Similar Project
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

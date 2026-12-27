import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Maximize2, ArrowUpRight, Tag, CheckCircle2 } from 'lucide-react';
import { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
  featuredLayout?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, featuredLayout = false }) => {
  return (
    <div
      className={`group relative flex flex-col h-full bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-400 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 ${
        featuredLayout ? 'lg:flex-row' : ''
      }`}
    >
      {/* Clean Image Container (badges relocated below thumbnail for clarity) */}
      <Link
        to={`/projects/${project.slug}`}
        className={`relative block overflow-hidden bg-slate-100 shrink-0 ${
          featuredLayout ? 'h-64 lg:h-auto lg:w-1/2 lg:min-h-[320px]' : 'h-60'
        }`}
      >
        <img
          src={project.coverImage}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </Link>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          {/* Status & Listing Badges (below image, no overlay noise or truncation) */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 text-white text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap">
              <Tag className="w-3 h-3 text-blue-300 shrink-0" />
              {project.transactionType || project.subCategory}
            </span>
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap ${
                project.possession === 'Ready to Move' || project.possession?.includes('Immediate Registration')
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-blue-50 text-blue-700 border-blue-200'
              }`}
            >
              {project.possession || project.status}
            </span>
            <span className="inline-flex items-center text-[11px] text-blue-700 font-semibold px-2.5 py-1 rounded-md bg-blue-50 border border-blue-100">
              {project.propertyType || project.subCategory}
            </span>
          </div>

          {/* Price */}
          <div className="text-lg sm:text-xl font-extrabold text-blue-600 tracking-tight font-display">
            {project.price || 'Price on Request'}
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
              <Link to={`/projects/${project.slug}`}>
                {project.name}
              </Link>
            </h3>

            <p className={`text-sm text-slate-600 mt-2 leading-relaxed ${featuredLayout ? 'line-clamp-3' : 'line-clamp-2'}`}>
              {project.description}
            </p>
          </div>

          {/* Location & Area */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 pt-1">
            <div className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>{project.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>{project.area.split('(')[0].trim()}</span>
            </div>
          </div>
        </div>

        {/* Action Button & Verification Pill */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Verified Title</span>
          </span>
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-800 group-hover:translate-x-1 transition-all"
          >
            <span>{project.category === 'commercial' ? 'View Venue' : 'View Property'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

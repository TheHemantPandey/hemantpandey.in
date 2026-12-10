import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion as Motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Layers } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import { projects } from '../projectsData';
import { trackProjectClick } from '../utils/analytics';
import { personSchema } from '../utils/seoSchemas';

const FILTER_GROUPS = [
  { id: 'all', label: 'All Projects' },
  {
    id: 'fullstack',
    label: 'Full-Stack & SaaS',
    match: (p) =>
      p.techStack.some((t) =>
        ['Next.js', 'PostgreSQL', 'Prisma ORM', 'MongoDB', 'Node.js'].includes(t)
      ),
  },
  {
    id: 'platforms',
    label: 'Business & Platforms',
    match: (p) =>
      ['01', '02', '03', '04', '05', '09'].includes(p.id),
  },
  {
    id: 'apps',
    label: 'Apps & Utilities',
    match: (p) =>
      ['06', '07', '08', '10', '11', '12'].includes(p.id),
  },
];

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = useMemo(() => {
    const group = FILTER_GROUPS.find((g) => g.id === activeFilter);
    if (!group || !group.match) return projects;
    return projects.filter(group.match);
  }, [activeFilter]);

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': 'https://hemantpandey.in/projects#collection',
          url: 'https://hemantpandey.in/projects',
          name: 'Projects — Hemant Pandey | Full Stack Developer',
          description:
            'Explore full-stack web applications, SaaS platforms, healthcare portals, mobile apps, and production software built by Hemant Pandey.',
          isPartOf: { '@id': 'https://hemantpandey.in/#website' },
          about: personSchema,
        },
        {
          '@type': 'BreadcrumbList',
          '@id': 'https://hemantpandey.in/projects#breadcrumb',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://hemantpandey.in/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Projects',
              item: 'https://hemantpandey.in/projects',
            },
          ],
        },
        {
          '@type': 'ItemList',
          itemListElement: projects.map((project, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `https://hemantpandey.in/projects/${project.slug}`,
            name: project.title,
          })),
        },
      ],
    }),
    []
  );

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Helmet>
        <title>Projects — Hemant Pandey | Full Stack Developer</title>
        <meta
          name="description"
          content="Explore all 13 production web applications, SaaS platforms, healthcare portals, and mobile apps built by Hemant Pandey using React, Next.js, Node.js, PostgreSQL, and MongoDB."
        />
        <link rel="canonical" href="https://hemantpandey.in/projects" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://hemantpandey.in/projects" />
        <meta property="og:site_name" content="Hemant Pandey" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:title" content="Projects — Hemant Pandey | Full Stack Developer" />
        <meta
          property="og:description"
          content="Explore production web applications, SaaS platforms, and mobile apps built by Hemant Pandey."
        />
        <meta property="og:image" content="https://hemantpandey.in/project/portfolio-hemantpandey.png" />
        <meta property="og:image:alt" content="Hemant Pandey — Projects Showcase" />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Projects — Hemant Pandey | Full Stack Developer" />
        <meta
          name="twitter:description"
          content="Explore production web applications, SaaS platforms, and mobile apps built by Hemant Pandey."
        />
        <meta name="twitter:image" content="https://hemantpandey.in/project/portfolio-hemantpandey.png" />

        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <Navbar />

      <main className="relative z-10 max-w-[90rem] mx-auto px-6 sm:px-12 lg:px-16 pt-28 sm:pt-36 pb-24">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-8 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 border-b border-[var(--border)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-sky-400 font-medium">
              <Layers size={14} /> Portfolio Archive
            </span>
            <h1 className="mt-2 text-4xl sm:text-5xl md:text-6xl font-display font-bold text-[var(--text-primary)] tracking-tight">
              All Projects
            </h1>
            <p className="mt-4 text-base sm:text-lg font-light leading-relaxed text-[var(--text-secondary)]">
              A complete index of {projects.length} full-stack web applications, SaaS platforms,
              healthcare systems, and digital products I have designed and engineered.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {FILTER_GROUPS.map((group) => {
              const isActive = activeFilter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(group.id)}
                  className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-500 to-sky-500 text-white border-transparent shadow-[0_0_20px_rgba(99,102,241,0.3)]'
                      : 'bg-white/[0.03] text-slate-300 border-white/[0.08] hover:border-indigo-500/40 hover:text-white'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <Motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] hover:border-indigo-500/40 transition-all duration-300 overflow-hidden flex flex-col"
            >
              <Link
                to={`/projects/${project.slug}`}
                onClick={() => trackProjectClick(project.id, project.title, project.category)}
                className="flex flex-col flex-1"
              >
                <div className="aspect-video w-full overflow-hidden bg-black/60 border-b border-white/[0.06] relative">
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.subtitle}`}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    className="w-full h-full object-fit object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-mono text-indigo-300">
                    #{project.id}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h2 className="text-xl font-display font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        {project.title}
                      </h2>
                      <ArrowUpRight
                        size={18}
                        className="text-slate-400 group-hover:text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
                      />
                    </div>
                    <p className="text-xs font-mono uppercase tracking-wider text-sky-400/90 mb-2">
                      {project.category}
                    </p>
                    <p className="text-sm text-slate-400 font-light line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </Motion.article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectsPage;

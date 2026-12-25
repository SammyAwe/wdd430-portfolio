
interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export default function ProjectCard({
  title,
  description,
  technologies,
  link,
}: ProjectCardProps) {
  return (
    <article className="project-card group/card relative flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-[#10251a] via-[#091610] to-[#030907] p-6 shadow-lg shadow-emerald-950/30 transition-all duration-500 hover:-translate-y-2 hover:border-emerald-400/60 hover:shadow-xl hover:shadow-emerald-500/10">
      
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-400/10 blur-3xl transition-all duration-500 group-hover/card:bg-emerald-400/20" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-5 flex items-center justify-between">
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
            Featured Project
          </span>

          <span className="text-xl text-emerald-400 transition-transform duration-500 group-hover/card:rotate-12">
            ✦
          </span>
        </div>

        <h3 className="mb-4 text-xl font-bold leading-snug text-white transition-colors duration-300 group-hover/card:text-emerald-300">
          {title}
        </h3>

        <p className="mb-6 flex-grow text-sm leading-7 text-emerald-50/65">
          {description}
        </p>

        <div className="mb-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-emerald-400/80">
            Technologies
          </p>

          <div className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-emerald-400/15 bg-emerald-400/5 px-2.5 py-1.5 text-xs text-emerald-100/80 transition-colors duration-300 hover:border-emerald-400/40 hover:bg-emerald-400/10"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex w-fit items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 transition-all duration-300 hover:border-emerald-400 hover:bg-emerald-400 hover:text-[#030907]"
          >
            Explore Project
            <span className="transition-transform duration-300 group-hover/card:translate-x-1">
              →
            </span>
          </a>
        )}
      </div>
    </article>
  );
}

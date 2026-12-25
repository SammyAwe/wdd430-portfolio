
interface SkillsCardProps {
  title: string;
  skills: string[];
}

const skillCategories = [
  {
    name: "Frontend",
    description: "Building user interfaces",
    icon: "◈",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    name: "Backend",
    description: "Server-side development",
    icon: "⌘",
    skills: ["Node.js", "Express", "MongoDB"],
  },
  {
    name: "Development Tools",
    description: "Building and managing projects",
    icon: "⚙",
    skills: ["Git", "GitHub"],
  },
];

export default function SkillsCard({
  title,
  skills,
}: SkillsCardProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#10251a] via-[#091610] to-[#030907] p-6 shadow-2xl shadow-emerald-950/30 md:p-10">

      {/* Background glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.25em] text-emerald-400">
              EXPLORE MY TOOLKIT
            </p>

            <h3 className="text-2xl font-bold text-white md:text-3xl">
              {title}
            </h3>

            <p className="mt-3 text-sm text-emerald-50/50">
              Technologies and tools I use to bring ideas to life.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4">
            <span className="text-3xl text-emerald-400">{"</>"}</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const categorySkills = category.skills.filter((skill) =>
              skills.includes(skill)
            );

            if (!categorySkills.length) return null;

            return (
              <article
                key={category.name}
                className="group rounded-2xl border border-emerald-400/15 bg-[#030907]/60 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-400/50 hover:bg-emerald-400/5 hover:shadow-xl hover:shadow-emerald-500/10"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-3xl text-emerald-400 transition-transform duration-300 group-hover:scale-110">
                    {category.icon}
                  </span>

                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 text-xs text-emerald-300">
                    {categorySkills.length} skills
                  </span>
                </div>

                <h4 className="mb-2 text-lg font-bold text-white">
                  {category.name}
                </h4>

                <p className="mb-5 text-xs text-emerald-50/45">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-emerald-400/15 bg-emerald-400/5 px-3 py-2 text-xs font-medium text-emerald-100/80 transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-400/15 hover:text-emerald-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-emerald-400/15 pt-6">
          <p className="text-xs tracking-wide text-emerald-50/50">
            ALWAYS LEARNING · ALWAYS BUILDING
          </p>

          <span className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Growing my skills
          </span>
        </div>
      </div>
    </section>
  );
}

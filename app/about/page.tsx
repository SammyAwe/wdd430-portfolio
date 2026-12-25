
import SkillsCard from "@/components/SkillsCard";

export default function About() {
  return (
    <main className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">

      {/* Hero section */}
      <section className="relative mb-16 overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#10251a] via-[#091610] to-[#030907] p-8 shadow-2xl shadow-emerald-950/30 md:p-14">

        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative z-10">
          <span className="mb-6 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-bold tracking-[0.25em] text-emerald-300">
            GET TO KNOW ME
          </span>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Building ideas into
            <span className="block text-emerald-400">
              digital experiences.
            </span>
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-emerald-50/70">
            Hi, I'm Samuel Awe, a software engineering student
            passionate about building useful, practical, and
            user-focused web applications.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-lg border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-200">
              Frontend Development
            </span>
            <span className="rounded-lg border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-200">
              Backend Development
            </span>
            <span className="rounded-lg border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-200">
              Problem Solving
            </span>
          </div>
        </div>
      </section>

      {/* About and journey */}
      <section className="mb-16 grid gap-6 md:grid-cols-2">

        <article className="rounded-2xl border border-emerald-400/15 bg-[#091610]/90 p-8 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/40">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-2xl text-emerald-400">
            ◈
          </div>

          <h2 className="mb-4 text-2xl font-bold text-white">
            Who I Am
          </h2>

          <p className="leading-8 text-emerald-50/65">
            I enjoy turning ideas into working applications,
            exploring new technologies, and understanding how
            different parts of a web application work together.
            I'm particularly interested in creating solutions
            that make everyday tasks easier.
          </p>
        </article>

        <article className="rounded-2xl border border-emerald-400/15 bg-[#091610]/90 p-8 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/40">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-2xl text-emerald-400">
            ✦
          </div>

          <h2 className="mb-4 text-2xl font-bold text-white">
            My Development Journey
          </h2>

          <p className="leading-8 text-emerald-50/65">
            My development journey has introduced me to
            JavaScript, React, Next.js, Node.js, Express,
            APIs, and database integration. Through individual
            and team projects, I continue to strengthen my
            technical skills and gain practical experience.
          </p>
        </article>
      </section>

      {/* Goals */}
      <section className="mb-16 rounded-2xl border border-emerald-400/15 bg-gradient-to-r from-[#10251a] to-[#091610] p-8 md:p-10">
        <p className="mb-3 text-sm font-bold tracking-[0.2em] text-emerald-400">
          WHAT DRIVES ME
        </p>

        <h2 className="mb-5 text-3xl font-bold text-white">
          Always learning. Always building.
        </h2>

        <p className="max-w-3xl leading-8 text-emerald-50/65">
          My goal is to keep developing as a software engineer,
          gain meaningful practical experience, collaborate
          with other developers, and build software that solves
          real-world problems. I believe every project is an
          opportunity to learn something new and become better
          at what I do.
        </p>
      </section>

      {/* Technical skills */}
      <section id="skills" className="mt-16 scroll-mt-28">
        <div className="mb-8">
          <p className="mb-3 text-sm font-bold tracking-[0.2em] text-emerald-400">
            MY TOOLKIT
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Technologies I'm Learning
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-emerald-50/60">
            These are some of the technologies and tools I've
            been exploring and applying in my projects.
          </p>
        </div>

        <SkillsCard
          title="My Technical Skills"
          skills={[
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Next.js",
            "Node.js",
            "Express",
            "MongoDB",
            "Git",
            "GitHub",
          ]}
        />
      </section>

    </main>
  );
}


import ProjectList from "@/components/ProjectList";

const projects = [
  {
    title: "Trivia Game",
    description:
      "An interactive trivia application that retrieves questions from the Open Trivia Database API. It allows users to answer questions, track their progress, and restart the game.",
    technologies: ["JavaScript", "HTML", "CSS", "OpenTDB API"],
    link: "https://trivia-game-repo.onrender.com",
  },
  {
    title: "Pet Pregnancy Tracker",
    description:
      "A web application designed to help dog and cat owners monitor pregnancy progress, track weight changes, manage whelping checklists, and record puppy or kitten counts.",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://pet-pregnancy-tracker.onrender.com",
  },
  {
    title: "CSE 341 Books API",
    description:
      "A REST API that allows users to retrieve book information from a MongoDB database. It includes endpoints for accessing all books and individual book records.",
    technologies: ["Node.js", "Express", "MongoDB", "JavaScript"],
    link: "https://github.com/SammyAwe/cse341-books",
  },
  {
    title: "Kizuna Rail Team Project",
    description:
      "A collaborative railway management application. I contributed to user administration features, including pagination, role filtering, search, and secure user management.",
    technologies: [
      "Node.js",
      "Express",
      "EJS",
      "MongoDB",
      "Mongoose",
      "Vitest",
      "Supertest",
    ],
    link: "https://github.com/slnestun/cse341-team-project",
  },
  {
    title: "Sacrament Meetings Planner",
    description:
      "A web application designed to help organize sacrament meetings, manage meeting assignments, and coordinate ward meeting plans.",
    technologies: [
      "Next.js",
      "TypeScript",
      "NextAuth",
      "Neon PostgreSQL",
      "Zod",
      "Tailwind CSS",
    ],
    link: "https://github.com/SammyAwe/sacrament-meetings",
  },
  {
    title: "HomeBase – Home Maintenance Manager",
    description:
      "A web application that helps homeowners organize properties, manage maintenance tasks, track overdue and upcoming work, and maintain a history of completed maintenance.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Auth.js",
      "Neon PostgreSQL",
    ],
    link: "https://github.com/SMcBraun/homebase",
  },
];

export default function Home() {
  return (
    <main className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">

      {/* Hero section */}
      <section className="relative mb-20 overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#10251a] via-[#091610] to-[#030907] px-8 py-16 shadow-2xl shadow-emerald-950/30 md:px-14 md:py-24">

        {/* Decorative glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10">
          <span className="mb-8 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-bold tracking-[0.25em] text-emerald-300">
            SOFTWARE ENGINEERING STUDENT
          </span>

          <h1 className="mb-8 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            Hi, I'm Samuel Awe.
            <span className="mt-3 block text-emerald-400">
              I build digital experiences.
            </span>
          </h1>

          <p className="max-w-3xl text-base leading-8 text-emerald-50/70 md:text-lg">
            I'm a software engineering student passionate about
            building useful and practical web applications.
            I enjoy turning ideas into working solutions,
            exploring modern technologies, and continuously
            improving my development skills.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-[#030907] transition duration-300 hover:-translate-y-1 hover:bg-emerald-300 hover:shadow-lg hover:shadow-emerald-400/20"
            >
              Explore My Work →
            </a>

            <a
              href="/about"
              className="rounded-xl border border-emerald-400/30 bg-emerald-400/5 px-6 py-3 font-semibold text-emerald-300 transition duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-400/10"
            >
              More About Me
            </a>
          </div>
        </div>
      </section>

      {/* Projects section */}
      <section id="projects" className="scroll-mt-28">

        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-bold tracking-[0.25em] text-emerald-400">
            MY PORTFOLIO
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Projects I've Built
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-emerald-50/60">
            A collection of projects where I've explored ideas,
            developed practical solutions, and grown as a developer.
          </p>
        </div>

        <ProjectList projects={projects} />

      </section>
    </main>
  );
}

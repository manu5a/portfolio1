const projects = [
  {
    title: "AI Resume Matcher",
    description:
      "FastAPI + embeddings pipeline that scores resume-to-JD match, highlights missing skills, and generates improvement suggestions.",
    stack: ["FastAPI", "Python", "Embeddings", "React", "Docker"],
    demoUrl: null,
    githubUrl: "https://github.com/manu5a/ai-resume-matcher",
    status: "In progress",
  },
  {
    title: "Job Application Tracker",
    description:
      "SaaS-style tracker to manage applications, statuses, notes, and analytics—built like a real product with clean UI and API.",
    stack: ["FastAPI", "PostgreSQL", "React", "Auth", "Docker"],
    demoUrl: null,
    githubUrl: "https://github.com/manu5a/job-tracker",
    status: "Planned",
  },
  {
    title: "Support Automation Toolkit",
    description:
      "Practical automation utilities for common IT workflows: logging issues, categorizing, generating reports, and reducing manual effort.",
    stack: ["Python", "CLI", "FastAPI", "Logging"],
    demoUrl: null,
    githubUrl: "https://github.com/manu5a/support-automation-tool",
    status: "Planned",
  },
];

const skills = {
  "AI / ML": ["NLP basics", "Embeddings", "RAG basics", "Prompting", "Evaluation mindset"],
  Backend: ["Python", "FastAPI", "REST APIs", "Auth basics", "PostgreSQL/SQLite"],
  Frontend: ["React", "Vite", "Tailwind CSS"],
  Tools: ["Git/GitHub", "Docker", "VS Code"],
};

function Badge({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
      {children}
    </span>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="font-semibold tracking-tight">
            Manoj Kumar Arigachetta
          </div>
          <nav className="flex gap-5 text-sm text-slate-300">
            <a className="hover:text-white" href="#projects">Projects</a>
            <a className="hover:text-white" href="#skills">Skills</a>
            <a className="hover:text-white" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 pb-10 pt-12">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-7">
          <p className="text-sm text-slate-300">
            MSc Artificial Intelligence (Ireland) • Python / FastAPI / React
          </p>

          <h1 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">
            Entry-level AI / Software Engineer who builds and deploys real systems.
          </h1>

          <p className="mt-4 max-w-2xl text-slate-300">
            I focus on practical, production-style projects: APIs, dashboards, and AI-assisted workflows.
            This portfolio includes live demos and source code for review.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-slate-950 hover:opacity-90"
            >
              View Projects
            </a>
            <a
              href="https://github.com/manu5a"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/manoj-kumar-arigachetta-ai"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-5xl px-4 pb-12">
        <h2 className="text-xl font-semibold">Projects</h2>
        <p className="mt-2 text-slate-300">
          Each project will include a live demo and GitHub repo. Built in production style: API, docs, deployment.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300">
                  {p.status}
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-300">{p.description}</p>

              <div className="mt-3 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>

              <div className="mt-5 flex gap-3">
                {p.demoUrl ? (
                  <a
                    href={p.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-slate-950 hover:opacity-90"
                  >
                    Live Demo
                  </a>
                ) : (
                  <span className="rounded-xl border border-white/20 px-4 py-2 text-sm font-medium text-slate-300">
                    Demo coming soon
                  </span>
                )}

                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-5xl px-4 pb-12">
        <h2 className="text-xl font-semibold">Skills</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {Object.entries(skills).map(([group, items]) => (
            <div
              key={group}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <h3 className="font-semibold">{group}</h3>
              <ul className="mt-3 list-inside list-disc text-sm text-slate-300">
                {items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-4 pb-16">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-7">
          <h2 className="text-xl font-semibold">Contact</h2>

          <div className="mt-4 flex flex-col gap-2 text-sm">
            <a className="text-slate-200 hover:text-white" href="mailto:manojarigachetta@gmail.com">
              Email: manojarigachetta@gmail.com
            </a>
            <a
              className="text-slate-200 hover:text-white"
              href="https://www.linkedin.com/in/manoj-kumar-arigachetta-ai"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="text-slate-200 hover:text-white"
              href="https://github.com/manu5a"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-6">
        <div className="mx-auto max-w-5xl px-4 text-xs text-slate-400">
          © {new Date().getFullYear()} Manoj Kumar Arigachetta • React + Tailwind Portfolio
        </div>
      </footer>
    </div>
  );
}

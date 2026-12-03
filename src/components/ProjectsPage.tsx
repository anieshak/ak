import { HiOutlineArrowLeft, HiOutlineArrowUpRight } from "react-icons/hi2";
import { anieshPrep } from "../data/projects";

const certificationName = "Claude Certified Architect – Foundations";
const certificationUrl = "https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification";

function CertificationLink() {
  return (
    <a href={certificationUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-violet-800 underline underline-offset-2 hover:text-violet-950">
      {certificationName}
    </a>
  );
}

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-[65rem] px-4 py-6 md:px-6 md:py-10">
      <div className="rounded-md bg-white p-6 text-gray-700 shadow-xl sm:p-10">
        <a href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gray-600 hover:text-black">
          <HiOutlineArrowLeft aria-hidden="true" /> Back to Aniesh
        </a>
        <header className="mt-6 border-b border-gray-200 pb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">Projects</h1>
          <p className="mt-3 max-w-2xl leading-relaxed">Products and projects built around practical problems.</p>
        </header>

        <article aria-labelledby="aniesh-prep-title" className="pt-8">
          <div className="space-y-3">
            <p className="text-sm leading-relaxed text-gray-500">Early-stage product · Certification preparation</p>
            <h2 id="aniesh-prep-title" className="text-2xl font-semibold leading-tight tracking-tight text-black sm:text-3xl">
              <a href="https://prep.aniesh.com/" target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 max-w-full items-center gap-3 rounded-md transition-colors hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 sm:gap-4">
                <img src="/aniesh-prep-icon.png" width="48" height="48" alt="" className="size-12 shrink-0 object-contain" />
                <span className="underline decoration-transparent underline-offset-4 group-hover:decoration-current group-focus-visible:decoration-current">Aniesh Prep</span>
                <HiOutlineArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-violet-700" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </h2>
          </div>
          <p className="mt-6 text-xl font-semibold leading-snug text-violet-900 sm:text-2xl">Certification practice that explains the tradeoffs.</p>
          <p className="mt-4 max-w-3xl leading-relaxed">An independent preparation platform for cloud and AI professionals, starting with <CertificationLink />. Practise realistic questions, compare authored explanations, and optionally explore your selected answer with Claude.</p>
          <nav aria-label="Explore Aniesh Prep" className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="https://prep.aniesh.com/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-violet-700 px-5 py-3 font-medium text-white hover:bg-violet-800">
              Explore Aniesh Prep <HiOutlineArrowUpRight aria-hidden="true" />
            </a>
            <a href="https://prep.aniesh.com/projects/lensdemo" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-medium text-violet-800 underline underline-offset-4 hover:text-violet-950">
              See Architecture Lens in action <HiOutlineArrowUpRight aria-hidden="true" className="shrink-0" />
            </a>
            <a href="/projects/buildnotes/" className="inline-flex min-h-11 items-center font-medium text-gray-600 underline underline-offset-4 hover:text-black">Read the build note</a>
          </nav>
          <p className="mt-4 text-sm leading-relaxed text-gray-500">{anieshPrep.disclaimer}</p>

          <figure className="mt-8">
            <a href="https://prep.aniesh.com/" target="_blank" rel="noopener noreferrer" className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700" aria-label="Open Aniesh Prep from the product preview (opens in a new tab)">
              <img src="/aniesh-prep-welcome-20261010.jpg" alt="Aniesh Prep welcome screen showing the current certification track, free samples, Architecture Lens demo, and sign-in options." width="1363" height="936" loading="lazy" className="h-auto w-full rounded-lg border border-gray-200" />
            </a>
            <figcaption className="mt-3 text-sm leading-relaxed text-gray-500">Product preview · Captured 10 October 2026. <a href="https://prep.aniesh.com/" target="_blank" rel="noopener noreferrer" className="text-violet-800 underline underline-offset-4 hover:text-violet-950">Open Aniesh Prep to explore<span className="sr-only"> (opens in a new tab)</span></a>.</figcaption>
          </figure>

          <div className="mt-10 grid gap-8 border-t border-gray-200 pt-8 md:grid-cols-2 md:gap-12">
            <section aria-labelledby="problem-title">
              <h3 id="problem-title" className="text-lg font-semibold text-black">The problem</h3>
              <p className="mt-3 leading-relaxed">{anieshPrep.problem}</p>
              <h3 className="mt-8 text-lg font-semibold text-black">What I built</h3>
              {anieshPrep.built.split("\n\n").map((paragraph) => {
                const [before, after] = paragraph.split(certificationName);
                return (
                  <p key={paragraph} className="mt-3 leading-relaxed">
                    {before}
                    {after !== undefined && <><CertificationLink />{after}</>}
                  </p>
                );
              })}
            </section>
            <section aria-labelledby="capabilities-title">
              <h3 id="capabilities-title" className="text-lg font-semibold text-black">Key capabilities</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
                {anieshPrep.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-gray-500">Sign in with email/password or Google.</p>
              <h3 className="mt-8 text-lg font-semibold text-black">Design and technical decisions</h3>
              <ul className="mt-3 space-y-4 leading-relaxed">
                <li><strong className="text-gray-900">Keep practice focused.</strong> Learners select an answer and read the authored explanation. Architecture Lens offers optional help understanding the decision and exploring alternative scenarios.</li>
                <li><strong className="text-gray-900">Preserve progress and answer history.</strong> Supabase authentication and row-level security isolate each learner’s saved progress. Question versioning preserves the meaning of historical answers and scores.</li>
                <li><strong className="text-gray-900">Make Claude assistance controlled and transparent.</strong> Backend checks validate the submitted practice answer, account consent, and usage limits before streaming feedback. Application storage retains usage and feedback metadata, not generated explanation text.</li>
              </ul>
              <p className="mt-4 text-sm text-gray-500">Designed and built with AI assistance.</p>
            </section>
          </div>

          <section aria-labelledby="lens-title" className="mt-10 rounded-lg border border-violet-100 bg-violet-50 p-5 sm:p-6">
            <h3 id="lens-title" className="text-lg font-semibold text-violet-900">Architecture Lens: beyond the authored explanation</h3>
            <p className="mt-3 leading-relaxed">Question → selected answer → authored explanation → optional Claude assistance.</p>
            <p className="mt-3 leading-relaxed">The authored explanation identifies the best answer and compares the alternatives. Lens can simplify the concept, explain your submitted selection against the actual constraints, or show what would need to change for another option to fit.</p>
            <p className="mt-3 leading-relaxed">For example, a fixed renewal-summary workflow fits repeatable calculations and a consistent audit trail. Lens explores when a tool-using agent could become appropriate: an investigation where evidence determines the next step, with arithmetic still handled deterministically.</p>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">Lens is optional, requires informed opt-in, and is excluded from timed mocks. It does not infer your reasoning or predict exam success. AI explanations may be inaccurate; check the original explanation and official documentation.</p>
          </section>

          <section id="build-note" aria-labelledby="build-note-title" className="mt-10 scroll-mt-6 border-t border-gray-200 pt-8">
            <h3 id="build-note-title" className="text-lg font-semibold text-black">Build note</h3>
            <p className="mt-3 max-w-3xl leading-relaxed">How I revised the renewal question to test architectural judgment, checked competing answers, and protected historical progress.</p>
            <a href="/projects/buildnotes/" className="mt-3 inline-flex min-h-11 items-center font-medium text-violet-800 underline underline-offset-4 hover:text-violet-950">Read the full build note</a>
          </section>
          <section aria-labelledby="direction-title" className="mt-8">
            <h3 id="direction-title" className="text-lg font-semibold text-black">Product direction</h3>
            <p className="mt-3 max-w-3xl leading-relaxed">{anieshPrep.productDirection}</p>
          </section>
        </article>
        <footer className="mt-10 border-t border-gray-200 pt-6">
          <a href="/" className="inline-flex min-h-11 items-center gap-2 font-medium text-gray-600 hover:text-black"><HiOutlineArrowLeft aria-hidden="true" /> Back to Aniesh</a>
        </footer>
      </div>
    </main>
  );
}

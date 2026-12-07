import { useEffect } from "react";
import { HiOutlineArrowLeft, HiOutlineArrowUpRight } from "react-icons/hi2";

const certificationName = "Claude Certified Architect — Foundations";
const certificationUrl = "https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification";

function CertificationLink() {
  return (
    <a href={certificationUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-violet-800 underline underline-offset-2 hover:text-violet-950">
      {certificationName}
    </a>
  );
}

export default function ProjectsPage() {
  useEffect(() => {
    // The case-study section mounts after the Projects page bundle loads.
    if (window.location.hash === "#build-note") {
      document.getElementById("build-note")?.scrollIntoView();
    }
  }, []);

  return (
    <main className="mx-auto max-w-[65rem] px-4 py-6 md:px-6 md:py-10">
      <div className="rounded-md bg-white p-6 text-gray-700 shadow-xl sm:p-10">
        <a href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gray-600 hover:text-black">
          <HiOutlineArrowLeft aria-hidden="true" /> Back to Aniesh
        </a>
        <header className="mt-6 border-b border-gray-200 pb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">Projects</h1>
        </header>

        <article aria-labelledby="aniesh-prep-title" className="pt-8">
          <div className="space-y-3">
            <h2 id="aniesh-prep-title" className="text-2xl font-semibold leading-tight tracking-tight text-black sm:text-3xl">
              <a href="https://prep.aniesh.com/" target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 max-w-full items-center gap-3 rounded-md transition-colors hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 sm:gap-4">
                <img src="/aniesh-prep-icon.png" width="48" height="48" alt="" className="size-12 shrink-0 object-contain" />
                <span className="underline decoration-transparent underline-offset-4 group-hover:decoration-current group-focus-visible:decoration-current">Aniesh Prep</span>
                <HiOutlineArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-violet-700" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </h2>
          </div>
          <p className="mt-4 text-xl font-semibold leading-snug text-violet-900 sm:text-2xl">When is a workflow a better choice than an AI agent?</p>
          <p className="mt-4 max-w-3xl leading-relaxed">I built Aniesh Prep to help cloud and AI professionals practise decisions like this. The first track prepares learners for <CertificationLink />.</p>
          <nav aria-label="Explore Aniesh Prep" className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="https://prep.aniesh.com/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-violet-700 px-5 py-3 font-medium text-white hover:bg-violet-800">
              Explore Aniesh Prep <HiOutlineArrowUpRight aria-hidden="true" />
            </a>
            <a href="https://prep.aniesh.com/projects/lensdemo" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-medium text-violet-800 underline underline-offset-4 hover:text-violet-950">
              See a worked example <HiOutlineArrowUpRight aria-hidden="true" className="shrink-0" />
            </a>
          </nav>
          <figure className="mt-8">
            <a href="https://prep.aniesh.com/" target="_blank" rel="noopener noreferrer" className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700" aria-label="Open Aniesh Prep from the product preview (opens in a new tab)">
              <img src="/aniesh-prep-welcome-20261010.jpg" alt="Aniesh Prep welcome screen." width="1363" height="936" loading="lazy" className="h-auto w-full rounded-lg border border-gray-200" />
            </a>
            <figcaption className="mt-3 text-sm leading-relaxed text-gray-500">Product preview from 10 October 2026.</figcaption>
          </figure>

          <section id="build-note" aria-labelledby="build-note-title" className="mt-10 scroll-mt-6 border-t border-gray-200 pt-8">
            <h3 id="build-note-title" className="text-lg font-semibold text-black">Question design and verification</h3>
            <p className="mt-3 max-w-3xl leading-relaxed">In the renewal-summary question, a fixed workflow is the better fit because the calculations must be repeatable and decisions auditable. Architecture Lens shows how a tool-using agent could help if new evidence determines what to investigate next, while a fixed calculation still handles the arithmetic.</p>
            <p className="mt-3 max-w-3xl leading-relaxed">I reviewed all 125 questions, revised 56, and used automated checks to verify scoring, mock exam timing, and compatibility with earlier attempts.</p>
          </section>
          <p className="mt-6 text-sm leading-relaxed text-gray-500">I build and operate Aniesh Prep under AK&amp;Co, my unincorporated venture. Aniesh Prep is independent and has no affiliation with or endorsement from Anthropic.</p>
        </article>
        <footer className="mt-10 border-t border-gray-200 pt-6">
          <a href="/" className="inline-flex min-h-11 items-center gap-2 font-medium text-gray-600 hover:text-black"><HiOutlineArrowLeft aria-hidden="true" /> Back to Aniesh</a>
        </footer>
      </div>
    </main>
  );
}

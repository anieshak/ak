// Case-study content retained from the existing portfolio.
export const anieshPrep = {
  "problem": "Reading documentation is only a starting point for architectural decisions. Learners need to apply concepts to realistic scenarios, weigh credible alternatives, and identify which constraints make one approach a better fit.",
  "built": "I’m Aniesh Kumar. I personally build and operate Aniesh Prep under AK&Co, my unincorporated venture and brand. I designed and built the current one-track MVP with AI assistance for Claude Certified Architect – Foundations preparation. It brings original scenarios, authored explanations, timed mock exams and saved progress into one study workspace. Email/password or Google sign-in links saved progress to each learner’s account.\n\nAfter practice answers, the optional Claude-powered Architecture Lens explains the submitted choice and explores how changed constraints affect the architectural decision. Additional cloud and AI certification tracks are planned, not currently available.",
  "capabilities": [
    "125 original practice questions with explanations",
    "Structured study across five certification domains",
    "Timed mock exams with results by domain",
    "Flashcards, bookmarks, and personal study notes",
    "Saved progress across devices",
    "Optional Claude-powered Architecture Lens after practice answers"
  ],
  "buildNote": "I built Aniesh Prep to help learners practice making architectural decisions under realistic constraints. The first track, Claude Certified Architect — Foundations, combines 125 original questions, explanations for every option, and timed mock exams. Learners can save their progress and pick up where they left off.\n\nThe question bank is built around plausible alternatives. In one scenario, a fixed workflow and a tool-using agent could both produce a renewal summary. The need for repeatable calculations and a consistent audit trail makes the fixed workflow the better choice. After submitting an answer in regular practice, learners can use the optional Architecture Lens to explore how a change in constraints could make another option fit.\n\nI reviewed all 125 questions and revised 56 to clarify the deciding constraints, improve competing answers, and make the explanations more precise. I used official documentation to check technical claims and automated checks to verify scoring, mock exam timing, and compatibility with earlier attempts. Earlier question versions and recorded scores are preserved so learners can review their results in context.\n\nThe checks verified that the assessment behaves as designed. My next step is to test whether learners can explain the deciding constraint and apply it to a new scenario.",
  "productDirection": "The current release covers one certification track. I intend to expand into additional cloud and AI certifications after validating learner usefulness and assessment quality. Learner outcomes and commercial demand have not yet been established.",
  "disclaimer": "Independent product. Not affiliated with or endorsed by Anthropic."
} as const;

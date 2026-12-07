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
  "buildNote": [
    {
      "heading": "Question design",
      "text": "In one scenario, a fixed workflow and a tool-using agent could both produce a renewal summary. The fixed workflow is the better fit because the calculations must be repeatable and the decisions auditable. After answering, learners can use Architecture Lens to explore what would make the agent the better choice."
    },
    {
      "heading": "What I verified",
      "text": "I reviewed all 125 questions and revised 56 to clarify the constraints, strengthen the alternatives, and improve the explanations. I checked technical claims against official documentation and used automated checks to verify scoring, mock exam timing, and compatibility with earlier attempts. Earlier question versions and recorded scores are preserved."
    }
  ],
  "productDirection": "The current release covers one certification track. I intend to expand into additional cloud and AI certifications after validating learner usefulness and assessment quality. Learner outcomes and commercial demand have not yet been established.",
  "disclaimer": "Independent product. Not affiliated with or endorsed by Anthropic."
} as const;

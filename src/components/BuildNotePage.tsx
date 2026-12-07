import { useEffect, useState } from "react";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";
import { anieshPrep } from "../data/projects";

const themeKey = "claude-prep-theme";

export default function BuildNotePage() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.buildNoteTheme === "dark");
  const themeLabel = dark ? "Switch to light mode" : "Switch to dark mode";
  const ThemeIcon = dark ? HiOutlineSun : HiOutlineMoon;

  useEffect(() => {
    function synchronizeTheme(event: StorageEvent) {
      if (event.storageArea !== localStorage || (event.key !== themeKey && event.key !== null)) return;
      const next = event.newValue === "dark";
      document.documentElement.dataset.buildNoteTheme = next ? "dark" : "light";
      setDark(next);
    }

    window.addEventListener("storage", synchronizeTheme);
    return () => window.removeEventListener("storage", synchronizeTheme);
  }, []);

  function switchTheme() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.buildNoteTheme = next;
    setDark(!dark);
    try {
      localStorage.setItem(themeKey, next);
    } catch {
      // The control still works when storage is unavailable.
    }
  }

  return (
    <div className="build-note">
      <header className="build-note-masthead">
        <a
          className="build-note-brand"
          href="https://prep.aniesh.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Aniesh Prep (opens in a new tab)"
        >
          <img src="/aniesh-prep-icon.png" width="36" height="36" alt="" />
          Aniesh Prep
        </a>
        <a className="build-note-back" href="/projects/">Back to Projects</a>
      </header>

      <main className="build-note-content">
        <h1>Build note</h1>
        <p className="build-note-lead">How I designed Aniesh Prep to teach architectural trade-offs.</p>

        {anieshPrep.buildNote.map(({ heading, text }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
      </main>

      <footer className="build-note-footer">
        <p>{anieshPrep.disclaimer}</p>
      </footer>

      <button className="build-note-theme" type="button" aria-label={themeLabel} title={themeLabel} onClick={switchTheme}>
        <ThemeIcon size={20} aria-hidden="true" />
      </button>
    </div>
  );
}

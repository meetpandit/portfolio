import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import "./Contact.css";

const SCRIPT = [
  { cmd: "whoami", out: "Meet Pandit, Senior Software Engineer" },
  { cmd: "status", out: "remote only · full time, part time or contract" },
  { cmd: "stack --list", out: "Java · Node.js · NestJS · React · Python" },
  { cmd: "contact --now", out: "ready when you are" },
];

const TYPE_MS = 55;
const OUT_PAUSE_MS = 450;
const LINE_PAUSE_MS = 700;

// Types the script one command at a time, then shows the output line.
function useTerminal(active) {
  const [lines, setLines] = useState([]); // [{ cmd, out }]
  const [typing, setTyping] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setLines(SCRIPT);
      setDone(true);
      return;
    }
    let cancelled = false;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      for (const step of SCRIPT) {
        for (let i = 1; i <= step.cmd.length; i++) {
          if (cancelled) return;
          setTyping(step.cmd.slice(0, i));
          await wait(TYPE_MS);
        }
        await wait(OUT_PAUSE_MS);
        if (cancelled) return;
        setLines((prev) => [...prev, step]);
        setTyping("");
        await wait(LINE_PAUSE_MS);
      }
      if (!cancelled) setDone(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [active]);

  return { lines, typing, done };
}

export default function Contact() {
  const [seen, setSeen] = useState(false);
  const [copied, setCopied] = useState("");
  const { lines, typing, done } = useTerminal(seen);

  // Start the typing only once the section scrolls into view.
  useEffect(() => {
    const el = document.getElementById("contact");
    if (!el || !("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("Copied!");
    } catch {
      setCopied(profile.email);
    }
    setTimeout(() => setCopied(""), 2200);
  };

  return (
    <section id="contact" className="section">
      <div className="contact-card">
        <div className="contact-main">
          <span className="contact-status">
            <span className="status-dot" aria-hidden="true" />
            Available for remote roles &middot; full time, part time &amp; contract
          </span>
          <h2>Let's work together</h2>
          <p>
            Full time &middot; Part time &middot; Contract &middot; {profile.location} &middot; flexible with any time zone
          </p>
          <div className="contact-actions">
            <a className="btn-primary" href={`mailto:${profile.email}`}>
              Say hello
            </a>
            <button type="button" className="btn-ghost" onClick={copyEmail}>
              {copied || "Copy email"}
            </button>
            <a className="btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <p className="contact-email">{profile.email}</p>
        </div>

        <div className="terminal" aria-label="Terminal-style introduction">
          <div className="terminal-bar" aria-hidden="true">
            <span /> <span /> <span />
            <em>~/meet</em>
          </div>
          <div className="terminal-body">
            {lines.map((l) => (
              <div key={l.cmd}>
                <p className="t-cmd">
                  <b>$</b> {l.cmd}
                </p>
                <p className="t-out">{l.out}</p>
              </div>
            ))}
            {!done && (
              <p className="t-cmd">
                <b>$</b> {typing}
                <span className="t-cursor" aria-hidden="true" />
              </p>
            )}
            {done && (
              <p className="t-cmd">
                <b>$</b> <span className="t-cursor" aria-hidden="true" />
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

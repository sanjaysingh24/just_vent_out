"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./Guidelines.module.css";

import { Header } from "../HomePage/Header";

const notFor = [
  "Hate speech or harassment",
  "Abusive or unnecessarily offensive language",
  "Fake stories, false information, or misinformation",
  "Personal attacks towards individuals or communities",
  "Content intended to hurt, provoke, or spread negativity",
];

export default function GuidelinesPage() {
  const [visible, setVisible] = useState(new Set());
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll("[data-animate]").forEach((el) => {
      observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const isVisible = (id) => visible.has(id);
  const fade = (id) =>
    `${styles.fadeUp}${isVisible(id) ? ` ${styles.inView}` : ""}`;

  return (
    <div className={styles.page}>
      {/* ---------- Nav ---------- */}
      <Header />

      {/* ---------- Ambient background ---------- */}
      <div className={styles.blobLeft} aria-hidden="true" />
      <div className={styles.blobRight} aria-hidden="true" />

      <main className={styles.main}>
        {/* ---------- Eyebrow + Title ---------- */}
        <section
          id="gl-hero"
          data-animate
          className={`${styles.heroSection} ${fade("gl-hero")}`}
        >
          <p className={styles.eyebrow}>COMMUNITY GUIDELINES</p>
          <h1 className={styles.heroTitle}>
            The only thing{" "}
            <span className={`${styles.italicAccent}`}>
              we ask
            </span>{" "}
            is this.
          </h1>
        </section>

        {/* ---------- Opening narrative ---------- */}
        <section
          id="gl-intro"
          data-animate
          className={`${styles.textBlock} ${fade("gl-intro")}`}
        >
          <p>
            Just Vent Out is your space to vent, rant, write, overshare a
            little, or simply get something off your chest.
          </p>
        </section>

        {/* ---------- The "don't" list ---------- */}
        <section
          id="gl-rules"
          data-animate
          className={`${styles.rulesSection} ${fade("gl-rules")}`}
        >
          <p className={styles.rulesLabel}>Please don't use this space for:</p>
          <ul className={styles.rulesList}>
            {notFor.map((line) => (
              <li key={line} className={styles.ruleItem}>
                <span className={styles.ruleMark} aria-hidden="true">
                  ×
                </span>
                {line}
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Statement ---------- */}
        <section
          id="gl-statement"
          data-animate
          className={`${styles.statementSection} ${fade("gl-statement")}`}
        >
          <p className={styles.statement}>
            Not every opinion needs to be{" "}
            <span className={styles.italicAccent}>posted here.</span>
          </p>
        </section>

        {/* ---------- What this space is for ---------- */}
        <section
          id="gl-purpose"
          data-animate
          className={`${styles.textBlock} ${fade("gl-purpose")}`}
        >
          <p>
            This space is for the things that are difficult to say out loud.
            The things that sit quietly in your head and stay there longer
            than they should.
          </p>
        </section>

        {/* ---------- Moderation note ---------- */}
        <aside
          id="gl-note"
          data-animate
          className={`${styles.noteCard} ${fade("gl-note")}`}
        >
          <p>
            Every post is reviewed by our team. If a post doesn't follow
            these guidelines, we may remove it to keep this space safe and
            welcoming for everyone.
          </p>
        </aside>

        {/* ---------- Closing line ---------- */}
        <section
          id="gl-closing"
          data-animate
          className={`${styles.closingSection} ${fade("gl-closing")}`}
        >
          <p className={styles.closingLine}>
            Be honest. Be kind.
            <br className={styles.breakDesktop} /> And{" "}
            <span className={`${styles.italicAccent}`}>
              let it out.
            </span>
          </p>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className={styles.footer}>
        <p>Just Vent Out — a safe space for every emotion.</p>
      </footer>
    </div>
  );
}
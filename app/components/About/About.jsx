"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./about.module.css";

import { Header } from "../HomePage/Header";
import { Footer } from "../HomePage/Footer";

const ventTypes = [
  "A rant.",
  "A story.",
  "A random thought.",
  "A frustration.",
  "A memory that never left.",
  "Or something you've never told anyone before.",
];

export default function AboutPage() {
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
          id="ab-hero"
          data-animate
          className={`${styles.heroSection} ${fade("ab-hero")}`}
        >
          <p className={styles.eyebrow}>WHY WE BUILT THIS</p>
          <h1 className={styles.heroTitle}>
            The idea was{" "}
            <span className={`${styles.italicAccent} `}>
              pretty simple.
            </span>
          </h1>
        </section>

        {/* ---------- Opening narrative ---------- */}
        <section
          id="ab-intro"
          data-animate
          className={`${styles.textBlock} ${fade("ab-intro")}`}
        >
          <p>
            We noticed that a lot of people carry feelings they never say out
            loud. Sometimes because there isn't anyone to tell. Sometimes
            because some emotions are just hard to explain.
          </p>
        </section>

        {/* ---------- Stat callout ---------- */}
        <aside
          id="ab-stat"
          data-animate
          className={`${styles.statCard} ${fade("ab-stat")}`}
        >
          <p>
            According to the World Health Organization, around 1 in 6 people
            worldwide experience loneliness at some point in their lives.
          </p>
        </aside>

        {/* ---------- The question ---------- */}
        <section
          id="ab-question"
          data-animate
          className={`${styles.textBlock} ${fade("ab-question")}`}
        >
          <p>So we thought —</p>
          <p className={styles.question}>
            What if there was a small corner of the internet where people
            could simply let it out?
          </p>
        </section>

        {/* ---------- The list ---------- */}
        <ul
          id="ab-list"
          data-animate
          className={`${styles.ventList} ${fade("ab-list")}`}
        >
          {ventTypes.map((line) => (
            <li key={line} className={styles.ventItem}>
              <span className={styles.ventDash}>–</span>
              {line}
            </li>
          ))}
        </ul>

        {/* ---------- Statement ---------- */}
        <section
          id="ab-statement"
          data-animate
          className={`${styles.statementSection} ${fade("ab-statement")}`}
        >
          <p className={styles.statement}>
            Just Vent Out is{" "}
            <span className={styles.italicAccent}>that space.</span>
          </p>
        </section>

        {/* ---------- Anonymity ---------- */}
        <section
          id="ab-anon"
          data-animate
          className={`${styles.textBlock} ${fade("ab-anon")}`}
        >
          <p>
            You can post anonymously if you want privacy, or post with your
            name and slowly build your own little journal here.
          </p>
        </section>

        {/* ---------- Closing line ---------- */}
        <section
          id="ab-closing"
          data-animate
          className={`${styles.closingSection} ${fade("ab-closing")}`}
        >
          <p className={styles.closingLine}>
            Because sometimes saying it out loud doesn't solve everything.
            <br className={styles.breakDesktop} /> But it does make{" "}
            <span className={`${styles.italicAccent} `}>
              the weight a little lighter.
            </span>
          </p>
          <p className={styles.closingSub}>And sometimes, that's enough.</p>
        </section>

        {/* ---------- CTAs ---------- */}
        {/* <section className={styles.ctaRow}>
          <a href="/vent/new" className={styles.ctaPrimary}>
            Let it out
          </a>
          <a href="/read" className={styles.ctaSecondary}>
            Read &amp; Relate
          </a>
        </section> */}
      </main>

      {/* ---------- Footer ---------- */}
      <footer className={styles.footer}>
        <p>Just Vent Out — a safe space for every emotion.</p>
      </footer>
      {/* <Footer >
      </Footer> */}
    </div>
  );
}
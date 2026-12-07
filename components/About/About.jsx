
"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./about.module.css";

import { Header } from "../HomePage/Header";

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
      <Header />

      {/* Ambient background */}
      <div className={styles.blobLeft} aria-hidden="true" />
      <div className={styles.blobRight} aria-hidden="true" />

      <main className={styles.main}>

        {/* Hero */}
        <section
          id="ab-hero"
          data-animate
          className={`${styles.heroSection} ${fade("ab-hero")}`}
        >
          <p className={styles.eyebrow}>ABOUT JUST VENT OUT</p>

          <h1 className={styles.heroTitle}>
            About{" "}
            <span className={styles.italicAccent}>
              Just Vent Out
            </span>
          </h1>
        </section>

        {/* Personal Story */}
        <section
          id="ab-story"
          data-animate
          className={`${styles.textBlock} ${fade("ab-story")}`}
        >
          <p>
            When I was in school, I always wished there was a place where I
            could just <strong>share my day.</strong>
          </p>

          <p>Not necessarily with someone.</p>
          <p>Not necessarily for advice.</p>
          <p>Sometimes, I just wanted to write.</p>
        </section>

        {/* Emotional Connection */}
        <section
          id="ab-feelings"
          data-animate
          className={`${styles.textBlock} ${fade("ab-feelings")}`}
        >
          <p>
            On good days. On bad days. On those weird days when you don't even
            know what you're feeling — you just know that something feels heavy.
          </p>

          <p>But where do you put all of that?</p>
        </section>

        {/* The Problem */}
        <section
          id="ab-problem"
          data-animate
          className={`${styles.textBlock} ${fade("ab-problem")}`}
        >
          <p>
            Social media never really felt like the answer. Because the moment
            you share something there, comes the fear of being judged,
            misunderstood, questioned, or simply not understood at all.
          </p>
        </section>

        {/* Highlight */}
        <section
          id="ab-highlight"
          data-animate
          className={`${styles.statementSection} ${fade("ab-highlight")}`}
        >
          <p className={styles.statement}>
            <span className={styles.italicAccent}>
              I wanted a space where I could just be.
            </span>
          </p>
        </section>

        {/* Creation */}
        <section
          id="ab-created"
          data-animate
          className={`${styles.textBlock} ${fade("ab-created")}`}
        >
          <p>So I created one.</p>

          <p>
            <strong>Just Vent Out</strong> is a safe space for every emotion,
            every experience, and every little thing you've been wanting to
            put into words.
          </p>
        </section>

        {/* Digital Diary */}
        <section
          id="ab-diary"
          data-animate
          className={`${styles.statCard} ${fade("ab-diary")}`}
        >
          <p>
            Think of it as{" "}
            <strong>
              your digital diary — but one that doesn't judge you.
            </strong>
          </p>
        </section>

        {/* What You Can Share */}
        <section
          id="ab-share"
          data-animate
          className={`${styles.textBlock} ${fade("ab-share")}`}
        >
          <p>
            You can write about your day, rant about something that pissed you
            off, save a beautiful moment, talk about something you're feeling,
            or simply dump the 27 thoughts currently fighting for space in your
            head.
          </p>
        </section>

        {/* Anonymous Sharing */}
        <section
          id="ab-anonymous"
          data-animate
          className={`${styles.textBlock} ${fade("ab-anonymous")}`}
        >
          <p>And there's another side to it.</p>

          <p>
            Maybe you have a story that you want to{" "}
            <strong>let out</strong>, but you don't want your name attached to it.
          </p>

          <p>Maybe it's something you've never been able to say.</p>

          <p>
            Maybe it's a story you believe deserves to be heard — even if
            nobody knows it's yours.
          </p>
        </section>

        {/* Anonymous Highlight */}
        <section
          id="ab-anon-highlight"
          data-animate
          className={`${styles.statementSection} ${fade("ab-anon-highlight")}`}
        >
          <p className={styles.statement}>
            <span className={styles.italicAccent}>
              You can share it anonymously.
            </span>
          </p>
        </section>

        {/* Why Anonymous */}
        <section
          id="ab-why"
          data-animate
          className={`${styles.textBlock} ${fade("ab-why")}`}
        >
          <p>Because sometimes, you don't want attention.</p>
          <p>You just want to be heard.</p>
        </section>

        {/* Both Experiences */}
        <section
          id="ab-both"
          data-animate
          className={`${styles.textBlock} ${fade("ab-both")}`}
        >
          <p>
            So whether you want to build a little digital diary for yourself
            or leave a story somewhere in the world without leaving your name
            behind,{" "}
            <strong>Just Vent Out is here for both.</strong>
          </p>
        </section>

        {/* Emotional Statement */}
        <section
          id="ab-no-pressure"
          data-animate
          className={`${styles.ventList} ${fade("ab-no-pressure")}`}
        >
          <p>No perfect words.</p>
          <p>No perfect stories.</p>
          <p>No pretending that everything is fine.</p>
        </section>

        {/* Final Statement */}
        <section
          id="ab-final"
          data-animate
          className={`${styles.statementSection} ${fade("ab-final")}`}
        >
          <p className={styles.statement}>
            <span className={styles.italicAccent}>
              Just you, your thoughts, and a place to put them.
            </span>
          </p>
        </section>

        {/* Closing */}
        <section
          id="ab-closing"
          data-animate
          className={`${styles.closingSection} ${fade("ab-closing")}`}
        >
          <p className={styles.closingLine}>
            Because maybe sharing doesn't fix everything.
          </p>

          <p className={styles.closingLine}>
            <span className={styles.italicAccent}>
              But sometimes, it helps you breathe a little easier.
            </span>
          </p>
        </section>

      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Just Vent Out — a safe space for every emotion.</p>
      </footer>
    </div>
  );
}

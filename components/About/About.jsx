
"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./about.module.css";

export default function AboutPage() {
  const [visible, setVisible] = useState(new Set());
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible((prev) => {
              const next = new Set(prev);
              next.add(entry.target.id);
              return next;
            });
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

      {/* Ambient Background */}
      <div className={styles.blobLeft} aria-hidden="true" />
      <div className={styles.blobRight} aria-hidden="true" />

      <main className={styles.main}>

        {/* Hero */}
        <section
          id="ab-hero"
          data-animate
          className={`${styles.heroSection} ${fade("ab-hero")}`}
        >
          <p className={styles.eyebrow}>
            ABOUT JUST VENT OUT
          </p>

          <h1 className={styles.heroTitle}>
            About{" "}
            <span className={styles.italicAccent}>
              Just Vent Out
            </span>
          </h1>
        </section>

        {/* About Story */}
        <section
          id="ab-story"
          data-animate
          className={`${styles.textBlock} ${fade("ab-story")}`}
        >
          <p>
            When I was in school, I always wished there was a place
            where I could just <strong>share my day.</strong> Not
            necessarily with someone. Not necessarily for advice.
            Sometimes, I just wanted to write.
             On good days. On bad days. On those weird days when you
            don't even know what you're feeling — you just know that
            something feels heavy. But where do you put all of that?
              Social media never really felt like the answer. Because
            the moment you share something there, comes the fear of
            being judged, misunderstood, questioned, or simply not
            understood at all.
            I wanted a space where I could just be. A place where I
            could express myself without worrying about what someone
            might think.<br/>
            So I created one. <strong>Just Vent Out</strong> is a
            safe space for every emotion, every experience, and
            every little thing you've been wanting to put into words.
             Think of it as{" "}
            <strong>
              your digital diary — but one that doesn't judge you.
            </strong>{" "}
            You can write about your day, rant about something that
            pissed you off, save a beautiful moment, talk about
            something you're feeling, or simply dump the 27 thoughts
            currently fighting for space in your head.  And there's another side to it. Maybe you have a story
            that you want to let out, but you don't want your name
            attached to it. Maybe it's something you've never been
            able to say. Maybe it's a story you believe deserves to
            be heard — even if nobody knows it's yours. You can share it anonymously. Because sometimes, you
            don't want attention. You just want to be heard.<br/>
            So whether you want to build a little digital diary for
            yourself or leave a story somewhere in the world without
            leaving your name behind,{" "}
            <strong>Just Vent Out is here for both. </strong>
            No perfect words. No perfect stories. No pretending that
            everything is fine. Just you, your thoughts, and a place
            to put them.
          </p>

     
          
          
       

        

   
         

          
            
        
        </section>

        {/* Final Emotional Statement */}
        <section
          id="ab-final"
          data-animate
          className={`${styles.closingSection} ${fade("ab-final")}`}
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
        <p>
          Just Vent Out — a safe space for every emotion.
        </p>
      </footer>

    </div>
  );
}

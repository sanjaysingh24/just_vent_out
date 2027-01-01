
import Link from "next/link";
import styles from "./Blog.module.css";

const Page = () => {
  return (
    <main className={styles.page}>

      
      <section className={styles.content}>

        {/* Blog Illustration */}
        <div className={styles.illustration}>
          <div className={styles.illustrationBg} />

          <div className={styles.browser}>
            <div className={styles.browserHeader}>
              <span />
              <span />
              <span />
            </div>

            <div className={styles.browserBody}>
              <div className={styles.imagePlaceholder}>
                <div className={styles.imageCircles}>
                  <span />
                  <span />
                </div>
                <div className={styles.imageMountain} />
              </div>

              <div className={styles.imageLines}>
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className={styles.bottomLine} />
          </div>

          

          <div className={styles.decorations}>
            <span />
            <span />
            <span />
          </div>
        </div>

        {/* Heading */}
        <h1 className={styles.heading}>
          Blog <span className={styles.dash}>—</span>{" "}
          <span className={styles.highlight}>Coming Soon</span>
        </h1>

        <div className={styles.divider} />

        {/* Description */}
        <p className={styles.description}>
          We're currently working on something thoughtful for our blog —
          <br className={styles.desktopBreak} />
          new stories, ideas, and honest reflections are on the way.
        </p>

        {/* Buttons */}
        <div className={styles.actions}>
          <Link href="/" className={styles.primaryButton}>
            Back to Home
          </Link>

          
        </div>

        {/* Footer tagline */}
        <p className={styles.tagline}>
          JUST VENT OUT · A SPACE FOR HONEST EXPRESSION
        </p>

      </section>
    </main>
  );
};
export default Page;
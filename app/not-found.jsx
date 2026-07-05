import Link from "next/link";

export default function NotFound() {
  return (
    <>
      

      <div className="nf-wrap">
        <div className="nf-blob-1" />
        <div className="nf-blob-2" />

        <div className="nf-inner">
          <div className="nf-number">4<span>0</span>4</div>

          <h1 className="nf-title">
            This page got <em>lost</em> in thought
          </h1>

          <div className="nf-divider" />

          <p className="nf-sub">
            The page you're looking for has wandered off — maybe it needed some quiet time.
            Let's get you back somewhere familiar.
          </p>

          <div className="nf-actions">
            <Link href="/" className="nf-btn-primary">Back to Home</Link>
            <Link href="/#posts" className="nf-btn-ghost">Read Stories</Link>
          </div>

          <p className="nf-footer-note">Just Vent Out · A space for honest expression</p>
        </div>
      </div>
    </>
  );
}
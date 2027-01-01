
import Link from "next/link";
import {getExcerpt} from "../../utils/getExcerpt"
export const Post = ({ posts }) => {
  return (
    <section className="posts-section" id="posts">
      <div id="posts-header" data-animate className="fade-up in-view">
        <p className="section-label">From the community</p>
        <h2 className="section-title">
          A place where your words belong
        </h2>
      </div>

      <div className="posts-grid" id="posts-grid">
        {posts.map((post) => {
          const authorName = post.user?.name;

          return (
            <article
              key={post.id}
              className="post-card in-view"
              style={{ "--accent-color": post.color }}
            >
              <h3 className="post-title">{post.title}</h3>

              <p className="post-author">
                {authorName || "Anonymous"}
              </p>

              <p className="post-excerpt">
                {getExcerpt(post.content, 40)}
              </p>

              <Link
                href={`/read/${post.id}`}
                className="post-read-more"
              >
                Read more →
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
};




"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";

import { getPostById } from "../../../services/post";
import styles from "./PostDetail.module.css";
import {Header} from "../../../components/HomePage/Header"
const staticComments = [
  {
    id: 1,
    name: "Anonymous",
    content:
      "Sometimes all we need is someone who listens without judging us. I can really relate to this.",
    date: "2 hours ago",
    replies: [
      {
        id: 11,
        name: "Sanjay",
        content:
          "Absolutely. Being heard can make a huge difference.",
        date: "1 hour ago",
      },
    ],
  },
  {
    id: 2,
    name: "Priya",
    content:
      "Thank you for sharing this. I hope things get better for you. Sending positive thoughts!",
    date: "Yesterday",
    replies: [],
  },
  {
    id: 3,
    name: "Anonymous",
    content:
      "You are not alone in feeling this way. Keep going, one day at a time.",
    date: "Yesterday",
    replies: [],
  },
];

export default function PostDetail() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchPost = async () => {
      try {
        setLoading(true);

        const data = await getPostById(id);
        setPost(data);
      } catch (error) {
        console.error(error);
        toast.error("Unable to load this post.");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className={styles.postDetailLoading}>
        <div className="loading-logo">
          Just <em>Vent</em> Out
        </div>

        <div className="loading-line" />

        <div className="ink-dots">
          <div className="ink-dot" />
          <div className="ink-dot" />
          <div className="ink-dot" />
        </div>

        <p className="loading-text">
          Finding the right words…
        </p>
      </div>
    );
  }

  if (!post) {
    return (
      <main className={styles.postNotFound}>
        <h1>Story not found</h1>
        <Link href="/read">Back to community</Link>
      </main>
    );
  }

  return (
    <main className={styles.postDetailPage}>
      <div className={styles.postDetailContainer}>

        <Link href="/read" className={styles.backLink}>
          ← Back to community
        </Link>

        {/* POST DETAILS */}

        <article className={styles.detailStory}>

          <p className={styles.detailEyebrow}>
            A STORY FROM THE COMMUNITY
          </p>

          <h1 className={styles.detailTitle}>
            {post.title}
          </h1>

          <div className={styles.detailAuthor}>

            <div className={styles.detailAvatar}>
              {post.user?.name
                ? post.user.name.charAt(0).toUpperCase()
                : "A"}
            </div>

            <div>
              <strong>
                {post.user?.name || "Anonymous"}
              </strong>

              <span>Shared with the community</span>
            </div>

          </div>

          <div className={styles.detailDivider} />

          <div className={styles.detailContent}>
            {post.content}
          </div>

          <div className={styles.storyFooter}>
            <span>Thank you for sharing your story.</span>
            <span>♡ Just Vent Out</span>
          </div>

        </article>

        {/* STATIC COMMENT SECTION */}

        <section className={styles.discussionSection}>

          <div className={styles.discussionHeading}>
            <p className={styles.detailEyebrow}>
              COMMUNITY VOICES
            </p>

            <h2>A little conversation</h2>

            <p>
              Sometimes a few kind words can make someone's day.
            </p>
          </div>

          {/* STATIC COMMENT INPUT */}

          <div className={styles.commentForm}>

            <div className={styles.commentFormHeader}>
              <strong>Leave a thought</strong>
              <span>Be kind, always ♡</span>
            </div>

            <textarea
              placeholder="Write something kind, thoughtful or encouraging..."
              maxLength={2000}
              disabled
            />

            <div className={styles.commentFormFooter}>
              <span>0/2000</span>

              <button type="button" disabled>
                Post comment →
              </button>
            </div>

            <p className={styles.commentComingSoon}>
              Community conversations are coming soon.
            </p>

          </div>

          {/* STATIC COMMENTS */}

          <div className={styles.commentsList}>

            <h3>Community conversation</h3>

            {staticComments.map((comment) => (
              <div
                className={styles.commentItem}
                key={comment.id}
              >

                <div className={styles.commentAvatar}>
                  {comment.name.charAt(0).toUpperCase()}
                </div>

                <div className={styles.commentBody}>

                  <div className={styles.commentMeta}>
                    <strong>{comment.name}</strong>
                    <span>{comment.date}</span>
                  </div>

                  <p className={styles.commentContent}>
                    {comment.content}
                  </p>

                  <button
                    className={styles.replyBtn}
                    type="button"
                    disabled
                  >
                    ↳ Reply
                  </button>

                  {/* STATIC REPLIES */}

                  {comment.replies.length > 0 && (
                    <div className={styles.nestedComments}>

                      {comment.replies.map((reply) => (
                        <div
                          className={styles.commentItem}
                          key={reply.id}
                        >

                          <div className={styles.commentAvatar}>
                            {reply.name.charAt(0).toUpperCase()}
                          </div>

                          <div className={styles.commentBody}>

                            <div className={styles.commentMeta}>
                              <strong>{reply.name}</strong>
                              <span>{reply.date}</span>
                            </div>

                            <p className={styles.commentContent}>
                              {reply.content}
                            </p>

                          </div>

                        </div>
                      ))}

                    </div>
                  )}

                </div>

              </div>
            ))}

          </div>

        </section>

      </div>
    </main>
  );
}

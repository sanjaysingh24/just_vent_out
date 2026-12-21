
"use client";

import { useState, useRef, useEffect } from "react";

import { Header } from "../../components/HomePage/Header";
import { Footer } from "../../components/HomePage/Footer";
import { Post } from "../../components/HomePage/Post";
import { Search } from "../../components/Searchbar/Searchbar";
import { getPosts } from "../../services/post";

const PAGE_SIZE = 8;
const DEBOUNCE_DELAY = 450;

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    totalPosts: 0,
    totalPages: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState(null);

  const observerRef = useRef(null);

  // 1. Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmedSearch = searchQuery.trim();

      setDebouncedSearch(trimmedSearch);
      setPage(1);
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // 2. Fetch posts from Supabase
  useEffect(() => {
    let ignore = false;

    const retrievePosts = async () => {
      try {
        setIsFetching(true);
        setError(null);

        const result = await getPosts({
          page,
          pageSize: PAGE_SIZE,
          search: debouncedSearch,
        });

        if (ignore) return;

        setPosts(result.posts);

        setPagination({
          totalPosts: result.totalPosts,
          totalPages: result.totalPages,
        });

      } catch (error) {
        if (ignore) return;

        console.error("Failed to retrieve posts:", error);
        setError(error);

      } finally {
        if (!ignore) {
          setIsFetching(false);
          setIsLoading(false);
        }
      }
    };

    retrievePosts();

    return () => {
      ignore = true;
    };
  }, [page, debouncedSearch]);

  // 3. Search handler
  const handleSearch = (value) => {
    setSearchQuery(value);
  };

  // 4. Pagination handlers
  const handlePrevious = () => {
    setPage((prev) => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setPage((prev) =>
      Math.min(pagination.totalPages, prev + 1)
    );
  };

  // 5. Intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.12 }
    );

    observerRef.current = observer;

    document.querySelectorAll("[data-animate]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [posts]);

  const isSearching =
    searchQuery.trim() !== debouncedSearch || isFetching;

  return (
    <>
      <Header />

      <div className="quote-band">
        <p className="quote-text">
          "The colors like poets write down it — lower our heads,
          and looking forward to the future."
        </p>
        <span className="quote-attr">— Just Vent Out</span>
      </div>

      {/* Search */}
      <Search onSearch={handleSearch} />

      {/* Posts */}
      {isLoading ? (
        <div className="posts-loading">
          Finding the right words…
        </div>
      ) : error && posts.length === 0 ? (
        <div className="posts-error">
          Unable to load posts. Please try again.
        </div>
      ) : (
        <>
          <div
            className={`posts-results ${
              isSearching ? "posts-results-loading" : ""
            }`}
            aria-busy={isSearching}
          >
            {isSearching && (
              <div className="search-loading-indicator">
                Finding stories...
              </div>
            )}

            {posts.length > 0 ? (
              <Post posts={posts} />
            ) : (
              !isSearching && (
                <div className="posts-empty">
                  <h3>No stories found</h3>
                  <p>
                    Try searching with a different keyword.
                  </p>
                </div>
              )
            )}
          </div>

          {/* Pagination */}
          {pagination.totalPosts > 0 && (
            <div className="pagination-container">

              <p className="pagination-info">
                Showing {posts.length} of {pagination.totalPosts} posts
              </p>

              <div className="pagination-controls">

                <button
                  onClick={handlePrevious}
                  disabled={page === 1 || isFetching}
                  className="pagination-btn"
                >
                  ← Previous
                </button>

                <span className="pagination-page">
                  Page {page} of {pagination.totalPages}
                </span>

                <button
                  onClick={handleNext}
                  disabled={
                    page >= pagination.totalPages || isFetching
                  }
                  className="pagination-btn"
                >
                  Next →
                </button>

              </div>
            </div>
          )}
        </>
      )}

      <Footer />
    </>
  );
}

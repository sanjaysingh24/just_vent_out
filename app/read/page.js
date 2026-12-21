"use client";

import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { Header } from "../../components/HomePage/Header";
import { Footer } from "../../components/HomePage/Footer";
import { Guidelines } from "../../components/HomePage/Guidelines";
import { Post } from "../../components/HomePage/Post";
import { getPosts } from "../../services/post";



import { Search } from "../../components/Searchbar/Searchbar";


export default function Hero() {

  const [scrollY, setScrollY] = useState(0);
  const [visible, setVisible] = useState(new Set());
   const [isVentOpen, setIsVentOpen] = useState(false);
   const [searchQuery, setSearchQuery] = useState("");
   const [posts, setPosts] = useState([]);
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState(null);
  const observerRef = useRef(null);

const filteredPosts = posts.filter((post) => {
  const query = searchQuery.toLowerCase().trim();

  return (
    post.title?.toLowerCase().includes(query) ||
    post.content?.toLowerCase().includes(query)
  );
});
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
  
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  
  }, []);
// Open the vent popup once per browser session
useEffect(() => {
  try {
    if (!sessionStorage.getItem("ventModalSeen")) {
      setIsVentOpen(true);
      sessionStorage.setItem("ventModalSeen", "true");
    }
  } catch (e) {
    // sessionStorage unavailable (private mode, blocked): skip auto-open
  }
}, []);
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

  //  const posts = useSelector((state) => state.global.posts);
  const guidelines = useSelector((state) => state.global.guidelines);
useEffect(() => {
  const retrievePosts = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await getPosts();
      console.log(data);
      setPosts(data || []);
    } catch (error) {
      console.error("Failed to retrieve posts:", error);
      setError(error);
    } finally {
      setIsLoading(false);
    }
  };

  retrievePosts();
}, []);

  return (
    <>


      {/* NAV */}
      <Header></Header>

      {/* HERO */}
       
    

      {/* QUOTE BAND */}
      <div className="quote-band">
        <p className="quote-text">
          "The colors like poets write down it — lower our heads, and looking forward to the future."
        </p>
        <span className="quote-attr">— Just Vent Out</span>
      </div>

      {/* POSTS */}
      <Search onSearch={setSearchQuery} />

      <Post isVisible={isVisible} posts={filteredPosts}></Post>
      
      <Footer></Footer>
   
    </>
  );
}
"use client";

import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { Header } from "../../components/HomePage/Header";
import { Footer } from "../../components/HomePage/Footer";
import { Guidelines } from "../../components/HomePage/Guidelines";
import { Post } from "../../components/HomePage/Post";



import { Search } from "../../components/Searchbar/Searchbar";


export default function Hero() {

  const [scrollY, setScrollY] = useState(0);
  const [visible, setVisible] = useState(new Set());
   const [isVentOpen, setIsVentOpen] = useState(false);
  const observerRef = useRef(null);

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

   const posts = useSelector((state) => state.global.posts);
  const guidelines = useSelector((state) => state.global.guidelines);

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
      <Search></Search>

      <Post isVisible={isVisible} posts={posts}></Post>
      
      <Footer></Footer>
   
    </>
  );
}
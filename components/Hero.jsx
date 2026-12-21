"use client";

import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { Header } from "./HomePage/Header";
import { Footer } from "./HomePage/Footer";
import { Cta } from "./HomePage/Cta";
import {toast} from "sonner"
import { Guidelines } from "./HomePage/Guidelines";
import { Post } from "./HomePage/Post";
import { Search } from "./Searchbar/Searchbar";
import { VentModal } from "./modal/Ventmodal";
import {createPost} from "../services/post"
import {addUser} from "../services/users"
import Link from "next/link";
import {setLocalStorage,getLocalStorage} from "../utils/storage"

export default function Hero() {
const[isLoading,setIsLoading]=useState(false)
  const [scrollY, setScrollY] = useState(0);
  const [visible, setVisible] = useState(new Set());
  const [hasSavedIdentity, setHasSavedIdentity] = useState(false);
   const [isVentOpen, setIsVentOpen] = useState(false);
  const observerRef = useRef(null);
useEffect(() => {
  const name = getLocalStorage("un");
  const email = getLocalStorage("ue");

  if (name && email) {
    setHasSavedIdentity(true);
  }
}, []);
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
const handleVentSubmit = async (vent) => {
  setIsLoading(true);

  try {
    if (vent.postAs === "anonymous") {
      await createPost(vent);
    } else if (vent.postAs === "name") {
      // Get existing user or create a new one
      const user = await addUser(vent.email, vent.name);
      setLocalStorage("un", user.name);
      setLocalStorage("ue",user.email) // Store user in local storage
      // Create post with user's UUID
      setHasSavedIdentity(true);
      await createPost({
        ...vent,
        user_id: user.id,
      });
    }

    setIsVentOpen(false);
    toast.success("Your post has been published successfully!");

  } catch (error) {
    console.error(error);
    toast.error("Something went wrong while creating your post.");
  } finally {
    setIsLoading(false);
  }
};
  const isVisible = (id) => visible.has(id);

   const posts = useSelector((state) => state.global.posts);
  const guidelines = useSelector((state) => state.global.guidelines);

  return (
    <>


      {/* NAV */}
      <Header></Header>

      {/* HERO */}
       
      <section className="hero">
        <div className="hero-bg-blob blob-1" />
        <div className="hero-bg-blob blob-2" />
        <div className="hero-bg-blob blob-3" />
        <div className="hero-inner">
          <span className="hero-eyebrow"> A safe space for every emotion</span>
          <h1 className="hero-title">
            Say what you've
            <br />
            been <em className="hero-oval">holding in</em>
          </h1>
           
          <p className="hero-sub ">
            {/* Just Vent Out is where raw feelings become real words. No performance, no filter —
            just you and the page, finally meeting. */}
            Write it. Leave it here. Breathe a little easier
          </p>
          <div className="hero-actions">
            <Link href="/read" className="btn-primary">
              Read & Relate
            </Link>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setIsVentOpen(true)}
            >
              Let it out
            </button>
          </div>
        </div>

      </section>

      {/* QUOTE BAND */}
      

      {/* POSTS */}
    
      {/* ABOUT */}
      <section className="about-strip" id="about">
        <div
          id="about-text"
          data-animate
          className={`fade-up${isVisible("about-text") ? " in-view" : ""}`}
        >
          <p className="about-label">About Just Vent Out</p>
          <h2 className="about-title">
            A place built for <em>real</em> people feeling <em>real</em> things
          </h2>
          <p className="about-body">
            Just Vent Out was born from the idea that everyone deserves a soft place to land.
            Here, emotions are not edited before they're shared. Whether it's grief, joy, confusion,
            or something without a name yet — this community holds it.
          </p>
          <div className="about-stats">
            <div>
              <div className="stat-num">12K+</div>
              <div className="stat-label">Stories shared</div>
            </div>
            <div>
              <div className="stat-num">6K+</div>
              <div className="stat-label">Voices heard</div>
            </div>
            <div>
              <div className="stat-num">40+</div>
              <div className="stat-label">Topics covered</div>
            </div>
          </div>
        </div>
        <div className="about-visual">
          <div className="about-ring">
            <div className="about-ring-inner">
              <p className="about-quote-inside">
                "You are allowed to feel everything."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GUIDELINES */}
      <Guidelines isVisible={isVisible} guidelines={guidelines}></Guidelines>

      {/* CTA */}

      <section className="cta-section">
        <div
          id="cta-block"
          data-animate
          className={`fade-up${isVisible("cta-block") ? " in-view" : ""}`}
        >
          <h2 className="cta-title">
            Ready to <em>let it out?</em>
          </h2>
          <p className="cta-sub">
            {/* No audience. No approval needed. Just you, finally honest with the page. */}
          </p>
            <button
              type="button"
              className="nav-cta cursor-pointer"
              onClick={() => setIsVentOpen(true)}
            >
            Start Writing
            </button>
    
        </div>
      </section>
      {/* FOOTER */}
      <Footer></Footer>
      <VentModal
      isLoading={isLoading}
        isOpen={isVentOpen}
        onClose={() => setIsVentOpen(false)}
        onSubmit={handleVentSubmit}
         hasSavedIdentity={hasSavedIdentity}
      />
    </>
  );
}

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { VentModal } from "../modal/Ventmodal";
import { createPost } from "../../services/post";
import { toast } from "sonner";
import styles from "./Header.module.css";
import { addUser } from "../../services/users";
import { getLocalStorage,setLocalStorage } from "../../utils/storage";

export const Header = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVentOpen, setIsVentOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
const [hasSavedIdentity, setHasSavedIdentity] = useState(false);
  // Handle navbar scroll effect
  useEffect(() => {
    const name = getLocalStorage("un");
    const email = getLocalStorage("ue");
  
    if (name && email) {
      setHasSavedIdentity(true);
    }
  }, []);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (!isMenuOpen) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Open Vent Modal
  const openVentModal = () => {
    closeMenu();
    setIsVentOpen(true);
  };

  // Create post
const handleVentSubmit = async (vent) => {
  setIsLoading(true);

  try {
    if (vent.postAs === "anonymous") {
      await createPost(vent);
    } else if (vent.postAs === "name") {
      // Get existing user or create a new one
      const user = await addUser(vent.email, vent.name);
 setLocalStorage("un", user.name);
      setLocalStorage("ue",user.email)
      setHasSavedIdentity(true);
      // Create post with user's UUID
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

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Read", href: "/read" },
    { label: "About", href: "/about" },
    { label: "Guidelines", href: "/guidelines" },
  ];

  return (
    <>
      <nav
        className={`${styles.navbar} ${
          scrollY > 40 ? styles.scrolled : ""
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          className={styles.logo}
          onClick={closeMenu}
        >
          <Image
            loading="eager"
            width={100}
            height={44}
            src="/main-logo.png"
            alt="Just Vent Out"
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className={styles.desktopLinks}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <button
          type="button"
          className={styles.desktopCta}
          onClick={openVentModal}
        >
          Start Venting
        </button>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className={`${styles.menuToggle} ${
            isMenuOpen ? styles.menuActive : ""
          }`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
          <span />
        </button>

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          className={`${styles.mobileMenu} ${
            isMenuOpen ? styles.mobileMenuOpen : ""
          }`}
          aria-hidden={!isMenuOpen}
          inert={!isMenuOpen}
        >
          <ul className={styles.mobileLinks}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={closeMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className={styles.mobileCta}
            onClick={openVentModal}
          >
            Start Venting
          </button>
        </div>
      </nav>

      {/* Vent Modal */}
      <VentModal
        isOpen={isVentOpen}
        onClose={() => setIsVentOpen(false)}
        onSubmit={handleVentSubmit}
        isLoading={isLoading}
        hasSavedIdentity={hasSavedIdentity}
      />
    </>
  );
};

"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./VentModal.module.css";

const COPY = {
  en: {
    title: "Let it out",
    subtitle: "Write it. Leave it here. Breathe a little easier.",
    placeholder: "What's on your mind?",
    postAsLabel: "Post as",
    anonymous: "Anonymous",
    withName: "With your name",
    namePlaceholder: "Your name",
    emailPlaceholder: "Your email",
    titlePlaceholder:"Title",
    cancel: "Cancel",
    submit: "Post it",
    charLabel: "characters",
  },
  hi: {
    title: "Let it out",
    subtitle: "लिखिए। यहाँ छोड़ दीजिए। थोड़ा हल्का महसूस कीजिए।",
    placeholder: "आपके मन में क्या चल रहा है?",
    postAsLabel: "किस रूप में पोस्ट करें",
    anonymous: "अज्ञात रूप से",
    withName: "अपने नाम से",
    namePlaceholder: "आपका नाम",
    emailPlaceholder: "आपका ईमेल",
    titlePlaceholder:"शीर्षक",
    cancel: "रद्द करें",
    submit: "पोस्ट करें",
    charLabel: "अक्षर",
  },
};

export function VentModal({ isOpen, onClose, onSubmit }) {
  const [formdata,setFormdata] = useState({
    language: "en",
    content: "",
    postAs: "anonymous",
    name: "",
    email: "",
    title:"",
  })

  const [error, setError] = useState("");

  
  const textareaRef = useRef(null);
  const t = COPY[formdata.language];

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => textareaRef.current?.focus(), 50);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetAndClose = () => {
   setFormdata({
    language: "en",
    content: "",
    postAs: "anonymous",
    name: "",
    email: "",
    title:"",

   })
    setError("");
 
    onClose?.();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) resetAndClose();
  };

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = () => {
    if (!formdata.content.trim()) {
      setError(formdata.language === "hi" ? "कृपया कुछ लिखें।" : "Please write something first.");
      return;
    }

    if (formdata.postAs === "name") {
      if (!formdata.name.trim()) {
        setError(formdata.language === "hi" ? "कृपया अपना नाम दर्ज करें।" : "Please enter your name.");
        return;
      }
      if (!isValidEmail(formdata.email)) {
        setError(formdata.language === "hi" ? "कृपया एक मान्य ईमेल दर्ज करें।" : "Please enter a valid email.");
        return;
      }
    }

    setError("");

    onSubmit?.({
      content: formdata.content.trim(),
      language: formdata.language,
      postAs: formdata.postAs,
      name: formdata.postAs === "name" ? formdata.name.trim() : null,
      email: formdata.postAs === "name" ? formdata.email.trim() : null,
    });

    resetAndClose();
  };

  return (
    <div
      className={styles.overlay}
      onClick={handleOverlayClick}
      role="presentation"
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="vent-modal-title"
      >
        <div className={styles.header}>
          <div>
            <h2 id="vent-modal-title" className={styles.title}>
              {t.title}
            </h2>
            <p className={styles.subtitle}>{t.subtitle}</p>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={resetAndClose}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Language toggle */}
        <div className={styles.langToggle} role="tablist" aria-label="Language">
          <button
            type="button"
            role="tab"
            aria-selected={formdata.language === "en"}
            className={`${styles.langBtn} ${formdata.language === "en" ? styles.langBtnActive : ""}`}
            onClick={() => setFormdata({...formdata, language: "en"})}
          >
            English
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={formdata.language === "hi"}
            className={`${styles.langBtn} ${formdata.language === "hi" ? styles.langBtnActive : ""}`}
            onClick={() => setFormdata({...formdata, language: "hi"})}
          >
            हिंदी
          </button>
        </div>
 <div className={`${styles.titleFields }`}>
              <input
               ref={textareaRef}
                type="text"
                className={`${styles.input} w-full`}
                placeholder={t.titlePlaceholder}
                value={formdata.name}
                onChange={(e) => setFormdata({...formdata, name: e.target.value})}
              />
            
            </div>
        {/* Textarea */}
        <textarea
         
          className={styles.textarea}
          value={formdata.content}
          onChange={(e) => setFormdata({...formdata, content: e.target.value})}
          placeholder={t.placeholder}
          rows={7}
          maxLength={3000}
        />
        <div className={styles.charCount}>
          {formdata.content.length} / 3000 {t.charLabel}
        </div>

        {/* Post as */}
        <div className={styles.identitySection}>
          <p className={styles.identityLabel}>{t.postAsLabel}</p>
          <div className={styles.identityOptions}>
            <button
              type="button"
              className={`${styles.identityCard} ${formdata.postAs === "anonymous" ? styles.identityCardActive : ""}`}
              onClick={()=>setFormdata({...formdata,postAs:"anonymous"})}
            >
              <span className={styles.identityDot} aria-hidden="true" />
              {t.anonymous}
            </button>
            <button
              type="button"
              className={`${styles.identityCard} ${formdata.postAs === "name" ? styles.identityCardActive : ""}`}
              onClick={() => setFormdata({...formdata, postAs: "name"})}
            >
              <span className={styles.identityDot} aria-hidden="true" />
              {t.withName}
            </button>
          </div>

          {formdata.postAs === "name" && (
            <div className={styles.identityFields}>
              <input
                type="text"
                className={styles.input}
                placeholder={t.namePlaceholder}
                value={formdata.name}
                onChange={(e)=>setFormdata({...formdata,name:e.target.value})}
              />
              <input
                type="email"
                className={styles.input}
                placeholder={t.emailPlaceholder}

                value={formdata.email}
                onChange={(e) => setFormdata({...formdata, email: e.target.value})}
              />
            </div>
          )}
        </div>

        {error && <p className={styles.errorText}>{error}</p>}

        {/* Actions */}
        <div className={styles.actions}>
          <button type="button" className={styles.cancelBtn} onClick={resetAndClose}>
            {t.cancel}
          </button>
          <button type="button" className={styles.submitBtn} onClick={handleSubmit}>
            {t.submit}
          </button>
        </div>
      </div>
    </div>
  );
}
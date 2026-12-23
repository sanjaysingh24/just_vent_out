"use client";

import { useState, useEffect, useRef,useCallback } from "react";
import styles from "./VentModal.module.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { getLocalStorage } from "../../utils/storage";
import { postSchema } from "../../utils/validations/postvalidation";
const CLOSE_DURATION = 400;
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
    titlePlaceholder: "Title",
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
    titlePlaceholder: "शीर्षक",
    cancel: "रद्द करें",
    submit: "पोस्ट करें",
    charLabel: "अक्षर",
  },
};

export function VentModal({ isOpen, onClose, onSubmit,isLoading,hasSavedIdentity }) {

  const { register, handleSubmit, watch, setValue, reset,setFocus, formState: { errors }, } = useForm({
    resolver: yupResolver(postSchema)
    ,
    defaultValues: {
      title: "",
      content: "",
      language: "en",
      postAs: "anonymous",
      name: "",
      email: "",
    },
  })

  // ADDED: closing state + delayed close (must be after useForm because it uses reset)
  const [isClosing, setIsClosing] = useState(false);
  const closeTimer = useRef(null);
  const requestClose = useCallback(() => {
    if (closeTimer.current) return; // ignore repeat clicks while closing
    setIsClosing(true);
    closeTimer.current = setTimeout(() => {
      reset();
      onClose?.();
      setIsClosing(false);
      closeTimer.current = null;
    }, CLOSE_DURATION);
  }, [reset, onClose]);

  const language = watch("language");
  const postAs = watch("postAs");

  const t = COPY[language];
useEffect(() => {
  if (!isOpen) return;

  if (hasSavedIdentity) {
    const name = getLocalStorage("un");
    const email = getLocalStorage("ue");

    if (name && email) {
      setValue("postAs", "name");
      setValue("name", name);
      setValue("email", email);
    }
  } else {
    setValue("postAs", "anonymous");
  }
}, [isOpen, hasSavedIdentity, setValue]);
  // useEffect(() => {
  //   if (!isOpen) return;

  //   const handleKey = (e) => {
  //     if (e.key === "Escape") requestClose(); // CHANGED: was onClose?.()
  //   };
  //   document.addEventListener("keydown", handleKey);
  //   document.body.style.overflow = "hidden";

  //     const focusTimer = setTimeout(() => {
  //   setFocus("title");
  // }, 50);

  //   return () => {
  //     document.removeEventListener("keydown", handleKey);
  //     document.body.style.overflow = "";
  //     clearTimeout(focusTimer);
  //   };
  // }, [isOpen, requestClose, setFocus]); // CHANGED: onClose -> requestClose

  // ADDED: clear the close timer on unmount
  useEffect(() => {
    return () => clearTimeout(closeTimer.current);
  }, []);

  if (!isOpen) return null;



  const resetAndClose = () => requestClose(); // CHANGED: now plays the closing animation

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) resetAndClose();
  };

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const formSubmit = (data) => {
    
    onSubmit?.(data);

  };

  return (
    <div
      className={`${styles.overlay} ${isClosing ? styles.overlayClosing : ""}`}
      onClick={handleOverlayClick}
      role="presentation"
    >
      <div
        className={` ${styles.modal} modal ${isClosing ? styles.modalClosing : ""}`}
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
            aria-selected={language === "en"}
            className={`${styles.langBtn} ${language === "en" ? styles.langBtnActive : ""}`}
            onClick={() => setValue("language", "en")}
          >
            English
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={language === "hi"}
            className={`${styles.langBtn} ${language === "hi" ? styles.langBtnActive : ""}`}
            onClick={() => setValue("language", "hi")}
          >
            हिंदी
          </button>
        </div>
        <form onSubmit={handleSubmit(formSubmit)}>

          <div className={`${styles.titleFields}`}>
            <input
            
              type="text"
              className={`${styles.input} w-full`}
              placeholder={t.titlePlaceholder}
              {...register("title")}

            />
            {errors.title && (
              <p className={styles.errorText}>
                {errors.title.message}
              </p>)}
          </div>
          {/* Textarea */}
          <textarea

            className={styles.textarea}




            placeholder={t.placeholder}
            rows={7}
            maxLength={3000}
            {...register("content")}
          />
          <div className={styles.charCount}>
            {watch("content")?.length || 0} / 3000 {t.charLabel}
          </div>
          {errors.content && (
            <p className={styles.errorText}>
              {errors.content.message}
            </p>
          )}


          {/* Post as */}
          <div className={styles.identitySection}>
            <p className={styles.identityLabel}>{t.postAsLabel}</p>
            <div className={styles.identityOptions}>
              <button
                type="button"
                className={`${styles.identityCard} ${postAs === "anonymous" ? styles.identityCardActive : ""}`}
                onClick={() => setValue("postAs", "anonymous")}
              >
                <span className={styles.identityDot} aria-hidden="true" />
                {t.anonymous}
              </button>
              <button
  type="button"
  className={`${styles.identityCard} ${
    postAs === "name" ? styles.identityCardActive : ""
  }`}
  onClick={() => setValue("postAs", "name")}
>
  <span className={styles.identityDot} aria-hidden="true" />
  {t.withName}
</button>
            </div>

            {postAs === "name" && (
              <div className={styles.identityFields}>
                <input
                  type="text"
                  className={styles.input}
                  placeholder={t.namePlaceholder}

                  {...register("name")}
                />
                {errors.name && (
                  <p className={styles.errorText}>
                    {errors.name.message}
                  </p>
                )}

                <input
                  type="email"
                  className={styles.input}
                  placeholder={t.emailPlaceholder}

                  {...register("email")}
                />
                {errors.email && (
                  <p className={styles.errorText}>
                    {errors.email.message}
                  </p>
                )}
              </div>
            )}
          </div>




          {/* Actions */}
          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={resetAndClose}>
              {t.cancel}
            </button>
          <button
  type="submit"
  className={styles.submitBtn}
  disabled={isLoading}
>
  {isLoading ? (
    <>
      <span className={styles.spinner}></span>
      Publishing...
    </>
  ) : (
    t.submit
  )}
</button>
          </div>
        </form>

      </div>
    </div>
  );
}
"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./VentModal.module.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { postSchema } from "../../utils/validations/postvalidation";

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

export function VentModal({ isOpen, onClose, onSubmit }) {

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





  
  const language = watch("language");
  const postAs = watch("postAs");

  const t = COPY[language];

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

      const focusTimer = setTimeout(() => {
    setFocus("title");
  }, 50);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      clearTimeout(focusTimer);
    };
  }, [isOpen, onClose,setFocus]);

  if (!isOpen) return null;



  const resetAndClose = () => {
    reset();
    onClose?.();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) resetAndClose();
  };

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const formSubmit = (data) => {
    console.log("Form submitted:", data);
    // onSubmit?.({
    //   content: formdata.content.trim(),
    //   language: formdata.language,
    //   postAs: formdata.postAs,
    //   name: formdata.postAs === "name" ? formdata.name.trim() : null,
    //   email: formdata.postAs === "name" ? formdata.email.trim() : null,
    // });

    reset();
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
                className={`${styles.identityCard} ${postAs === "name" ? styles.identityCardActive : ""}`}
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
            <button type="submit" className={styles.submitBtn} >
              {t.submit}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import en from "@/lib/i18n/en";
import ur from "@/lib/i18n/ur";

// Language state for the whole app.
//  - The choice ("en" or "ur") is saved in localStorage so it survives a refresh.
//  - It sets <html lang dir>, so Urdu automatically flips the layout to right-to-left.
//  - useLanguage() gives components the text dictionary `t` (t.nav.login, t.hero.title ...).

const STORAGE_KEY = "tameerradar-lang";
const DICTIONARIES = { en, ur };

const LanguageContext = createContext(null);

// --- tiny store so React can read localStorage safely (no hydration mismatch) ---
const listeners = new Set();

function subscribe(callback) {
  listeners.add(callback);
  window.addEventListener("storage", callback); // other tabs
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "ur" ? "ur" : "en";
  } catch {
    return "en"; // storage blocked (private mode): fall back to English
  }
}

// The server (and the first client render) always start in English.
const getServerSnapshot = () => "en";

export function LanguageProvider({ children }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLang = useCallback((next) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore: the choice just will not be remembered
    }
    listeners.forEach((callback) => callback());
  }, []);

  // Keep <html lang dir> in sync with the chosen language.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: DICTIONARIES[lang] }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return context;
}

// Shortcut for components that only need the text.
export function useT() {
  return useLanguage().t;
}

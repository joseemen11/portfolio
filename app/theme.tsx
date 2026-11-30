
"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { localized, locales, type Locale } from "./data/portfolio";

const themeKey = "jm-theme";
const themes = ["system", "light", "dark"] as const;
type Theme = (typeof themes)[number];

function currentTheme(): Theme {
  const value = document.documentElement.dataset.theme;
  return value === "light" || value === "dark" ? value : "system";
}

function subscribe(callback: () => void) {
  window.addEventListener("jm-theme", callback);
  return () => window.removeEventListener("jm-theme", callback);
}

export function ThemePicker({ locale }: { locale: "en" | "es" }) {
  const theme = useSyncExternalStore(subscribe, currentTheme, () => "system");
  const names = locale === "es" ? ["Sistema", "Claro", "Oscuro"] : ["System", "Light", "Dark"];

  return (
    <select value={theme} aria-label={locale === "es" ? "Tema de color" : "Color theme"} onChange={(event) => {
      const value = event.target.value;
      document.documentElement.dataset.theme = value;
      try { localStorage.setItem(themeKey, value); } catch {}
      window.dispatchEvent(new Event("jm-theme"));
    }}>
      {themes.map((value, index) => <option key={value} value={value}>{names[index]}</option>)}
    </select>
  );
}

const languageNames: Record<Locale, string> = { en: "English", es: "Español" };

export function LocalePicker({ locale, path }: { locale: Locale; path: string }) {
  return (
    <details className="locale-picker">
      <summary aria-label={`${locale.toUpperCase()} · ${languageNames[locale]}`}>{locale.toUpperCase()}</summary>
      <ul className="locale-options">
        {locales.map((option) => (
          <li key={option} lang={option}>
            {option === locale ? <span aria-current="true">{languageNames[option]}</span> : (
              <a href={localized(option, path)} hrefLang={option}
                onClick={() => { document.cookie = `jm-language=${option}; Path=/; Max-Age=31536000; SameSite=Lax`; }}>
                {languageNames[option]}
              </a>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}
export function MobileMenu({ label, navigationLabel, children }: { label: string; navigationLabel: string; children: ReactNode }) {
  return (
    <details className="mobile-menu" onClick={(event) => {
      if (event.target instanceof Element && event.target.closest("nav a")) event.currentTarget.open = false;
    }}>
      <summary>{label}</summary>
      <nav aria-label={navigationLabel}>{children}</nav>
    </details>
  );
}

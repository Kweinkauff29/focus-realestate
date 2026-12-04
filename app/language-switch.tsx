/// <reference types="vite/client" />
"use client";

import { useEffect, useRef, useState } from "react";
import germanWorkerUrl from "./german-translation.worker?worker&url";
import { sitePath } from "./site-path";

const preferenceKey = "focus-site-language";
const commonGerman: Readonly<Record<string, string>> = {
  "Home": "Startseite",
  "Listings": "Immobilien",
  "Search": "Suche",
  "Communities": "Wohnanlagen",
  "Quick Search": "Schnellsuche",
  "Advanced Search": "Erweiterte Suche",
  "Map Search": "Kartensuche",
  "Foreclosures": "Zwangsversteigerungen",
  "Foreclosure Search": "Zwangsversteigerungen",
  "Contact": "Kontakt",
  "Contact Ursula": "Ursula kontaktieren",
  "Email Us": "E-Mail schreiben",
  "About Us": "Über uns",
  "Log In": "Anmelden",
  "Sign Up": "Registrieren",
  "Menu": "Menü",
  "Property Search": "Immobiliensuche",
  "Find Your Southwest Florida Dream Home": "Finden Sie Ihr Traumhaus in Südwestflorida",
};
const exclude = "script,style,noscript,textarea,input,select,[translate=no],[lang=de],.area-info-panel-german,.idx-widget-shell";

function getText() {
  const nodes = new Map<string, Text[]>();
  const roots = ["main", ".top-bar", ".site-header", "footer"].flatMap(selector => [...document.querySelectorAll(selector)]);
  for (const root of roots) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      const text = node.data.trim();
      if (!/[a-z]{2}/i.test(text) || node.parentElement?.closest(exclude)) continue;
      if (!nodes.has(text)) nodes.set(text, []);
      nodes.get(text)!.push(node);
    }
  }
  return nodes;
}

function parts(text: string) {
  return text.match(/\S[\s\S]{0,499}(?=\s|$)|\S{1,500}/g) ?? [text];
}

export function LanguageSwitch() {
  const [language, setLanguage] = useState<"en" | "de">("en");
  const [status, setStatus] = useState<"idle" | "working" | "failed">("idle");
  const worker = useRef<Worker | null>(null);
  const request = useRef<AbortController | null>(null);
  const originals = useRef(new Map<Text, string>());
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function stopWorker() {
    request.current?.abort();
    request.current = null;
    worker.current?.terminate();
    worker.current = null;
    clearTimeout(timeout.current);
  }

  function restoreEnglish() {
    for (const [node, text] of originals.current) {
      if (node.isConnected) node.data = text;
    }
    originals.current.clear();
    document.documentElement.lang = "en";
  }

  async function showGerman() {
    if (request.current) return;
    const operation = new AbortController();
    request.current = operation;
    setLanguage("de");
    setStatus("working");
    const nodes = getText();
    const entries: string[] = [];
    let nextBlock = 0;
    function applyTranslation(source: string, targets: Text[], localized: string) {
      for (const node of targets) {
        if (!node.isConnected || node.data.trim() !== source) continue;
        originals.current.set(node, node.data);
        node.data = node.data.replace(source, () => localized);
      }
    }
    for (const [source, targets] of nodes) {
      if (!Object.hasOwn(commonGerman, source)) continue;
      applyTranslation(source, targets, commonGerman[source]);
      nodes.delete(source);
    }
    let dictionary: Record<string, string> = {};
    try {
      const response = await fetch(sitePath("/assets/website-de.json"), { signal: operation.signal });
      if (response.ok) dictionary = await response.json();
    } catch { /* The browser model also handles unpublished text. */ }
    if (operation.signal.aborted) return;
    const blocks = [...nodes].flatMap(([source, targets]) => {
      if (Object.hasOwn(dictionary, source) && typeof dictionary[source] === "string") {
        applyTranslation(source, targets, dictionary[source]);
        return [];
      }
      const start = entries.length;
      entries.push(...parts(source));
      return [{ source, targets, start, end: entries.length }];
    });
    const translations: string[] = [];

    function fail() {
      stopWorker();
      restoreEnglish();
      setLanguage("en");
      setStatus("failed");
    }

    function finish() {
      document.documentElement.lang = "de";
      setStatus("idle");
      stopWorker();
    }
    if (entries.length === 0) {
      finish();
      return;
    }

    try {
      const translation = new Worker(new URL(germanWorkerUrl, location.href), { type: "module" });
      worker.current = translation;
      translation.onerror = fail;
      translation.onmessage = ({ data }) => {
        if (data.failed) {
          fail();
          return;
        }
        if (!data.done) {
          data.translations.forEach((entry: string, index: number) => {
            translations[data.start + index] = entry;
          });
          const arrivedThrough = data.start + data.translations.length;
          while (nextBlock < blocks.length && blocks[nextBlock].end <= arrivedThrough) {
            const { source, targets, start, end } = blocks[nextBlock++];
            applyTranslation(source, targets, translations.slice(start, end).join(" "));
          }
          return;
        }
        finish();
      };
      timeout.current = setTimeout(fail, 180000);
      translation.postMessage(entries);
    } catch {
      fail();
    }
  }

  useEffect(() => {
    const autoTranslate = setTimeout(() => {
      try {
        if (location.pathname.startsWith("/de/")) return;
        if (sessionStorage.getItem(preferenceKey) === "de") showGerman();
      } catch { /* Translation can be selected without storage. */ }
    }, 0);
    return () => {
      clearTimeout(autoTranslate);
      stopWorker();
      restoreEnglish();
    };
  }, []);

  function chooseLanguage() {
    const next = language === "en" ? "de" : "en";
    try { sessionStorage.setItem(preferenceKey, next); } catch { /* Storage is optional. */ }
    if (next === "de") showGerman();
    else {
      stopWorker();
      restoreEnglish();
      setLanguage("en");
      setStatus("idle");
    }
  }

  return <div className="site-language" translate="no">
    <button type="button" onClick={chooseLanguage} lang={language === "en" ? "de" : "en"}>{language === "en" ? "Deutsch" : "English"}</button>
    <span role="status" lang="de">
      {status === "working" ? "Übersetzung wird geladen …" : status === "failed" ? "Übersetzung gerade nicht verfügbar." : ""}
    </span>
  </div>;
}

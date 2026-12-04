/// <reference types="vite/client" />
"use client";

import { useEffect, useRef, useState } from "react";
import germanWorkerUrl from "./german-translation.worker?worker&url";

const preferenceKey = "focus-site-language";
const exclude = "script,style,noscript,textarea,input,select,[translate=no],[lang=de],.area-info-panel-german,.idx-widget-shell";

function getText() {
  const nodes = new Map<string, Text[]>();
  for (const root of document.querySelectorAll(".top-bar,.site-header,main,footer")) {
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
  const originals = useRef(new Map<Text, string>());
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function stopWorker() {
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

  function showGerman() {
    if (worker.current) return;
    setLanguage("de");
    setStatus("working");
    const nodes = getText();
    const blocks = [...nodes].map(([source, targets]) => ({ source, targets, parts: parts(source) }));
    const entries = blocks.flatMap(block => block.parts);
    const translations: string[] = [];

    function fail() {
      stopWorker();
      restoreEnglish();
      setLanguage("en");
      setStatus("failed");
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
          return;
        }
        let offset = 0;
        for (const block of blocks) {
          const end = offset + block.parts.length;
          const localized = translations.slice(offset, end).join(" ");
          offset = end;
          for (const node of block.targets) {
            if (!node.isConnected || node.data.trim() !== block.source) continue;
            originals.current.set(node, node.data);
            node.data = node.data.replace(block.source, () => localized);
          }
        }
        document.documentElement.lang = "de";
        setStatus("idle");
        stopWorker();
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

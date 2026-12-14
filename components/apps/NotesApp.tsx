"use client";

import { useEffect, useState } from "react";
import { FileText } from "@/components/DotIcons";

const storageKey = "centrinos-scratchpad";

export default function NotesApp() {
  const [text, setText] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    try { setText(localStorage.getItem(storageKey) ?? ""); } catch { setSaved(false); }
    setLoaded(true);
    const sync = (event: StorageEvent) => {
      if (event.storageArea === localStorage && (event.key === storageKey || event.key === null)) {
        setText(event.newValue ?? "");
        setSaved(true);
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function edit(value: string) {
    setText(value);
    try {
      localStorage.setItem(storageKey, value);
      setSaved(true);
    } catch { setSaved(false); }
  }

  function download() {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "scratchpad.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="scratchpad">
      <div className="scratch-bar"><span><FileText size={22} /> scratchpad.txt</span><button onClick={download}>Download .txt</button></div>
      <textarea aria-label="Scratchpad text" placeholder="Write a note here…" value={text} disabled={!loaded} onChange={event => edit(event.target.value)} />
      <div className="scratch-status" role="status">{saved ? "Saved in this browser" : "Browser storage unavailable. Download a copy to keep your note."}</div>
    </div>
  );
}

"use client";
import { useState } from "react";
export default function Share() {
  const [done, setDone] = useState(false);
  const count = () => { fetch("/api/track", { method: "POST" }).catch(() => {}); };
  const copy = () => navigator.clipboard.writeText(location.href).then(() => setDone(true));
  return <p><button onClick={() => { count(); copy(); }}>{done ? "Link copied" : "Copy link"}</button> <button onClick={() => { count(); if (navigator.share) navigator.share({ url: location.href }).catch(() => {}); else copy(); }}>Share</button></p>;
}

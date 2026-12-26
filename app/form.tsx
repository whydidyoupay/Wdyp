"use client";
import { useState } from "react";
export default function Form() {
  const [text, setText] = useState(""), [currency, setCurrency] = useState<"EUR"|"USD">("EUR"), [error, setError] = useState(""), [busy, setBusy] = useState(false);
  const price = currency === "EUR" ? "2 €" : "$2";
  async function pay(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError("");
    if (text.trim().length < 3 || text.trim().length > 180) { setError("Please write between 3 and 180 characters."); return; }
    setBusy(true);
    try {
      const r = await fetch("/api/checkout", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ text, currency }) });
      const d = await r.json();
      if (d.url) { window.location.assign(d.url); return; }
      setError(d.error || "Payment could not start. You were not charged.");
    } catch { setError("Connection failed. You were not charged."); }
    setBusy(false);
  }
  return <section className="hero">
    <div className="hero-copy">
      <p className="eyebrow">THE PRICE IS THE PRICE</p>
      <h1>WHY DID<br/>YOU PAY?</h1>
      <div className="hero-rule"/>
      <div className="hero-lines"><p>You pay once.</p><p>You share why.</p><p>The world reads.</p></div>
      <p className="hero-price">{price}</p>
      <p className="hero-curious">Curious what everyone else paid for?</p>
      <span className="down-arrow" aria-hidden="true">↓</span>
    </div>
    <div className="payment-card" id="pay">
      <h2>SHARE YOUR REASON</h2>
      <p className="card-intro">Pay {price} and your reason<br/>will be published anonymously.</p>
      <form onSubmit={pay}>
        <textarea className="reason-input" aria-label="Your reason" placeholder="Why did you pay?" rows={5} maxLength={180} required value={text} onChange={e => setText(e.target.value)} />
        <div className="form-meta"><span>Min. 3 characters</span><span>{text.length}/180</span></div>
        <div className="currency-choice" role="group" aria-label="Choose currency">
          <button type="button" className={`currency-option ${currency==="EUR"?"selected":""}`} aria-pressed={currency==="EUR"} onClick={()=>setCurrency("EUR")}>2 € EUR</button>
          <button type="button" className={`currency-option ${currency==="USD"?"selected":""}`} aria-pressed={currency==="USD"} onClick={()=>setCurrency("USD")}>$2 USD</button>
        </div>
        <button className="pay-button" disabled={busy || text.trim().length < 3}>{busy ? "CONNECTING TO STRIPE…" : `PAY ${price} AND SHARE`}</button>
        <p className="secure-note">▣ &nbsp; Secure payment powered by Stripe</p>
        <p className="form-error" role="alert">{error}</p>
      </form>
    </div>
  </section>;
}

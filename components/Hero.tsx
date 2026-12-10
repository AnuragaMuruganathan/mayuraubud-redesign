"use client";

import { useEffect, useRef, useState } from "react";
import Pic from "./Pic";
import { Arrow } from "./Icons";
import { wa } from "@/lib/site";

const SLIDES = [
  { name: "hero-1", alt: "Deluxe room at Mayura Ubud with carved Balinese headboard" },
  { name: "gallery-1", alt: "Garden terrace and timber doors of the Mayura Ubud villa" },
  { name: "hero-3", alt: "Open bamboo lounge at Mayura Ubud" },
];

const fmt = (d: string) =>
  d
    ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(d + "T00:00:00"))
    : "";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [more, setMore] = useState(false); // slides 2–3 mount after the page has loaded
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    const ready = () => setTimeout(() => setMore(true), 800);
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true });
    return () => window.removeEventListener("load", ready);
  }, []);

  // slideshow: runs only while the hero is on screen and the tab is visible; off for reduced motion
  useEffect(() => {
    if (!more || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = true;
    const io = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting), { threshold: 0.2 });
    if (ref.current) io.observe(ref.current);
    const t = setInterval(() => {
      if (onScreen && !document.hidden) setI((n) => (n + 1) % SLIDES.length);
    }, 6500);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, [more]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const a = String(f.get("in")), b = String(f.get("out"));
    if (b <= a) {
      setError("Check-out must be after check-in");
      e.currentTarget.querySelector<HTMLInputElement>('input[name="out"]')?.focus();
      return;
    }
    setError("");
    const msg = `Hello Mayura Ubud, is there availability from ${fmt(a)} to ${fmt(b)} for ${f.get("guests")}?`;
    window.open(wa(msg), "_blank", "noopener");
  };

  return (
    <section id="top" ref={ref} className="sec hero" aria-label="Welcome">
      <div className="hero__slides" aria-hidden="true">
        {SLIDES.map((s, n) =>
          n === 0 || more ? (
            <div key={s.name} className={`hero__slide${n === i ? " is-on" : ""}`}>
              <Pic name={s.name} alt="" d={["100vw", "100vh"]} m={["100vw", "100vh"]} priority={n === 0} />
            </div>
          ) : null
        )}
      </div>
      <div className="hero__shade" />
      <div className="hero__inner">
        <div className="hero__copy on-photo">
          <h1 data-split>
            <span className="ln"><span>Where Nature and</span></span>
            <span className="ln"><span><span className="script">Serenity</span> Become One</span></span>
          </h1>
          <p data-fade>An ultra-private jungle sanctuary in Bali&rsquo;s spiritual heart.</p>
          <div className="btn-row" data-fade>
            <a className="btn btn--gold" href="#stay">Explore Mayura <Arrow /></a>
            <a className="btn btn--line on-dark" href="#offers">View offers</a>
          </div>
        </div>
        <form className="book" onSubmit={onSubmit} aria-label="Check availability" data-fade>
          <label>
            <span>Check-in</span>
            <input
              type="date"
              name="in"
              min={today}
              required
              autoComplete="off"
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                setError("");
              }}
            />
          </label>
          <label>
            <span className={error ? "err" : undefined} aria-live="polite">{error || "Check-out"}</span>
            <input
              type="date"
              name="out"
              min={checkIn || today}
              required
              autoComplete="off"
              aria-invalid={error ? true : undefined}
              aria-label="Check-out"
              onChange={() => setError("")}
            />
          </label>
          <label>
            <span>Guests</span>
            <select name="guests" defaultValue="2 guests">
              <option>1 guest</option>
              <option>2 guests</option>
              <option>3 guests</option>
              <option>4 guests</option>
              <option>5 guests</option>
              <option>6+ guests</option>
            </select>
          </label>
          <button className="btn btn--gold" type="submit">Check availability <Arrow /></button>
        </form>
      </div>
    </section>
  );
}

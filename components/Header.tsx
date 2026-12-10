"use client";

import { useEffect, useState } from "react";
import { NAV, wa } from "@/lib/site";
import { Arrow } from "./Icons";

function go(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
}

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onNav = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (open) {
      setOpen(false);
      // let the menu unmount and scrolling unlock before moving
      requestAnimationFrame(() => requestAnimationFrame(() => go(id)));
    } else go(id);
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`hdr${solid || open ? " is-solid" : ""}`}>
        <a href="#top" className="hdr__logo" aria-label="Mayura Ubud Retreat, back to top" onClick={(e) => onNav(e, "top")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/lockup-white.png" alt="Mayura Ubud Retreat" width={580} height={150} />
        </a>
        <nav className="hdr__nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined} onClick={(e) => onNav(e, n.id)}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--gold hdr__book" href={wa("Hello Mayura Ubud, I would like to book a stay.")} target="_blank" rel="noopener">
          Book now <Arrow />
        </a>
        <button className="hdr__burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mnav" onClick={() => setOpen((o) => !o)}>
          <span /><span /><span />
        </button>
      </header>
      <div id="mnav" className="mnav" hidden={!open}>
        <ul>
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={(e) => onNav(e, n.id)}>{n.label}</a>
            </li>
          ))}
        </ul>
        <a className="btn btn--gold" href={wa("Hello Mayura Ubud, I would like to book a stay.")} target="_blank" rel="noopener">
          Book now <Arrow />
        </a>
      </div>
    </>
  );
}

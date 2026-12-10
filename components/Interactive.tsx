"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Pic, { H } from "./Pic";
import { Area, Arrow, Bed, Guests } from "./Icons";
import { GALLERY, ROOMS, WELLNESS, wa } from "@/lib/site";

export function Stay() {
  const [k, setK] = useState(0);
  const room = ROOMS[k];
  const reduce = useReducedMotion();
  return (
    <section id="stay" className="sec dark" aria-labelledby="stay-h">
      <div className="stay" style={{ height: "100%" }}>
        <div className="stay__photo cell" data-img>
          <AnimatePresence initial={false}>
            <motion.div
              key={room.key}
              style={{ position: "absolute", inset: 0 }}
              initial={reduce ? false : { opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <Pic name={room.img} alt={`${room.name} at Mayura Ubud`} d={["57vw", H]} m={["100vw", "75vw"]} pos="50% 60%" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="stay__text">
          <h2 id="stay-h" data-split>
            <span className="ln"><span>Stay in</span></span>
            <span className="ln"><span><span className="script">Quiet Comfort</span></span></span>
          </h2>
          <div
            className="tabs"
            role="tablist"
            aria-label="Rooms"
            data-fade
            onKeyDown={(e) => {
              const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
              let next = -1;
              if (e.key in keys) next = (k + keys[e.key] + ROOMS.length) % ROOMS.length;
              if (e.key === "Home") next = 0;
              if (e.key === "End") next = ROOMS.length - 1;
              if (next < 0) return;
              e.preventDefault();
              setK(next);
              document.getElementById(`tab-${ROOMS[next].key}`)?.focus();
            }}
          >
            {ROOMS.map((r, n) => (
              <button
                key={r.key}
                role="tab"
                id={`tab-${r.key}`}
                aria-selected={k === n}
                aria-controls="room-panel"
                tabIndex={k === n ? 0 : -1}
                className="tab"
                onClick={() => setK(n)}
              >
                <span className="cell"><Pic name={r.img} alt="" d={["18vw", "(100vh - 460px)"]} m={["50vw", "33vw"]} /></span>
                <span className="tab__name">{r.name}</span>
              </button>
            ))}
          </div>
          <div id="room-panel" role="tabpanel" aria-labelledby={`tab-${room.key}`} data-fade>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={room.key}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                style={{ display: "grid", gap: "clamp(12px, 2vh, 20px)" }}
              >
                <ul className="specs" aria-label={`${room.name} details`}>
                  <li className="chip"><Area />{room.size}</li>
                  <li className="chip"><Bed />King bed</li>
                  <li className="chip"><Guests />2 guests</li>
                </ul>
                <p className="muted room-copy">{room.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="btn-row" data-fade>
            <a className="btn btn--gold" href={wa(`Hello Mayura Ubud, I would like to check availability for the ${room.name}.`)} target="_blank" rel="noopener">
              Check availability <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Wellness() {
  const [open, setOpen] = useState(0);
  return (
    <section id="wellness" className="sec darker" aria-labelledby="well-h">
      <div className="well" style={{ height: "100%" }}>
        <div className="well__text">
          <span className="fan fan--turn" aria-hidden="true" />
          <h2 id="well-h" data-split>
            <span className="ln"><span>Return to Your</span></span>
            <span className="ln"><span><span className="script">Natural Rhythm</span></span></span>
          </h2>
          <p className="muted" data-fade>Rituals of movement, stillness and restoration that reconnect body and mind.</p>
        </div>
        <div className="panels">
          {WELLNESS.map((w, n) => (
            <article
              key={w.title}
              className={`panel${open === n ? " is-open" : ""}`}
              onMouseEnter={() => setOpen(n)}
              onFocus={() => setOpen(n)}
              onClick={() => setOpen(n)}
              data-img
            >
              <Pic name={w.img} alt={`${w.title} ${w.script.toLowerCase()} at Mayura Ubud`} d={["72vw", `(${H} * 0.6)`]} m={["100vw", "360px"]} pos={w.pos} />
              <div className="panel__body on-photo">
                <h3>{w.title} <span className="script">{w.script}</span></h3>
                <div className="panel__more">
                  <ul>{w.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <a className="btn btn--line on-dark panel__btn" href={wa(`Hello Mayura Ubud, I would like to know more about the ${w.title} Retreat.`)} target="_blank" rel="noopener">
                    Enquire <Arrow />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const [on, setOn] = useState(0);
  const hovering = useRef(false);
  const ref = useRef<HTMLElement>(null);

  // gentle auto-advance only while the section is on screen; no controls, no counters
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    const t = setInterval(() => {
      if (visible && !hovering.current) setOn((n) => (n + 1) % GALLERY.length);
    }, 4500);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, []);

  return (
    <section id="gallery" ref={ref} className="sec darker gal" aria-labelledby="gal-h">
      <div className="sec-head">
        <h2 id="gal-h" data-split>
          <span className="ln"><span>Capturing <span className="script">the Essence</span></span></span>
        </h2>
        <p className="muted" data-fade>Architecture, wellness, cuisine and the natural rhythm of Mayura Ubud.</p>
      </div>
      <div
        className="acc"
        onMouseEnter={() => (hovering.current = true)}
        onMouseLeave={() => (hovering.current = false)}
        data-stagger
      >
        {GALLERY.map((g, n) => (
          <button
            key={g.title}
            className={`acc__item${on === n ? " is-on" : ""}`}
            onClick={() => setOn(n)}
            onFocus={() => setOn(n)}
            aria-pressed={on === n}
            aria-label={g.title}
          >
            <Pic name={g.img} alt="" d={["52vw", "(100vh - 180px)"]} m={["100vw", "360px"]} pos={g.pos} />
            <span className="acc__title">{g.title}</span>
            <span className="acc__label" aria-hidden="true">{g.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

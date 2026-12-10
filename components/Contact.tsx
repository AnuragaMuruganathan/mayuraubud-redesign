import Pic from "./Pic";
import { Arrow, Chat, Facebook, Instagram, Mail, Pin } from "./Icons";
import { ADDRESS, EMAIL, FACEBOOK, INSTAGRAM, MAPS, NAV, PHONE_DISPLAY, WHATSAPP, wa } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="sec dark sec--last" aria-labelledby="contact-h">
      <div className="contact" style={{ height: "100%" }}>
        <div className="contact__photo cell" data-img>
          <Pic name="final-booking" alt="Infinity pool facing the rice fields at Mayura Ubud" d={["56vw", "(100vh - 252px)"]} m={["100vw", "460px"]} pos="50% 60%" />
          <div className="contact__copy on-photo">
            <h2 id="contact-h" data-split>
              <span className="ln"><span>Return to <span className="script">Yourself</span></span></span>
            </h2>
            <p className="muted">Step away from the noise into a quieter rhythm in the heart of Ubud.</p>
            <div className="btn-row">
              <a className="btn btn--gold" href={wa("Hello Mayura Ubud, I would like to book a stay.")} target="_blank" rel="noopener">
                Book your stay <Arrow />
              </a>
              <a className="btn btn--line on-dark" href={MAPS} target="_blank" rel="noopener">Get directions</a>
            </div>
          </div>
        </div>
        <div className="contact__info">
          <span className="fan fan--turn" aria-hidden="true" />
          <address className="cline" style={{ fontStyle: "normal" }}>
            <Pin />
            <span>{ADDRESS.map((l) => <span key={l} style={{ display: "block" }}>{l}</span>)}</span>
          </address>
          <p className="cline"><Mail /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p className="cline"><Chat /><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener">{PHONE_DISPLAY}</a></p>
          <div>
            <a className="btn btn--line on-dark" href={wa("Hello Mayura Ubud, I have a question.")} target="_blank" rel="noopener">
              Chat on WhatsApp <Arrow />
            </a>
          </div>
          <div className="socials">
            <a href={INSTAGRAM} target="_blank" rel="noopener" aria-label="Mayura Ubud on Instagram"><Instagram /></a>
            <a href={FACEBOOK} target="_blank" rel="noopener" aria-label="Mayura Ubud on Facebook"><Facebook /></a>
            <a href={MAPS} target="_blank" rel="noopener" aria-label="Mayura Ubud on Google Maps"><Pin /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr__top">
        <a href="#top" aria-label="Back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/lockup-white.png" alt="Mayura Ubud Retreat" width={580} height={150} loading="lazy" />
        </a>
        <nav className="ftr__nav" aria-label="Footer">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        </nav>
      </div>
      <div className="ftr__bottom">
        <span>&copy; 2026 Mayura Ubud. All rights reserved.</span>
        <nav aria-label="Social">
          <a href={INSTAGRAM} target="_blank" rel="noopener">Instagram</a>
          <a href={FACEBOOK} target="_blank" rel="noopener">Facebook</a>
          <a href={MAPS} target="_blank" rel="noopener">Maps</a>
        </nav>
      </div>
    </footer>
  );
}

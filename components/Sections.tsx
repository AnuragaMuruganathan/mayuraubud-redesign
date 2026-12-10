import Pic, { H, smallest } from "./Pic";
import { Arrow } from "./Icons";
import { EXPERIENCES, JOURNAL, OFFERS, wa } from "@/lib/site";

export function Sanctuary() {
  return (
    <section id="sanctuary" className="sec cream" aria-labelledby="sanct-h">
      <div className="sanct" style={{ height: "100%" }}>
        <div className="sanct__text">
          <span className="fan fan--turn" aria-hidden="true" />
          <h2 id="sanct-h" data-split>
            <span className="ln"><span>A Haven Cultivated</span></span>
            <span className="ln"><span>in the <span className="script">Ubud Rainforest</span></span></span>
          </h2>
          <p className="muted" data-fade>
            Born from the whispers of the sacred Ubud canopy. A silent retreat shaped by Balinese design, where
            landscape and architecture flow as one.
          </p>
          <div data-fade>
            <a className="btn btn--line on-light" href="#stay">Discover the rooms <Arrow /></a>
          </div>
        </div>
        <figure className="cell sanct__main" data-img>
          <Pic name="sanctuary-main" alt="Terraced rice fields and palms in the Ubud rainforest" d={["40vw", H]} m={["100vw", "125vw"]} pos="50% 60%" />
        </figure>
        <div className="sanct__side">
          <figure className="cell" data-img>
            <Pic name="sanctuary-detail" alt="Balinese stone Ganesha carving with a red hibiscus" d={["28vw", `(${H} * 0.56)`]} m={["100vw", "75vw"]} pos="30% 35%" />
          </figure>
          <ul className="facts" data-stagger>
            <li><span className="eye" aria-hidden="true" />Recycled timbers</li>
            <li><span className="eye" aria-hidden="true" />Hand-quarried river stone</li>
            <li><span className="eye" aria-hidden="true" />Traditional Balinese design</li>
            <li><span className="eye" aria-hidden="true" />Luxury in quiet spaces</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Offers() {
  return (
    <section id="offers" className="sec cream offers" aria-labelledby="offers-h">
      <div className="sec-head">
        <h2 id="offers-h" data-split>
          <span className="ln"><span>Stay a Little <span className="script">More Beautifully</span></span></span>
        </h2>
        <p className="muted" data-fade>Seasonal rates that make your time in Ubud even more rewarding.</p>
      </div>
      <div className="offers__grid" data-stagger>
        {OFFERS.map((o) => (
          <article className="offer" key={o.title}>
            <div className={`cell${o.fit === "cover" ? " zoom" : ""}`}>
              {o.badge && <span className="badge">{o.badge}</span>}
              {o.fit === "contain" && <span className="backdrop" style={{ backgroundImage: `url(${smallest(o.img)})` }} aria-hidden="true" />}
              <Pic
                className={o.fit === "contain" ? "fg" : undefined}
                name={o.img}
                alt={o.fit === "contain" ? "Balinese Living Yoga package: 2 nights in a Deluxe Room with yoga, meals and massage, IDR 4,700,000++" : `${o.title} offer room`}
                d={["33vw", "(100vh - 360px)"]}
                m={["100vw", "70vw"]}
                fit={o.fit}
              />
            </div>
            <div className="offer__body">
              <h3>{o.title}</h3>
              <ul className="offer__perks">
                {o.perks.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <div className="offer__foot">
                <a className="btn btn--line on-light" href={wa(`Hello Mayura Ubud, I am interested in the "${o.title}" offer.`)} target="_blank" rel="noopener">
                  {o.cta} <Arrow />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Experiences() {
  const [big, ...rest] = EXPERIENCES;
  return (
    <section id="experiences" className="sec cream" aria-labelledby="exp-h">
      <div className="exp" style={{ height: "100%" }}>
        <div className="exp__text">
          <h2 id="exp-h" data-split>
            <span className="ln"><span>Discover the</span></span>
            <span className="ln"><span><span className="script">Rhythm of Bali</span></span></span>
          </h2>
          <p className="muted" data-fade>Moments shaped by Balinese culture, craft, nature and the quiet pleasures of island life.</p>
          <div data-fade>
            <a className="btn btn--line on-light" href={wa("Hello Mayura Ubud, I would like to arrange an experience during my stay.")} target="_blank" rel="noopener">
              Arrange an experience <Arrow />
            </a>
          </div>
        </div>
        <article className="exp__tile exp__tile--big cell zoom" data-img>
          <Pic name={big.img} alt={`${big.title} at Mayura Ubud`} d={["26vw", H]} m={["100vw", "75vw"]} pos="50% 50%" />
          <div className="exp__cap"><h3>{big.title}</h3><p>{big.text}</p></div>
        </article>
        {rest.map((e) => (
          <article className="exp__card" key={e.title}>
            <figure className="cell zoom" data-img>
              <Pic name={e.img} alt={`${e.title} near Mayura Ubud`} d={["24vw", "16vw"]} m={["100vw", "67vw"]} />
            </figure>
            <div className="exp__body">
              <h3>{e.title}</h3>
              <p className="muted">{e.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Dining() {
  return (
    <section id="dining" className="sec dark" aria-labelledby="dine-h">
      <div className="dine" style={{ height: "100%" }}>
        <figure className="cell zoom dine__photo" data-img>
          <Pic name="dining-bumi" alt="Sendang Restaurant with timber tables under a bamboo roof" d={["58vw", H]} m={["100vw", "75vw"]} pos="50% 55%" />
        </figure>
        <div className="dine__text">
          <div className="dine__intro">
            <h2 id="dine-h" data-split>
              <span className="ln"><span>Elevate</span></span>
              <span className="ln"><span><span className="script">Every Sense</span></span></span>
            </h2>
            <p className="muted" data-fade>Local ingredients, botanical flavours and contemporary artistry from Ubud&rsquo;s vibrant soil.</p>
          </div>
          <div className="venues">
            <div className="venue-stack" data-stagger>
              <div className="venue">
                <h3>Sendang Restaurant</h3>
                <p className="muted">Ubud&rsquo;s local produce and heritage spices in refined contemporary cuisine.</p>
                <ul className="specs">
                  <li className="chip">Local ingredients</li>
                  <li className="chip">Wood-fired cooking</li>
                  <li className="chip">Botanical cuisine</li>
                </ul>
              </div>
              <div className="venue">
                <h3>Pool Lounge</h3>
                <p className="muted">Botanical drinks and light bites by the pool.</p>
                <a className="btn btn--line on-dark" href={wa("Hello Mayura Ubud, I would like to reserve a table.")} target="_blank" rel="noopener" style={{ justifySelf: "start", alignSelf: "flex-start" }}>
                  Reserve a table <Arrow />
                </a>
              </div>
            </div>
            <figure className="cell zoom" data-img>
              <Pic name="gallery-4" alt="Plated dish and tea at the Mayura pool lounge" d={["17vw", `(${H} - 220px)`]} m={["100vw", "75vw"]} pos="50% 70%" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Journal() {
  const [f, ...rest] = JOURNAL;
  return (
    <section id="journal" className="sec cream" aria-labelledby="jour-h">
      <div className="jour" style={{ height: "100%" }}>
        <div className="jour__side">
          <div className="jour__intro">
            <h2 id="jour-h" data-split>
              <span className="ln"><span>Stories from <span className="script">Mayura</span></span></span>
            </h2>
            <p className="muted" data-fade>Balinese culture, mindful living and the quiet rituals of Ubud.</p>
          </div>
          {rest.map((s, n) => (
            <article className={`story${n === 1 ? " story--small" : ""}`} key={s.title} data-stagger-item>
              <figure className="cell">
                <Pic
                  name={s.img}
                  alt={n === 0 ? "Pilgrims bathing at a Balinese water temple" : "Mayura Ubud building at dusk among the trees"}
                  d={["300px", "300px"]} m={["120px", "120px"]}
                />
              </figure>
              <div className="story__body">
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
        <article className="jour__feature cell" data-img>
          <Pic name={f.img} alt="Balinese elders playing gamelan at a temple ceremony" d={["58vw", H]} m={["100vw", "125vw"]} pos="50% 45%" />
          <div className="exp__cap"><h3>{f.title}</h3><p>{f.text}</p></div>
        </article>
      </div>
    </section>
  );
}

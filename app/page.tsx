import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { Dining, Experiences, Journal, Offers, Sanctuary } from "@/components/Sections";
import { Gallery, Stay, Wellness } from "@/components/Interactive";
import { Contact, Footer } from "@/components/Contact";
import ScrollFx from "@/components/ScrollFx";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Sanctuary />
        <Stay />
        <Offers />
        <Wellness />
        <Experiences />
        <Dining />
        <Gallery />
        <Journal />
        <Contact />
      </main>
      <Footer />
      <ScrollFx />
    </>
  );
}

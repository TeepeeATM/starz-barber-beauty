import Image from "next/image";
import Link from "next/link";
import { bookingUrl, gallery } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceList } from "@/components/ServiceList";
import { ScrollReveal } from "@/components/ScrollReveal";
import "./hero-carousel.css";
import styles from "./home.module.css";

const showFirstVisitOffer = process.env.STARZ_FIRST_VISIT_OFFER === "true";

export default function Home() {
  return <>
    {showFirstVisitOffer && (
      <aside className={styles.offer} aria-label="First visit offer">
        <input id="pause-offer" className={styles.offerPause} type="checkbox" aria-label="Pause offer animation" />
        <label className={styles.offerControl} htmlFor="pause-offer" aria-hidden="true">
          <span className={styles.pauseIcon}>Ⅱ</span>
          <span className={styles.playIcon}>▶</span>
        </label>
        <div className={styles.offerWindow}>
          <div className={styles.offerTrack}>
            {[false, true].map((repeatedRun) => (
              <div className={styles.offerRun} aria-hidden={repeatedRun || undefined} key={String(repeatedRun)}>
                <OfferMessage />
                <OfferMessage repeat />
              </div>
            ))}
          </div>
        </div>
      </aside>
    )}
    <section className={`hero ${styles.homeHero}`}>
      <div className="hero-image hero-carousel">
        <Image className="hero-slide slide-one" src="/images/IMG_2947.jpeg" alt="J. Wise shaping a client's beard at Starz" fill priority sizes="100vw"/>
        <Image className="hero-slide slide-two" src="/images/IMG_2950.jpeg" alt="J. Wise finishing a client's hairline with a razor" fill sizes="100vw"/>
        <Image className="hero-slide slide-three" src="/images/IMG_2931.jpeg" alt="Starz Barber and Beauty storefront on Dancy Boulevard" fill sizes="100vw"/>
      </div>
      <div className="hero-shade" />
      <div className="hero-copy">
        <h1>Barber &amp; beauty in Horn Lake</h1>
        <p className="lede">Haircuts, beard trims and loc styling on Dancy Boulevard</p>
        <div className="actions">
          <a className={`button ${styles.heroBooking}`} href={bookingUrl}>Book Appointment</a>
          <Link className="text-link light" href="/services">Services &amp; prices →</Link>
        </div>
        <div className="proof">
          <span><strong>4.9-star</strong> rating on Google</span>
          <span>Serving North Mississippi since 2008</span>
        </div>
      </div>
      <span className="scroll-cue" aria-hidden="true">Scroll <i/></span>
    </section>
    <section className="section wrap" id="services"><SectionHeading title="Cuts, shaves &amp; more" copy="See prices and how long each service takes before you book"/><ServiceList limit={6}/><Link className="button button-outline" href="/services">See all services</Link></section>
    <section className="split dark" id="master-barber"><ScrollReveal className={`split-image ${styles.barberPhoto}`}><Image src="/images/IMG_2950.jpeg" alt="J. Wise completing precise razor work at Starz" fill sizes="(max-width: 800px) 100vw, 50vw"/></ScrollReveal><div className="split-copy"><h2>Meet J. Wise, Master Barber</h2><p>J. Wise does haircuts, tapers, lineups, beard trims and razor shaves. Tell him how you wear your hair day to day so he can help you pick a cut that’s easy to keep up with</p><Link className="text-link light" href="/about">More about J. Wise →</Link></div></section>
    <section className="section wrap" id="work"><SectionHeading title="Recent work from the shop" copy="Cuts, braids, loc styles and lineups done at Starz"/><div className={styles.workGrid}>{gallery.slice(0,6).map(g=><div className={styles.workImage} key={g.src}><Image src={g.src} alt={g.alt} fill sizes="(max-width: 600px) 50vw, 33vw"/></div>)}</div><Link className="button button-outline" href="/gallery">See more work</Link></section>
    <section className="family wrap" id="shop"><div><h2>On Dancy Boulevard since 2008</h2><div className={styles.shopHours}><h3>Shop hours</h3><dl><div><dt>Monday</dt><dd>12–5:30 PM</dd></div><div><dt>Tuesday–Friday</dt><dd>9 AM–1 PM / 2–6 PM</dd></div><div><dt>Saturday</dt><dd>6 AM–2 PM</dd></div><div><dt>Sunday</dt><dd>By appointment</dd></div></dl><Link href="/contact">Address and directions →</Link></div></div><Image className={styles.shopImage} src="/images/IMG_2931.jpeg" alt="Starz Barber and Beauty storefront on Dancy Boulevard" width={1536} height={1152} sizes="(max-width: 800px) 100vw, 45vw"/></section>
    <section className={`${styles.homeMap} wrap`} aria-labelledby="map-heading"><div><h2 id="map-heading">Find Starz on Dancy Boulevard</h2><p>1731 Dancy Blvd, Horn Lake, Mississippi 38637</p></div><iframe title="Google Map showing Starz Barber and Beauty in Horn Lake" src="https://www.google.com/maps?q=1731+Dancy+Blvd+Horn+Lake+MS+38637&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></section>
    <section className="visit-cta"><h2>Book your next visit</h2><p>See prices and available times on Booksy</p><a className="button" href={bookingUrl}>Book Appointment</a></section>
    <div className={styles.mobileBooking}>
      <a className="button" href={bookingUrl}>Book Appointment</a>
    </div>
  </>;
}

function OfferMessage({ repeat = false }: { repeat?: boolean }) {
  return (
    <span className={repeat ? `${styles.offerMessage} ${styles.offerRepeat}` : styles.offerMessage} aria-hidden={repeat || undefined}>
      <strong>New customers get $10 off</strong>
      <span aria-hidden="true">·</span>
      <span>Show code <b>STARZ10</b> in the shop</span>
    </span>
  );
}

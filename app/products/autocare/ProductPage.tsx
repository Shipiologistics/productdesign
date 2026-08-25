"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import GlobalHeader from "../../components/GlobalHeader";

type Bundle = { id: string; label: string; note: string; units: number; price: number; compare: number; badge?: string };

const bundles: Bundle[] = [
  { id: "single", label: "The Essential", note: "1 AutoCare complete kit", units: 1, price: 38.99, compare: 89.99 },
  { id: "double", label: "The Two-Car Set", note: "2 complete kits · Free shipping", units: 2, price: 69.99, compare: 179.98, badge: "Most popular" },
  { id: "triple", label: "The Family Set", note: "3 complete kits · Free shipping", units: 3, price: 94.99, compare: 269.97, badge: "Best value" },
];

const media = [
  { type: "image", src: "/product/gallery/luminoire-hero.webp", thumbnail: "/product/gallery/thumb-hero.webp", alt: "Luminoire AutoCare in a warm premium studio" },
  { type: "video", src: "/videos/demo-1.mp4", thumbnail: "/product/gallery/demo-1-poster.jpg", alt: "Luminoire AutoCare cleaning demonstration" },
  { type: "image", src: "/product/gallery/product-kit.webp", thumbnail: "/product/gallery/thumb-kit.webp", alt: "Luminoire AutoCare used for everyday cleanup" },
  { type: "video", src: "/videos/demo-2.mp4", thumbnail: "/product/gallery/demo-2-poster.jpg", alt: "Luminoire AutoCare real-world test" },
  { type: "image", src: "/product/gallery/product-detail-3.webp", thumbnail: "/product/gallery/thumb-detail-3.webp", alt: "Luminoire AutoCare stored inside a car" },
  { type: "image", src: "/product/gallery/product-lifestyle-v2.webp", thumbnail: "/product/gallery/thumb-lifestyle.webp", alt: "Luminoire AutoCare vacuum and air duster complete attachment system" },
  { type: "video", src: "/videos/demo-3.mp4", thumbnail: "/product/gallery/demo-3-poster.jpg", alt: "Luminoire AutoCare care walkthrough" },
  { type: "image", src: "/product/gallery/product-in-box.webp", thumbnail: "/product/gallery/thumb-in-box.webp", alt: "Everything included with Luminoire AutoCare" },
];

const details = [
  ["What’s included", "AutoCare handheld unit, flexible extension hose, wide brush head, crevice tool, precision nozzles, two washable HEPA filters, cleaning brush, USB-C cable and premium storage bag."],
  ["Power & charging", "130W brushless motor · Eco mode at 10,000Pa · Max mode at 19,500Pa · 5000mAh battery · Up to 30 minutes runtime · USB-C recharge in 3–4 hours."],
  ["Shipping & returns", "Orders leave within 1–2 business days. Shipping is $7.99 for a single kit and complimentary for orders over $50. Returns can be started within 30 days of delivery."],
  ["Warranty", "Every AutoCare is backed by a one-year product warranty and responsive U.S. support."],
];

const reviews = [
  { name: "Bryan", quote: "Exceeded my expectations. Perfect when you don’t want to drive all the way to the car wash. I can also charge it with my phone charger." },
  { name: "Sarah", quote: "I use it almost every day in my car and office. I’m buying another for my dad’s car." },
  { name: "Yaz63", quote: "Worth the price. I bought it for my wife’s new Honda HR-V and it works great." },
];

export default function ProductPage() {
  const [activeMedia, setActiveMedia] = useState(0);
  const [bundleId, setBundleId] = useState("double");
  const [openDetail, setOpenDetail] = useState<number | null>(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartUnits, setCartUnits] = useState(0);
  const [showMobileAtc, setShowMobileAtc] = useState(true);

  const bundle = useMemo(() => bundles.find((item) => item.id === bundleId) ?? bundles[1], [bundleId]);
  const savings = bundle.compare - bundle.price;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const primaryAddButton = document.querySelector(".pdp-add");
    if (!primaryAddButton) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowMobileAtc(!entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(primaryAddButton);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;

    void (async () => {
      const gsapModule = await import("gsap");
      const scrollModule = await import("gsap/ScrollTrigger");
      if (cancelled) return;

      const gsap = gsapModule.gsap ?? gsapModule.default;
      const ScrollTrigger = scrollModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const matchMedia = gsap.matchMedia();
      matchMedia.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        const section = document.querySelector(".science-section");
        if (!section) return;

        const context = gsap.context(() => {
          const steps = gsap.utils.toArray<HTMLElement>(".science-spec-grid article");
          gsap.set(steps.slice(1), { opacity: 0.28 });

          ScrollTrigger.create({
            trigger: ".science-scroll",
            start: "top 24px",
            end: "bottom bottom",
            pin: ".science-visual",
            pinSpacing: false,
            anticipatePin: 1,
          });

          steps.forEach((step, index) => {
            ScrollTrigger.create({
              trigger: step,
              start: "top 62%",
              end: "bottom 38%",
              onEnter: () => gsap.to(step, { opacity: 1, duration: 0.28 }),
              onEnterBack: () => gsap.to(step, { opacity: 1, duration: 0.28 }),
              onLeave: () => index < steps.length - 1 && gsap.to(step, { opacity: 0.28, duration: 0.28 }),
              onLeaveBack: () => index > 0 && gsap.to(step, { opacity: 0.28, duration: 0.28 }),
            });
          });
        }, section);

        return () => context.revert();
      });

      dispose = () => matchMedia.revert();
      ScrollTrigger.refresh();
    })();

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  const addToCart = () => {
    setCartUnits((current) => current + bundle.units);
    setCartOpen(true);
  };

  return (
    <main className="pdp">
      <div className="pdp-announcement"><span>30-day money-back guarantee</span><span>Free U.S. shipping over $50</span><span>1-year warranty</span></div>
      <GlobalHeader cartCount={cartUnits} onCartOpen={() => setCartOpen(true)} />

      <div className="pdp-breadcrumb"><Link href="/">Home</Link><span>/</span><span>AutoCare Vacuum + Air Duster</span></div>

      <section className="pdp-buybox">
        <div className="pdp-media">
          <div className="pdp-media-main">
            {media[activeMedia].type === "video" ? (
              <video key={media[activeMedia].src} src={media[activeMedia].src} poster={media[activeMedia].thumbnail} aria-label={media[activeMedia].alt} autoPlay muted loop playsInline controls preload="metadata" />
            ) : (
              <Image key={media[activeMedia].src} src={media[activeMedia].src} alt={media[activeMedia].alt} fill priority={activeMedia === 0} unoptimized sizes="(max-width: 900px) 100vw, 56vw" style={{ objectFit: "contain", objectPosition: "center center" }} />
            )}
            <div className="pdp-media-count">{String(activeMedia + 1).padStart(2, "0")} / {String(media.length).padStart(2, "0")}</div>
          </div>
          <div className="pdp-thumbs" aria-label="Product media gallery">
            {media.map((item, index) => (
              <button className={activeMedia === index ? "active" : ""} type="button" key={item.src} onClick={() => setActiveMedia(index)} aria-label={`View ${item.alt}`}>
                <Image src={item.thumbnail} alt="" fill unoptimized sizes="100px" />
                {item.type === "video" ? <span className="play-badge">▶</span> : null}
              </button>
            ))}
          </div>
        </div>

        <aside className="pdp-panel">
          <h1>Luminoire AutoCare</h1>
          <p className="pdp-kicker">Cordless vacuum + precision air duster</p>
          <div className="rating-line"><span className="stars" aria-label="5 out of 5 stars">★★★★★</span><a href="#reviews">5.0 · 32 verified reviews</a></div>
          <p className="pdp-promise">A cleaner cabin in minutes. Skip another trip to the car wash.</p>
          <ul className="pdp-benefits"><li>19,500Pa max suction for sand, pet hair and crumbs</li><li>Vacuum and precision air duster in one compact tool</li><li>USB-C charging with up to 30 minutes cordless runtime</li></ul>

          <div className="pdp-price"><strong>${bundle.price.toFixed(2)}</strong><del>${bundle.compare.toFixed(2)}</del><span>Save ${savings.toFixed(2)}</span></div>
          <p className="offer-label">Choose your set</p>
          <div className="bundle-list">
            {bundles.map((item) => (
              <button className={`bundle-option ${bundleId === item.id ? "selected" : ""} ${item.badge ? "has-badge" : ""}`} type="button" key={item.id} onClick={() => setBundleId(item.id)}>
                <span className="bundle-radio" aria-hidden="true" />
                <span className="bundle-copy"><strong>{item.label}</strong><small>{item.note}</small></span>
                <span className="bundle-price"><strong>${item.price.toFixed(2)}</strong><small>${(item.price / item.units).toFixed(2)} each</small></span>
                {item.badge && <b>{item.badge}</b>}
              </button>
            ))}
          </div>

          <div className="stock-line"><span /><strong>In stock</strong> · Ships in 1–2 business days</div>
          <button className="pdp-add" type="button" onClick={addToCart}><span>Add to bag</span><strong>${bundle.price.toFixed(2)}</strong></button>
          <button className="pdp-buy-now" type="button" onClick={addToCart}>Buy it now</button>
          <p className="checkout-note">Secure checkout · Visa · Mastercard · Amex · PayPal</p>

          <div className="pdp-assurances"><div><strong>30 days</strong><span>Risk-free returns</span></div><div><strong>1 year</strong><span>Product warranty</span></div><div><strong>All 50</strong><span>U.S. states</span></div></div>

          <div className="pdp-accordions">
            {details.map(([title, copy], index) => (
              <article className={openDetail === index ? "open" : ""} key={title}>
                <button type="button" onClick={() => setOpenDetail(openDetail === index ? null : index)} aria-expanded={openDetail === index}><span>{title}</span><b>{openDetail === index ? "−" : "+"}</b></button>
                <div><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </aside>
      </section>

      <section className="pdp-proofbar" aria-label="Performance highlights"><div><strong>19,500Pa</strong><span>Max suction</span></div><div><strong>130W</strong><span>Brushless motor</span></div><div><strong>30 min</strong><span>Cordless runtime</span></div><div><strong>2-in-1</strong><span>Suck + blow</span></div></section>

      <section className="science-section" id="results">
        <div className="science-heading"><p>Inside AutoCare</p><h2>This is what separates a tool from a toy.</h2><span>A compact vacuum earns its place when every part supports the same job: move air quickly, trap the mess, and keep doing it clean after clean.</span></div>
        <div className="science-scroll"><div className="science-visual"><Image className="science-cutaway-desktop" src="/product/product-cutaway.png" alt="Exploded technical view of Luminoire AutoCare motor, filter, turbine and battery" fill sizes="100vw" style={{ objectFit: "contain", objectPosition: "center" }} /><Image className="science-cutaway-mobile" src="/product/product-cutaway-mobile.png" alt="Vertical exploded technical view of Luminoire AutoCare motor, filter, turbine and battery" fill sizes="100vw" style={{ objectFit: "contain", objectPosition: "center" }} /></div><div className="science-spec-grid"><article><span>01 / Drive</span><strong>130W brushless motor</strong><p>Power without carbon brushes rubbing against the rotor. This compact architecture is behind AutoCare’s consistent pull.</p></article><article><span>02 / Airflow</span><strong>High-speed turbine</strong><p>The impeller accelerates air through the chamber instead of relying on a wide, bulky body.</p></article><article><span>03 / Capture</span><strong>Sealed HEPA path</strong><p>Debris drops into the clear cup while fine dust meets a washable filter before air exits.</p></article><article><span>04 / Energy</span><strong>5000mAh battery</strong><p>Up to 30 minutes in Eco mode, recharged with the USB-C cable you already carry.</p></article></div></div>
      </section>

      <section className="mode-lab" id="modes">
        <div className="mode-heading"><p>Two modes. One purpose.</p><h2>Use only the power the mess needs.</h2></div>
        <p className="mode-swipe">Swipe to compare <span aria-hidden="true">→</span></p>
        <div className="mode-grid"><article className="mode-card"><div className="mode-image"><Image src="/images/luminoire-cleaning-light.png" alt="Luminoire Eco mode cleaning crumbs from light upholstery" fill sizes="(max-width: 800px) 100vw, 50vw" /></div><div className="mode-copy"><span>Eco / 10,000Pa</span><h3>The everyday pass.</h3><p>Dust, crumbs and console debris come up without spending the whole charge. This is the mode for the weekly cabin reset.</p><ul><li>Dashboard dust</li><li>Fresh crumbs</li><li>Floor-mat debris</li></ul></div></article><article className="mode-card dark"><div className="mode-image"><Image src="/images/luminoire-cleaning-dark.png" alt="Luminoire Max mode lifting grit from dark car upholstery" fill sizes="(max-width: 800px) 100vw, 50vw" /></div><div className="mode-copy"><span>Max / 19,500Pa</span><h3>For what worked its way in.</h3><p>Switch to Max when pet hair, sand and grit have settled into fabric. More lift means fewer passes over the same spot.</p><ul><li>Beach sand</li><li>Pet hair</li><li>Seat-rail grit</li></ul></div></article></div>
      </section>

      <section className="filter-lab" id="filtration">
        <div className="filter-photo"><Image src="/product/product-filter-care-v2.png" alt="Luminoire AutoCare dust chamber with a washable HEPA filter being removed and the included spare beside it" fill sizes="(max-width: 900px) 100vw, 48vw" /></div>
        <div className="filter-copy"><p>The filtration path</p><h2>The dust stays in the cup, not back on your dash.</h2><span className="filter-lede">A clear, detachable chamber makes the mess visible. The washable HEPA element sits in the exhaust path so captured fine particles stay captured.</span><ol><li><b>01</b><div><strong>Separate</strong><span>Open the cup without touching the collected debris.</span></div></li><li><b>02</b><div><strong>Rinse</strong><span>Run the HEPA element under clean water. There is no disposable filter habit.</span></div></li><li><b>03</b><div><strong>Rotate</strong><span>Let one filter dry completely while the included spare keeps AutoCare ready.</span></div></li></ol></div>
      </section>

      <section className="proof-section">
        <div className="proof-heading"><p>Watch the proof</p><h2>Real demonstrations. No mystery edits.</h2><span>See how the tool handles the mess, what arrives in the box, and the upkeep that keeps suction strong.</span></div>
        <div className="proof-videos">{["demo-1.mp4", "demo-2.mp4", "demo-3.mp4"].map((video, index) => <article key={video}><video src={`/videos/${video}`} muted loop playsInline controls preload="metadata" /><div><span>0{index + 1}</span><h3>{["Cabin clean, start to finish", "The full kit, unboxed", "Two-minute filter care"][index]}</h3><p>{["Crumbs, seams and the places a gas-station hose misses.","Every attachment and where it earns its place.","Empty, rinse and dry. Then get back to full pull."][index]}</p></div></article>)}</div>
      </section>

      <section className="attachment-lab" id="included">
        <div className="attachment-copy"><p>The complete system</p><h2>One motor. The right end for every surface.</h2><div className="attachment-list"><article><span>01</span><div><strong>Crevice tool</strong><p>Seat rails, stitching, door pockets.</p></div></article><article><span>02</span><div><strong>Brush head</strong><p>Fabric, carpet and pet hair.</p></div></article><article><span>03</span><div><strong>Flexible hose</strong><p>Under seats and around consoles.</p></div></article><article><span>04</span><div><strong>Precision nozzles</strong><p>Vents, keyboards and tight seams.</p></div></article></div></div>
        <div className="attachment-image"><Image src="/product/product-lifestyle-v2.png" alt="Luminoire AutoCare with its complete attachment system" fill sizes="(max-width: 900px) 100vw, 55vw" /></div>
      </section>

      <section className="new-compare-section" id="comparison">
        <div className="new-compare-heading"><p>Why AutoCare</p><h2>Not another weak glove-box vacuum.</h2><span>The difference is not a louder product page. It is the hardware, everyday usability and protection after purchase.</span></div>
        <div className="new-compare-table" role="table" aria-label="Luminoire compared with typical handheld vacuums"><div className="new-compare-row head" role="row"><span>What matters</span><strong>Luminoire AutoCare</strong><span>Typical mini vacuum</span></div>{[["Motor","130W brushless","Basic brushed motor"],["Max suction","19,500Pa","Often under 10,000Pa"],["Functions","Vacuum + precision air","Vacuum only"],["Power","USB-C · 5000mAh","Proprietary cable"],["Filtration","2 washable HEPA filters","Single replaceable filter"],["Protection","30-day returns · 1-year warranty","Varies"]].map((row) => <div className="new-compare-row" role="row" key={row[0]}><span>{row[0]}</span><strong><i>✓</i>{row[1]}</strong><span>{row[2]}</span></div>)}</div>
      </section>

      <section className="photo-reviews" id="reviews">
        <div className="photo-review-heading"><p>Owner proof</p><h2>Used in real cars. Kept within reach.</h2><div><span className="stars">★★★★★</span><strong>5.0 from 32 verified reviews</strong></div></div>
        <div className="photo-review-grid">{reviews.map((review, index) => <blockquote key={review.name}><div className="review-photo"><Image src={["/images/luminoire-cleaning-light.png","/images/luminoire-cleaning-dark.png","/images/luminoire-blow-mode.png"][index]} alt={["AutoCare cleaning light leather upholstery","AutoCare lifting grit from a dark car seat","AutoCare air mode clearing debris"][index]} fill sizes="(max-width: 800px) 88vw, 33vw" /></div><div className="review-quote"><span className="stars">★★★★★</span><p>“{review.quote}”</p><footer><strong>{review.name}</strong><span>Verified buyer</span></footer></div></blockquote>)}</div>
      </section>

      <section className="risk-reversal"><div><p>Try it in your own car.</p><h2>30 days to decide.<br />One year of protection.</h2></div><div><p>Use AutoCare on the messes you actually deal with. If it is not right for you, start a return within 30 days of delivery. If the hardware lets you down later, the one-year warranty is there.</p><a href="#buy">Choose your set <span>→</span></a></div></section>

      <section className="demo-section" aria-hidden="true">
        <div className="demo-heading"><p>See it work</p><h2>Real mess. Real cleanup.</h2><span>Three uncut looks at the jobs AutoCare was built to handle.</span></div>
        <div className="demo-grid">
          {["demo-1.mp4", "demo-2.mp4", "demo-3.mp4"].map((video, index) => <article key={video}><video src={`/videos/${video}`} muted loop playsInline controls preload="metadata" /><div><span>0{index + 1}</span><h3>{["Everyday cabin reset", "Unboxed and put to work", "Filter care in minutes"][index]}</h3></div></article>)}
        </div>
      </section>

      <section className="results-section">
        <div className="results-copy"><p>Made for the cabin</p><h2>Small enough to keep close. Strong enough to stay useful.</h2><span>Balanced over your palm and paired with purpose-built attachments, AutoCare reaches the places a full-size vacuum avoids.</span></div>
        <div className="results-image"><Image src="/product/product-detail-3.png" alt="Luminoire AutoCare ready inside a premium car interior" fill sizes="(max-width: 900px) 100vw, 52vw" /></div>
      </section>

      <section className="included-section" aria-hidden="true">
        <div className="included-image"><Image src="/product/product-lifestyle-v2.png" alt="Luminoire AutoCare complete accessory kit" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div className="included-copy"><p>One box. Every detail.</p><h2>The complete AutoCare system.</h2><ul><li><span>01</span>AutoCare vacuum + air duster</li><li><span>02</span>Six tools for upholstery, vents and seams</li><li><span>03</span>Two washable HEPA filters</li><li><span>04</span>USB-C cable and cleaning brush</li><li><span>05</span>Premium fitted storage bag</li></ul><a href="#buy">Choose your set <span>→</span></a></div>
      </section>

      <section className="compare-section">
        <div className="compare-heading"><p>Why AutoCare</p><h2>Portable should not mean powerless.</h2></div>
        <div className="compare-table" role="table" aria-label="Luminoire compared with typical handheld vacuums">
          <div className="compare-row compare-head" role="row"><span>Feature</span><strong>Luminoire</strong><span>Typical handheld</span></div>
          {[['Max suction','19,500Pa','Often under 10,000Pa'],['Functions','Vacuum + air duster','Vacuum only'],['Charging','Universal USB-C','Proprietary cable'],['Filters','2 washable filters','1 replaceable filter'],['Protection','30-day returns + 1-year warranty','Varies']].map((row) => <div className="compare-row" role="row" key={row[0]}><span>{row[0]}</span><strong><i>✓</i>{row[1]}</strong><span>{row[2]}</span></div>)}
        </div>
      </section>

      <section className="review-section" aria-hidden="true">
        <div className="review-summary"><span className="stars">★★★★★</span><strong>5.0</strong><p>Based on 32 verified customer reviews</p></div>
        <div className="review-grid">{reviews.map((review) => <blockquote key={review.name}><span className="stars">★★★★★</span><p>“{review.quote}”</p><footer><strong>{review.name}</strong><span>Verified buyer</span></footer></blockquote>)}</div>
      </section>

      <section className="pdp-faq" id="faq">
        <div><p>Need to know</p><h2>Questions, answered.</h2></div>
        <div>{[["Will it pick up pet hair and sand?","Yes. Max mode reaches 19,500Pa. Use the brush head on upholstery and the crevice tool along seat rails and seams."],["How long does the battery last?","Up to 30 minutes in Eco mode. Runtime is shorter in Max mode, which draws more power for embedded mess."],["Can I charge it in the car?","Yes. The USB-C connection works with a car adapter, laptop or power bank. A full charge takes 3–4 hours."],["Can the filter be washed?","Yes. Rinse the HEPA filter under running water and let it dry completely before reinstalling. A spare filter is included."],["What if it is not right for me?","Start a return within 30 days of delivery. The product is also covered by a one-year warranty."]].map(([q,a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div>
      </section>

      <section className="pdp-final" id="buy"><p>Precision care, wherever you drive.</p><h2>Make clean the default.</h2><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Choose your AutoCare set <span>→</span></a></section>

      <footer className="pdp-footer"><Link className="wordmark" href="/">LUMINOIRE</Link><p>Clean smarter. Drive better.</p><a href="mailto:support@luminoire.us">support@luminoire.us</a><span>© 2026 Luminoire</span></footer>

      <div className={`drawer-backdrop ${cartOpen ? "visible" : ""}`} onClick={() => setCartOpen(false)} />
      <aside className={`cart-drawer ${cartOpen ? "open" : ""}`} aria-hidden={!cartOpen} aria-label="Shopping bag">
        <div className="drawer-header"><h2>Your bag</h2><button type="button" onClick={() => setCartOpen(false)}>Close</button></div>
        {cartUnits ? <><div className="cart-product"><div className="cart-thumb"><Image src="/product/product-hero.png" alt="" fill sizes="130px" /></div><div><h3>Luminoire AutoCare</h3><p>{bundle.label} · {cartUnits} unit{cartUnits > 1 ? "s" : ""}</p><strong>${bundle.price.toFixed(2)}</strong></div></div><div className="drawer-total"><div><span>Subtotal</span><strong>${bundle.price.toFixed(2)}</strong></div><p>{bundle.price >= 50 ? "Complimentary U.S. shipping applied." : "Shipping calculated at checkout."}</p><button type="button">Continue to checkout <span>→</span></button></div></> : <div className="empty-cart"><p>Your bag is ready when you are.</p><button type="button" onClick={() => setCartOpen(false)}>Continue shopping</button></div>}
      </aside>

      <div className={`mobile-atc ${showMobileAtc ? "" : "is-hidden"}`} aria-hidden={!showMobileAtc}><div><span>{bundle.label}</span><strong>${bundle.price.toFixed(2)}</strong></div><button type="button" onClick={addToCart}>Add to bag</button></div>
    </main>
  );
}

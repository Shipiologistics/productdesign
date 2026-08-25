"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";

const features = [
  { number: "01", title: "Cabin detailing", body: "Reach seat rails, stitching and console seams without dragging a shop vacuum across the driveway.", image: "/images/luminoire-cleaning-light.png", alt: "Cleaning a light car interior with Luminoire AutoCare" },
  { number: "02", title: "The everyday reset", body: "Crumbs, pet hair and beach-day grit disappear before they have time to settle in.", image: "/images/luminoire-cleaning-dark.png", alt: "Cleaning a dark car interior with Luminoire AutoCare" },
  { number: "03", title: "Precision air", body: "Reverse the airflow to clear vents, keyboards and hard-to-reach surfaces with controlled power.", image: "/images/luminoire-blow-mode.png", alt: "Using Luminoire AutoCare air mode to clear leaves" },
];

const faqs = [
  ["How long does one charge last?", "Up to 30 minutes in Eco mode—enough for a full interior on most cars. Max mode draws more power for stubborn spots. A full USB-C charge takes 3–4 hours."],
  ["Does it handle pet hair and sand?", "Yes. Max mode reaches 19,500Pa to lift hair and grit from fabric. Pair it with the brush head for upholstery and the crevice tool along seat rails."],
  ["How do I clean the filter?", "Twist off the dust cup, remove the HEPA element and rinse it under the tap. Let it dry completely before reinstalling. A second filter is included so you can keep cleaning."],
  ["Where do you ship?", "We ship across the United States. Orders leave within 1–2 business days and tracking is emailed as soon as your parcel moves."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [cartQuantity, setCartQuantity] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setCartOpen(false); setMenuOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const addToCart = () => {
    setCartQuantity((current) => current + quantity);
    setCartOpen(true);
  };

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <main>
      <div className="announcement">Complimentary U.S. shipping on orders over $50</div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Luminoire home">LUMINOIRE</a>
        <nav aria-label="Main navigation">
          <a href="#product">The AutoCare</a>
          <a href="#technology">Technology</a>
          <a href="#story">Our Story</a>
        </nav>
        <div className="header-actions">
          <button className="bag-button" type="button" onClick={() => setCartOpen(true)} aria-label={`Open bag with ${cartQuantity} items`}>Bag <span>{cartQuantity}</span></button>
          <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">{menuOpen ? "Close" : "Menu"}</button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="#product" onClick={() => setMenuOpen(false)}>The AutoCare</a>
          <a href="#technology" onClick={() => setMenuOpen(false)}>Technology</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
        </nav>
      )}

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Precision care, wherever you drive</p>
          <h1>Your car deserves better than a quick clean.</h1>
          <p className="hero-lede">Pro-level suction and precision air in one beautifully compact tool. Designed for drivers who notice every detail.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#product">Discover AutoCare</a>
            <a className="text-link" href="#technology">Explore the engineering <span aria-hidden="true">→</span></a>
          </div>
          <div className="hero-proof" aria-label="Product highlights"><span>19,500 Pa</span><span>30 min runtime</span><span>2-in-1 airflow</span></div>
        </div>
        <div className="hero-visual">
          <Image src="/images/luminoire-hero.png" alt="Luminoire AutoCare handheld vacuum in a warm studio setting" fill priority sizes="(max-width: 900px) 100vw, 56vw" />
          <div className="image-note"><span>01</span><p>AutoCare Vacuum + Air Duster</p></div>
        </div>
      </section>

      <section className="brand-line" aria-label="Brand statement"><p>Engineered for the interior.</p><p>Ready for everything else.</p></section>

      <section className="use-section" aria-labelledby="built-title">
        <div className="section-heading"><p className="eyebrow">Built for real life</p><h2 id="built-title">The small messes<br />never stay small.</h2><p>AutoCare lives in your door pocket, not the back of the garage. Reach for it the second life leaves a mark.</p></div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-image"><Image src={feature.image} alt={feature.alt} fill sizes="(max-width: 800px) 100vw, 33vw" /></div>
              <div className="feature-caption"><span>{feature.number}</span><div><h3>{feature.title}</h3><p>{feature.body}</p></div></div>
            </article>
          ))}
        </div>
      </section>

      <section className="technology" id="technology">
        <div className="technology-intro"><p className="eyebrow">Inside AutoCare</p><h2>Compact without compromise.</h2><p>Most handhelds make you choose between something portable and something useful. Luminoire is engineered around the performance that matters—then pared back to fit in one hand.</p></div>
        <div className="tech-visual"><Image src="/images/luminoire-hero.png" alt="Detailed view of the Luminoire AutoCare tool" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div className="tech-specs">
          <article><strong>19,500</strong><span>Pa max suction</span><p>Two power modes lift surface dust and embedded grit without a cord.</p></article>
          <article><strong>130</strong><span>W brushless motor</span><p>Efficient, consistent pull from the first seat to the final seam.</p></article>
          <article><strong>30</strong><span>Minutes cordless</span><p>A 5000mAh cell, recharged over the same USB-C cable you already carry.</p></article>
          <article><strong>02</strong><span>Washable filters</span><p>Rinse one and run the other while it dries. No disposable filter habit.</p></article>
        </div>
      </section>

      <section className="product-section" id="product">
        <div className="product-gallery">
          <div className="product-main"><Image src="/images/luminoire-hero.png" alt="Luminoire AutoCare cordless vacuum" fill sizes="(max-width: 900px) 100vw, 52vw" /></div>
          <div className="product-mini"><Image src="/images/luminoire-cleaning-dark.png" alt="AutoCare used on a dark interior" fill sizes="25vw" /></div>
          <div className="product-mini"><Image src="/images/luminoire-blow-mode.png" alt="AutoCare used in air mode" fill sizes="25vw" /></div>
        </div>
        <div className="purchase-panel">
          <p className="eyebrow">The complete system</p>
          <h2>Luminoire AutoCare</h2>
          <p className="product-subtitle">Cordless Vacuum + Precision Air Duster</p>
          <div className="price"><span>$38.99</span><small>USD</small></div>
          <p className="purchase-copy">One compact tool for the car, home and desk—with every attachment, two washable HEPA filters and a fitted storage bag included.</p>
          <ul className="included-list"><li>AutoCare handheld unit</li><li>6 precision attachments</li><li>2 washable HEPA filters</li><li>USB-C charging cable</li><li>Premium storage bag</li></ul>
          <div className="purchase-row">
            <div className="quantity-control" aria-label="Quantity selector"><button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">−</button><span>{quantity}</span><button type="button" onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity">+</button></div>
            <button className="add-button" type="button" onClick={addToCart}>Add to bag — ${(38.99 * quantity).toFixed(2)}</button>
          </div>
          <div className="purchase-assurance"><span>30-day returns</span><span>Secure checkout</span><span>U.S. support</span></div>
        </div>
      </section>

      <section className="story-section" id="story">
        <p className="eyebrow">The Luminoire standard</p>
        <div className="story-grid"><h2>Made by people who have spent a decade noticing the details.</h2><div><p>Luminoire began in the automotive industry, across thousands of vehicles and one recurring frustration: the tools small enough to keep close rarely worked hard enough to earn their place.</p><p>So we went back to what matters—motor performance, battery efficiency, filtration and ergonomics. The result is a tool meant to impress every time you reach for it, not only when you open the box.</p><a className="text-link" href="#product">Meet AutoCare <span aria-hidden="true">→</span></a></div></div>
      </section>

      <section className="faq-section">
        <div><p className="eyebrow">Care & questions</p><h2>Everything you need to know.</h2><p className="faq-intro">Need something else? We reply within 24 hours at <a href="mailto:support@luminoire.us">support@luminoire.us</a>.</p></div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <article className={`faq-item ${activeFaq === index ? "open" : ""}`} key={question}>
              <button type="button" onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}><span>{question}</span><b aria-hidden="true">{activeFaq === index ? "−" : "+"}</b></button>
              <div className="faq-answer"><p>{answer}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="newsletter">
        <p className="eyebrow">From the driver’s seat</p>
        <h2>{subscribed ? "You’re on the list." : "Care notes, product drops and no clutter."}</h2>
        {!subscribed && <form onSubmit={subscribe}><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" required placeholder="Email address" /><button type="submit">Join the list <span aria-hidden="true">→</span></button></form>}
      </section>

      <footer>
        <div className="footer-brand"><a className="wordmark" href="#top">LUMINOIRE</a><p>Clean smarter. Drive better.</p></div>
        <div><h3>Explore</h3><a href="#product">AutoCare</a><a href="#technology">Technology</a><a href="#story">Our Story</a><a href="#top">FAQ</a></div>
        <div><h3>Support</h3><a href="mailto:support@luminoire.us">Contact</a><a href="#top">Shipping</a><a href="#top">Returns</a><a href="#top">Track order</a></div>
        <div className="footer-contact"><h3>Questions?</h3><a href="mailto:support@luminoire.us">support@luminoire.us</a><a href="tel:+18632663410">+1 (863) 266-3410</a></div>
        <div className="footer-bottom"><span>© 2026 Luminoire</span><span>Designed for the drive.</span></div>
      </footer>

      <div className={`drawer-backdrop ${cartOpen ? "visible" : ""}`} onClick={() => setCartOpen(false)} aria-hidden="true" />
      <aside className={`cart-drawer ${cartOpen ? "open" : ""}`} aria-hidden={!cartOpen} aria-label="Shopping bag">
        <div className="drawer-header"><h2>Your bag</h2><button type="button" onClick={() => setCartOpen(false)}>Close</button></div>
        {cartQuantity > 0 ? <><div className="cart-product"><div className="cart-thumb"><Image src="/images/luminoire-hero.png" alt="" fill sizes="120px" /></div><div><h3>AutoCare Vacuum + Air Duster</h3><p>Complete system · Black</p><strong>${(38.99 * cartQuantity).toFixed(2)}</strong><div className="drawer-quantity"><button type="button" onClick={() => setCartQuantity(Math.max(0, cartQuantity - 1))}>−</button><span>{cartQuantity}</span><button type="button" onClick={() => setCartQuantity(cartQuantity + 1)}>+</button></div></div></div><div className="drawer-total"><div><span>Subtotal</span><strong>${(38.99 * cartQuantity).toFixed(2)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button type="button">Continue to checkout <span>→</span></button></div></> : <div className="empty-cart"><p>Your bag is ready when you are.</p><button type="button" onClick={() => { setCartOpen(false); document.querySelector("#product")?.scrollIntoView(); }}>Explore AutoCare</button></div>}
      </aside>
    </main>
  );
}

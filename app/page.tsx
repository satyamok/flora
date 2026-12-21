import Image from "next/image";
import Header from "@/components/Header";
import { InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { collections, faqs, photos, site, whatsappLink } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "JewelryStore",
      "@id": `${site.url}/#store`,
      name: site.name,
      alternateName: ["Flora", "Flora Artificial Jewellery Store", "Flora Jewels Indore"],
      description: site.description,
      slogan: site.tagline,
      url: site.url,
      telephone: site.phoneE164,
      image: [`${site.url}/images/flora-jewels-storefront-indore.jpg`, ...photos.slice(0, 4).map((p) => `${site.url}${p.src}`)],
      logo: `${site.url}/images/flora-jewels-storefront-indore.jpg`,
      priceRange: "₹",
      currenciesAccepted: "INR",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        addressCountry: site.address.country,
      },
      hasMap: site.mapsLink,
      sameAs: [site.instagram],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.phoneE164,
        contactType: "customer service",
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

async function Year() {
  "use cache";
  return new Date().getFullYear();
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="container hero__inner">
            <div className="hero__text">
              <p className="eyebrow">Indore&apos;s Biggest Artificial Jewellery Store</p>
              <h1>
                Artificial Jewellery for <em>Every Moment</em>
              </h1>
              <p className="hero__lead">
                Elegant. Timeless. Affordable. Discover kundan sets, chokers, pearls, earrings, neck chains and
                more at Flora Jewels, Bank Colony, Indore.
              </p>
              <div className="hero__actions">
                <a className="btn btn--wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
                <a className="btn btn--outline" href="#visit">
                  <PinIcon size={20} /> Visit the Store
                </a>
              </div>
              <ul className="hero__badges">
                <li>💎 Huge Collection</li>
                <li>🌸 New Arrivals Daily</li>
                <li>✨ Budget Friendly</li>
              </ul>
            </div>
            <div className="hero__media">
              <div className="hero__frame hero__frame--main">
                <Image
                  src="/images/bridal-necklace-set-flora-jewels.jpg"
                  alt="Bridal necklace set showcased at Flora Jewels, Indore"
                  width={360}
                  height={640}
                  preload
                  sizes="(max-width: 900px) 60vw, 360px"
                />
              </div>
              <div className="hero__frame hero__frame--side">
                <Image
                  src="/images/floral-statement-necklace-set.jpg"
                  alt="Floral statement necklace set at Flora Jewels"
                  width={360}
                  height={640}
                  sizes="(max-width: 900px) 40vw, 240px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* OFFER */}
        <section className="offer" aria-label="Launch offer">
          <div className="container offer__inner">
            <p className="offer__tag">Launch Offer</p>
            <p className="offer__text">
              Buy items worth <strong>₹199</strong> &amp; get items worth <strong>₹209 FREE</strong>
            </p>
            <a className="btn btn--light" href={whatsappLink("Hi Flora! I want to know more about the launch offer.")} target="_blank" rel="noopener noreferrer">
              Claim on WhatsApp
            </a>
          </div>
        </section>

        {/* COLLECTIONS */}
        <section id="collections" className="section">
          <div className="container">
            <header className="section__head">
              <p className="eyebrow">Shop by Category</p>
              <h2>Our Collections</h2>
              <p>From dainty everyday pieces to statement bridal sets: something for every look and budget.</p>
            </header>
            <div className="collections">
              {collections.map((c) => (
                <article key={c.name} className="card">
                  <div className="card__img">
                    <Image src={c.img} alt={`${c.name} collection at Flora Jewels Indore`} fill sizes="(max-width: 600px) 50vw, 25vw" />
                  </div>
                  <div className="card__body">
                    <h3>{c.name}</h3>
                    <p>{c.text}</p>
                    <a href={whatsappLink(c.msg)} target="_blank" rel="noopener noreferrer" className="card__link">
                      Enquire now →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section id="gallery" className="section section--blush">
          <div className="container">
            <header className="section__head">
              <p className="eyebrow">Fresh from Instagram</p>
              <h2>Latest Arrivals</h2>
              <p>
                A peek at what&apos;s new in store. Follow{" "}
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a> for daily drops.
              </p>
            </header>
            <ul className="gallery">
              {photos.map((p) => (
                <li key={p.src} className="gallery__item">
                  <a href={p.reel} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${p.title} on Instagram`}>
                    <Image src={p.src} alt={p.alt} width={360} height={640} sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw" />
                    <span className="gallery__caption">{p.title}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="center">
              <a className="btn btn--outline" href={site.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> Follow on Instagram
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="container about">
            <div className="about__media">
              <Image
                src="/images/flora-jewels-indore-store-earrings-wall.jpg"
                alt="Inside Flora Jewels store in Bank Colony, Indore"
                width={360}
                height={640}
                sizes="(max-width: 900px) 70vw, 360px"
              />
            </div>
            <div className="about__text">
              <p className="eyebrow">About Flora</p>
              <h2>Wear Your Shine ✨</h2>
              <p>
                Flora is Indore&apos;s biggest artificial jewellery store, with walls full of earrings, neck chains,
                bracelets, rings and statement sets. We bring you on-trend, Pinterest-worthy designs and
                classic kundan, polki and pearl pieces, all at prices that let you shine every day.
              </p>
              <p>
                Whether you&apos;re dressing up for a wedding, a festival, college or the office, our team will help
                you find the perfect piece. Walk in or simply send us a WhatsApp message to order.
              </p>
              <ul className="features">
                <li><strong>Earrings</strong><span>Jhumkas, studs &amp; hoops</span></li>
                <li><strong>Necklaces</strong><span>Kundan, polki &amp; pearls</span></li>
                <li><strong>Everyday</strong><span>Chains, rings &amp; bracelets</span></li>
                <li><strong>Accessories</strong><span>Vintage watches &amp; more</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* VISIT */}
        <section id="visit" className="section section--blush">
          <div className="container visit">
            <div className="visit__info">
              <p className="eyebrow">Visit Us</p>
              <h2>Come Shop in Store</h2>
              <address>
                <p className="visit__row"><PinIcon /> <span><strong>Flora – Artificial Jewellery Store</strong><br />{site.address.full}</span></p>
                <p className="visit__row"><PhoneIcon /> <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a></p>
                <p className="visit__row"><WhatsAppIcon /> <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {site.phoneDisplay}</a></p>
                <p className="visit__row"><InstagramIcon /> <a href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a></p>
              </address>
              <div className="hero__actions">
                <a className="btn btn--primary" href={site.mapsLink} target="_blank" rel="noopener noreferrer">Get Directions</a>
                <a className="btn btn--wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Message Us</a>
              </div>
            </div>
            <div className="visit__map">
              <iframe
                title="Map showing Flora Jewels at 121 Bank Colony, Narendra Tiwari Marg, Indore"
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section">
          <div className="container narrow">
            <header className="section__head">
              <p className="eyebrow">Good to Know</p>
              <h2>Frequently Asked Questions</h2>
            </header>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <div>
            <p className="logo"><span className="logo__name">Flora</span><span className="logo__sub">Jewels · Indore</span></p>
            <p className="footer__muted">Indore&apos;s biggest artificial jewellery store. Elegant • Timeless</p>
          </div>
          <div>
            <h3>Contact</h3>
            <p className="footer__muted">{site.address.full}</p>
            <p><a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a></p>
          </div>
          <div>
            <h3>Follow</h3>
            <p><a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram {site.instagramHandle}</a></p>
            <p><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
          </div>
        </div>
        <p className="footer__copy">© <Year /> Flora Jewels, Indore. All rights reserved.</p>
      </footer>

      <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Flora Jewels on WhatsApp">
        <WhatsAppIcon size={30} />
      </a>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { scheduleUrl } from "../lib/seo";

function ArrowIcon() {
  return (
    <span className="cta-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M5 12H19"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13 5L20 12L13 19"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function ScheduleLink({ className, children }) {
  return (
    <a className={className} href={scheduleUrl} rel="noopener noreferrer" target="_blank">
      {children}
      <ArrowIcon />
    </a>
  );
}

function TopicLinks({ links }) {
  if (!links?.length) return null;
  return (
    <ul className="topic-links">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href}>{link.label}</Link>
        </li>
      ))}
    </ul>
  );
}

function TextSection({ section }) {
  return (
    <section className="intro-section intro-section--text-only topic-section" id={section.id}>
      <div className="intro-content">
        {section.eyebrow ? <p className="intro-eyebrow">{section.eyebrow}</p> : null}
        <h2>{section.heading}</h2>
        {section.paragraphs?.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {section.list?.length ? (
          <ul className="intro-list">
            {section.list.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        <TopicLinks links={section.links} />
      </div>
    </section>
  );
}

export default function TopicPage({
  eyebrow,
  title,
  heroBody,
  intro,
  sections = [],
  cards,
  faqs = [],
  pricing,
  related,
  showLocation = true,
  locationHeading = "Visit Our Wheat Ridge Location",
  children,
}) {
  const faqSchema = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;

  return (
    <div>
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-content">
            <p className="hero-eyebrow">{eyebrow}</p>
            <h1 className="hero-title">{title}</h1>
            <p className="hero-body">{heroBody}</p>
            <ScheduleLink className="hero-cta">SCHEDULE A CONSULTATION</ScheduleLink>
          </div>
        </div>
      </section>

      {intro ? (
        <section className={`intro-section${intro.image ? "" : " intro-section--text-only"}`}>
          {intro.image ? (
            <div className="intro-media">
              <Image
                src={intro.image.src}
                alt={intro.image.alt}
                width={intro.image.width}
                height={intro.image.height}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
          ) : null}
          <div className="intro-content">
            {intro.eyebrow ? <p className="intro-eyebrow">{intro.eyebrow}</p> : null}
            <h2>{intro.heading}</h2>
            {intro.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {intro.listLabel ? <p className="intro-eyebrow">{intro.listLabel}</p> : null}
            {intro.list?.length ? (
              <ul className="intro-list">
                {intro.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            <Link className="intro-cta" href="/contact">
              ASK A QUESTION
              <ArrowIcon />
            </Link>
          </div>
        </section>
      ) : null}

      {cards ? (
        <section className="services-section">
          <div className="services-header is-centered">
            <h2 className="services-heading">{cards.heading}</h2>
            {cards.copy ? (
              <div className="services-copy">
                <p>{cards.copy}</p>
              </div>
            ) : null}
          </div>
          <div className="services-grid">
            {cards.items.map((card) => (
              <article className="service-card topic-card" key={card.title}>
                <div className="service-body">
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                  {card.href ? (
                    <Link className="service-link" href={card.href}>
                      {card.linkLabel || "LEARN MORE"}
                      <ArrowIcon />
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {children}

      {sections.map((section) => (
        <TextSection key={section.heading} section={section} />
      ))}

      {faqs.length ? (
        <section className="faq-section">
          <div className="faq-inner">
            <h2>FAQ</h2>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <div className="faq-list">
              {faqs.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {pricing ? (
        <section className="pricing-section">
          <div className="pricing-header">
            <p className="pricing-eyebrow">Get Started Today</p>
            <h2>Book An Appointment Now</h2>
          </div>
          <div className={`pricing-cards${pricing.cards.length === 1 ? " single" : ""}`}>
            {pricing.cards.map((card) => (
              <article className="pricing-card" key={card.heading}>
                <h3>{card.heading}</h3>
                <ul>
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ScheduleLink className="service-link">SCHEDULE NOW</ScheduleLink>
              </article>
            ))}
          </div>
          {pricing.notes?.length ? (
            <div className="pricing-note">
              {pricing.notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      {related?.links?.length ? (
        <section className="intro-section intro-section--text-only topic-section">
          <div className="intro-content">
            <h2>{related.heading}</h2>
            <TopicLinks links={related.links} />
          </div>
        </section>
      ) : null}

      {showLocation ? (
        <section className="map-section">
          <div className="map-header">
            <h2>{locationHeading}</h2>
            <p>
              6500 W 44th Ave, Wheat Ridge, CO 80033 ·{" "}
              <a href="tel:+17202327036">720-232-7036</a>
            </p>
          </div>
          <div className="map-frame">
            <iframe
              title="3 Pillars Holistic Health location"
              src="https://www.google.com/maps?q=6500%20W%2044th%20Ave%2C%20Wheat%20Ridge%2C%20CO%2080033&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      ) : null}
    </div>
  );
}

export { ArrowIcon };

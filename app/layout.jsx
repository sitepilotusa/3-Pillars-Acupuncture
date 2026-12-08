import "./globals.css";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import Header from "./components/Header";
import { baseMetadata, businessName, defaultImage, siteUrl } from "./lib/seo";
import Script from "next/script";
import { preload } from "react-dom";
import { conditionPages, servicePages } from "./lib/site-content";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata = baseMetadata;

const serviceSchema = [
  { name: "Acupuncture", path: "/acupuncture" },
  { name: "Cupping", path: "/cupping" },
  { name: "Ayurveda", path: "/ayurveda" },
  { name: "Herbal Medicine", path: "/herbal-medicine" },
  { name: "Nutrition Therapy", path: "/nutrition-therapy" },
].map((service) => ({
  "@type": "MedicalTherapy",
  name: service.name,
  url: `${siteUrl}${service.path}`,
}));

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${siteUrl}#localbusiness`,
  name: businessName,
  alternateName: "3 Pillars Acupuncture & Holistic Health",
  url: siteUrl,
  description:
    "Acupuncture, Ayurveda, herbal medicine, and nutrition therapy in Wheat Ridge, CO. Personalized holistic care and wellness services.",
  image: defaultImage,
  logo: `${siteUrl}/assets/images/3-Pillars-Logo-V-2.png`,
  telephone: "+1-720-232-7036",
  email: "alana@3pillarsholistichealth.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6500 W 44th Ave",
    addressLocality: "Wheat Ridge",
    addressRegion: "CO",
    postalCode: "80033",
    addressCountry: "US",
  },
  areaServed: ["Wheat Ridge", "Arvada", "Lakewood", "Golden", "Denver"].map((city) => ({
    "@type": "City",
    name: `${city}, CO`,
  })),
  availableService: serviceSchema,
  employee: {
    "@type": "Person",
    name: "Alana Foeller",
    jobTitle: "Licensed Acupuncturist",
    url: `${siteUrl}/about`,
  },
  sameAs: [
    "https://www.facebook.com/people/3-Pillars-Acupuncture-Holistic-Health/61558587860628/",
    "https://www.instagram.com/3pillarsholistichealth/",
  ],
};

const SITEPILOT_POSTHOG_TOKEN = "phc_n6Lz7n84pwzx3znBRdr6WizGostEeXkmnfCykSdzLg69";
const SITEPILOT_POSTHOG_HOST = "https://us.i.posthog.com";
const SITEPILOT_ANALYTICS_METADATA = {
  sitepilot_client_id: "3pillars",
  sitepilot_client_name: "3 Pillars Acupuncture & Holistic Health",
  sitepilot_site_domain: "www.3pillarsholistichealth.com",
  sitepilot_environment: "production",
};

function buildSitePilotPageviewScript() {
  return `
    (() => {
      const token = ${JSON.stringify(SITEPILOT_POSTHOG_TOKEN)};
      const endpoint = ${JSON.stringify(SITEPILOT_POSTHOG_HOST + "/e/")};
      const siteMetadata = ${JSON.stringify(SITEPILOT_ANALYTICS_METADATA)};
      const distinctIdKey = "sitepilot_posthog_distinct_id";
      const sessionIdKey = "sitepilot_posthog_session_id";
      let lastCapturedUrl = null;

      function randomId() {
        return window.crypto && "randomUUID" in window.crypto
          ? window.crypto.randomUUID()
          : String(Date.now()) + "-" + Math.random().toString(16).slice(2);
      }

      function getStoredId(storage, key) {
        try {
          const existing = storage.getItem(key);
          if (existing) return existing;
          const next = randomId();
          storage.setItem(key, next);
          return next;
        } catch {
          return randomId();
        }
      }

      function getDeviceType() {
        const ua = navigator.userAgent || "";
        if (/ipad|tablet|playbook|silk/i.test(ua)) return "Tablet";
        if (/mobile|iphone|ipod|android.*mobile|blackberry|phone/i.test(ua)) return "Mobile";
        return "Desktop";
      }

      function getReferringDomain(referrer) {
        try {
          return referrer ? new URL(referrer).hostname : "";
        } catch {
          return "";
        }
      }

      function getBaseProperties(lib) {
        const referrer = document.referrer || "";
        return {
          token,
          $current_url: window.location.href,
          $host: window.location.hostname,
          $pathname: window.location.pathname,
          $lib: lib,
          $session_id: getStoredId(window.sessionStorage, sessionIdKey),
          $device_type: getDeviceType(),
          $raw_user_agent: navigator.userAgent,
          $browser_language: navigator.language,
          $browser_language_prefix: navigator.language ? navigator.language.split("-")[0] : "",
          $referrer: referrer,
          $referring_domain: getReferringDomain(referrer),
          $screen_height: window.screen.height,
          $screen_width: window.screen.width,
          $viewport_height: window.innerHeight,
          $viewport_width: window.innerWidth,
          title: document.title,
          ...siteMetadata,
        };
      }

      function sendEvent(eventName, properties, lib) {
        if (!eventName || typeof eventName !== "string") return;
        const payload = JSON.stringify({
          api_key: token,
          event: eventName,
          distinct_id: getStoredId(window.localStorage, distinctIdKey),
          properties: {
            ...getBaseProperties(lib),
            ...(properties && typeof properties === "object" ? properties : {}),
          },
        });

        if (navigator.sendBeacon) {
          const sent = navigator.sendBeacon(endpoint, new Blob([payload], { type: "application/json" }));
          if (sent) return;
        }

        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
          mode: "cors",
        }).catch(() => {});
      }

      function capturePageview() {
        const currentUrl = window.location.href;
        if (currentUrl === lastCapturedUrl) return;
        lastCapturedUrl = currentUrl;
        sendEvent("$pageview", {}, "sitepilot-direct-pageview");
      }

      function parseInlineProperties(raw) {
        if (!raw) return {};
        try {
          const parsed = JSON.parse(raw);
          return parsed && typeof parsed === "object" ? parsed : {};
        } catch {
          return {};
        }
      }

      function captureCustomEvent(eventName, properties) {
        sendEvent(eventName, properties || {}, "sitepilot-direct-custom-event");
      }

      window.sitepilotTrack = captureCustomEvent;

      function isAcusimpleAppointmentUrl(href) {
        if (!href) return false;
        try {
          const url = new URL(href, window.location.href);
          return url.hostname === "acusimple.com" && url.pathname === "/access/10025/";
        } catch {
          return false;
        }
      }

      function buildClickProperties(clicked, href) {
        const section = clicked.closest("section[id]");
        return {
          ...parseInlineProperties(clicked.getAttribute("data-sitepilot-properties")),
          cta_text: (clicked.textContent || "").trim().replace(/\s+/g, " ").slice(0, 120),
          destination_url: href,
          link_url: href,
          page_path: window.location.pathname,
          page_section: section ? section.id : "",
          element_tag: clicked.tagName.toLowerCase(),
        };
      }

      document.addEventListener("click", (event) => {
        const eventTarget = event.target instanceof Element ? event.target : null;
        if (!eventTarget) return;

        const explicitTrackingElement = eventTarget.closest("[data-sitepilot-event]");
        const anchorElement = eventTarget.closest("a[href]");
        const clicked = explicitTrackingElement || anchorElement;
        if (!clicked) return;

        const href = anchorElement instanceof HTMLAnchorElement
          ? anchorElement.href
          : clicked.getAttribute("href") || "";
        const eventName = explicitTrackingElement
          ? explicitTrackingElement.getAttribute("data-sitepilot-event")
          : isAcusimpleAppointmentUrl(href)
            ? "appointment button clicked"
            : "";

        if (!eventName) return;

        const properties = buildClickProperties(clicked, href);
        if (!explicitTrackingElement && isAcusimpleAppointmentUrl(href)) {
          properties.conversion_type = "appointment_scheduler";
          properties.appointment_provider = "Acusimple";
          properties.link_group = "primary_conversion";
        }

        captureCustomEvent(eventName, properties);
      });

      capturePageview();

      const originalPushState = history.pushState;
      const originalReplaceState = history.replaceState;
      history.pushState = function pushState() {
        const result = originalPushState.apply(this, arguments);
        setTimeout(capturePageview, 0);
        return result;
      };
      history.replaceState = function replaceState() {
        const result = originalReplaceState.apply(this, arguments);
        setTimeout(capturePageview, 0);
        return result;
      };
      window.addEventListener("popstate", () => setTimeout(capturePageview, 0));
    })();
  `;
}

export default function RootLayout({ children }) {
  // The hero background image is the largest element on most pages; fetch it early.
  preload("/assets/images/3-pillars-hero.webp", { as: "image", fetchPriority: "high" });

  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} ${playfair.variable}`}>
        <Script
          id="sitepilot-posthog-pageviews"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: buildSitePilotPageviewScript() }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Header />
        <main>{children}</main>
        <footer
          className="site-footer"
          itemScope
          itemType="https://schema.org/LocalBusiness"
        >
          <div className="footer-inner">
            <div className="footer-brand">
              <Image
                src="/assets/images/3-Pillars-Logo-V-2.png"
                alt="3 Pillars Holistic Health"
                width={567}
                height={233}
                sizes="140px"
              />
              <p className="footer-name" itemProp="name">
                3 Pillars Acupuncture & Holistic Health
              </p>
              <p className="footer-tagline">
                Acupuncture, herbal medicine, and holistic wellness in Wheat Ridge,
                CO.
              </p>
            </div>

            <div className="footer-contact">
              <p className="footer-heading">Visit</p>
              <address
                className="footer-address"
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <span itemProp="streetAddress">6500 W 44th Ave</span>
                <span>
                  <span itemProp="addressLocality">Wheat Ridge</span>,
                  <span itemProp="addressRegion"> CO</span>
                  <span itemProp="postalCode"> 80033</span>
                </span>
              </address>
              <p className="footer-subtext">Appointments by consultation.</p>
              <div className="footer-contact-links">
                <a className="footer-contact-link" href="mailto:alana@3pillarsholistichealth.com">
                  <span className="footer-contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 6h16v12H4z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                      <path
                        d="m4 7 8 6 8-6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  alana@3pillarsholistichealth.com
                </a>
                <a className="footer-contact-link" href="tel:+17202327036">
                  <span className="footer-contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M7 4h4l2 4-3 2a12 12 0 0 0 5 5l2-3 4 2v4c0 1.1-.9 2-2 2-8.3 0-15-6.7-15-15 0-1.1.9-2 2-2Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  720-232-7036
                </a>
                <div className="footer-socials">
                  <a
                    className="footer-social-link"
                    href="https://www.facebook.com/people/3-Pillars-Acupuncture-Holistic-Health/61558587860628/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="3 Pillars on Facebook"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M13 9.5V8c0-.6.4-1 1-1h1.5V5H14c-2 0-3.5 1.5-3.5 3.5v1H9v2.5h1.5V19H13v-7H15l.5-2.5H13Z" />
                    </svg>
                  </a>
                  <a
                    className="footer-social-link"
                    href="https://www.instagram.com/3pillarsholistichealth/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="3 Pillars on Instagram"
                  >
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect
                        x="5"
                        y="5"
                        width="14"
                        height="14"
                        rx="4"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="3.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <circle cx="16.5" cy="7.5" r="1" fill="currentColor" />
                    </svg>
                  </a>
                </div>
              </div>
              <a
                className="footer-cta"
                href="https://acusimple.com/access/10025/#/appointments/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Schedule Now
              </a>
            </div>

            <div className="footer-nav">
              <p className="footer-heading">Services</p>
              <nav aria-label="Footer services">
                {servicePages.map((page) => (
                  <Link href={page.href} key={page.href}>
                    {page.label}
                  </Link>
                ))}
                <Link href="/acupuncture-lakewood-co">Acupuncture Near Lakewood</Link>
              </nav>
            </div>

            <div className="footer-nav">
              <p className="footer-heading">Conditions</p>
              <nav aria-label="Footer conditions">
                {conditionPages.map((page) => (
                  <Link href={page.href} key={page.href}>
                    {page.label}
                  </Link>
                ))}
                <Link href="/conditions">All Conditions</Link>
              </nav>
            </div>

            <div className="footer-nav">
              <p className="footer-heading">Explore</p>
              <nav aria-label="Footer navigation">
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/community-partners">Community Partners</Link>
              </nav>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 3 Pillars Acupuncture & Holistic Health. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

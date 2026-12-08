import TopicPage from "../components/TopicPage";
import { createPageMetadata } from "../lib/seo";
import { acupunctureFaqs, alanaIntro, conditionPages, nihStatement } from "../lib/site-content";

export const metadata = createPageMetadata({
  absoluteTitle: "Acupuncture Near Lakewood, CO | 3 Pillars Holistic Health",
  description:
    "Acupuncture near Lakewood, CO: 3 Pillars Holistic Health offers acupuncture, cupping, Ayurveda and herbal medicine at 6500 W 44th Ave, Wheat Ridge.",
  path: "/acupuncture-lakewood-co",
});

export default function LakewoodPage() {
  return (
    <TopicPage
      eyebrow="SERVING LAKEWOOD, CO"
      title="Acupuncture Near Lakewood, CO"
      heroBody="3 Pillars Holistic Health offers acupuncture, cupping, Ayurveda, herbal medicine and nutrition therapy at our Wheat Ridge clinic, next door to Lakewood."
      intro={{
        image: {
          src: "/assets/images/accupuncture_img_intro.png",
          alt: "Acupuncture treatment at 3 Pillars Holistic Health",
          width: 461,
          height: 500,
        },
        eyebrow: "Lakewood & Wheat Ridge",
        heading: "Acupuncture for Lakewood Residents",
        paragraphs: [
          "Our clinic at 6500 W 44th Ave in Wheat Ridge serves clients from Lakewood, Arvada, Golden and the west Denver metro.",
          "At 3 Pillars Holistic Health we believe that healthcare should address body, mind, and spirit which is why your story matters as much as your symptoms.",
          alanaIntro,
        ],
      }}
      cards={{
        heading: "Services for Lakewood Clients",
        items: [
          {
            title: "Acupuncture",
            text: `3 Pillars specializes in “Balance Method Acupuncture.” ${nihStatement}`,
            href: "/acupuncture",
          },
          {
            title: "Cupping",
            text: "Cupping has been used to enhance recovery time and soothe sore muscles for many athletes making it a popular therapy among weekend warriors as well as Olympic athletes.",
            href: "/cupping",
          },
          {
            title: "Ayurveda, Herbs & Nutrition",
            text: "Personalized Ayurvedic care, custom Chinese herbal formulas, and nutrition therapy with a focus on food as medicine and whole food clean eating.",
            href: "/ayurveda",
          },
        ],
      }}
      faqs={[acupunctureFaqs.prepare, acupunctureFaqs.howLong, acupunctureFaqs.hurt]}
      related={{ heading: "Conditions Alana Treats", links: conditionPages }}
      locationHeading="Our Clinic Near Lakewood"
    />
  );
}

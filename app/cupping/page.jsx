import TopicPage from "../components/TopicPage";
import { createPageMetadata } from "../lib/seo";
import { alanaIntro, conditionPages, fsaNote } from "../lib/site-content";

export const metadata = createPageMetadata({
  absoluteTitle: "Cupping Therapy in Wheat Ridge, CO | 3 Pillars",
  description:
    "Cupping therapy in Wheat Ridge, CO with Alana Foeller, L.Ac. Glass or plastic cups increase circulation and soothe sore muscles. 30-minute cupping visits.",
  path: "/cupping",
});

export default function CuppingPage() {
  return (
    <TopicPage
      eyebrow="CUPPING THERAPY"
      title="Cupping in Wheat Ridge, CO"
      heroBody="Cupping is one of the Traditional Chinese Medicine therapies offered alongside acupuncture at 3 Pillars Holistic Health in Wheat Ridge, Colorado."
      intro={{
        image: {
          src: "/assets/images/3-Pillars-Cupping-768x512-1.webp",
          alt: "Cupping therapy at 3 Pillars Holistic Health in Wheat Ridge",
          width: 768,
          height: 512,
        },
        eyebrow: "Cupping",
        heading: "Cupping Therapy at 3 Pillars",
        paragraphs: [
          "Cupping Therapy is an ancient healing modality used in Traditional Chinese Medicine for thousands of years. Cupping uses glass or plastic cups to create suction of the skin and superficial tissues to increase circulation, relieve pain, promote myofascial release, clear out toxins and reduce inflammation.",
          "Cupping has been used to enhance recovery time and soothe sore muscles for many athletes making it a popular therapy among weekend warriors as well as Olympic athletes.",
        ],
      }}
      sections={[
        {
          eyebrow: "Your Practitioner",
          heading: "Cupping With Alana Foeller in Wheat Ridge",
          paragraphs: [
            alanaIntro,
            "3 Pillars specializes in “Balance Method Acupuncture,” and cupping is offered as a 30-minute cupping-only visit. Learn more about acupuncture, moxibustion and the other Traditional Chinese Medicine therapies on our acupuncture page.",
          ],
          links: [
            { label: "Acupuncture in Wheat Ridge", href: "/acupuncture" },
            { label: "Back, neck & joint pain", href: "/conditions/pain-management" },
          ],
        },
      ]}
      pricing={{
        cards: [
          {
            heading: "Cupping",
            items: [
              "Cupping only: 30 minutes: $65",
              "Acupuncture New Client: 90 minutes: $140",
              "Follow-up Visit: 55 minutes: $85",
            ],
          },
        ],
        notes: [fsaNote],
      }}
      related={{ heading: "Conditions Alana Treats", links: conditionPages }}
    />
  );
}

import TopicPage from "../../components/TopicPage";
import { createPageMetadata } from "../../lib/seo";
import {
  acupunctureFaqs,
  alanaIntro,
  conditionPages,
  herbalFaqs,
  nihStatement,
} from "../../lib/site-content";

export const metadata = createPageMetadata({
  absoluteTitle: "Acupuncture for Headaches & Migraines | Wheat Ridge, CO",
  description:
    "Acupuncture and Chinese herbal medicine for headaches and migraines at 3 Pillars Holistic Health in Wheat Ridge, CO, with Alana Foeller, L.Ac.",
  path: "/conditions/headaches-migraines",
});

export default function HeadachesPage() {
  return (
    <TopicPage
      eyebrow="HEADACHES & MIGRAINES"
      title="Acupuncture for Headaches & Migraines in Wheat Ridge"
      heroBody="Alana Foeller treats various types of headaches with acupuncture and Chinese herbal medicine at 3 Pillars Holistic Health in Wheat Ridge, CO."
      intro={{
        image: {
          src: "/assets/images/accupuncture_img_intro.png",
          alt: "Acupuncture treatment at 3 Pillars Holistic Health",
          width: 461,
          height: 500,
        },
        eyebrow: "Headaches",
        heading: "Alleviating Various Types of Headaches",
        paragraphs: [
          "Alana Foeller specializes in treating a variety of conditions through acupuncture and holistic health practices in Wheat Ridge, CO, including alleviating various types of headaches.",
          "The National Institutes of Health recognizes Acupuncture as a beneficial modality for treating pain, fibromyalgia, headaches, and asthma.",
          alanaIntro,
        ],
      }}
      cards={{
        heading: "How 3 Pillars Approaches Headaches",
        items: [
          {
            title: "Acupuncture",
            text: `Acupuncture is the insertion of thin disposable sterile needles at specific points on the body to balance the system and promote the body’s innate healing response. ${nihStatement}`,
            href: "/acupuncture",
          },
          {
            title: "Herbal Medicine",
            text: "Each formula is crafted specifically for your unique needs. Chinese herbs are a safe and natural way to treat many common ailments, including cold and flu symptoms, digestive disorders, migraines, insomnia, fatigue, and a number of autoimmune and chronic health conditions.",
            href: "/herbal-medicine",
          },
          {
            title: "Cupping",
            text: "Cupping uses glass or plastic cups to create suction of the skin and superficial tissues to increase circulation, relieve pain, promote myofascial release, clear out toxins and reduce inflammation.",
            href: "/cupping",
          },
        ],
      }}
      faqs={[acupunctureFaqs.howMany, acupunctureFaqs.hurt, herbalFaqs.consult]}
      related={{
        heading: "Other Conditions Alana Treats",
        links: conditionPages.filter((page) => page.href !== "/conditions/headaches-migraines"),
      }}
    />
  );
}

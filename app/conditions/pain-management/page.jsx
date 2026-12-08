import TopicPage from "../../components/TopicPage";
import { createPageMetadata } from "../../lib/seo";
import { acupunctureFaqs, alanaIntro, conditionPages, nihStatement } from "../../lib/site-content";

export const metadata = createPageMetadata({
  absoluteTitle: "Acupuncture for Back, Neck & Joint Pain | Wheat Ridge, CO",
  description:
    "Acupuncture and cupping for back, neck and sciatic pain, knee and shoulder pain, arthritis and athletic injuries at 3 Pillars in Wheat Ridge, CO.",
  path: "/conditions/pain-management",
});

export default function PainManagementPage() {
  return (
    <TopicPage
      eyebrow="PAIN MANAGEMENT"
      title="Acupuncture for Back, Neck & Joint Pain in Wheat Ridge"
      heroBody="Chronic pain keeping you from doing what you love? Alana Foeller treats pain and musculoskeletal injuries at 3 Pillars Holistic Health in Wheat Ridge, CO."
      intro={{
        image: {
          src: "/assets/images/accupuncture_img_intro.png",
          alt: "Acupuncture treatment at 3 Pillars Holistic Health",
          width: 461,
          height: 500,
        },
        eyebrow: "Pain Management",
        heading: "Pain and Injuries Alana Treats",
        paragraphs: [
          "Alana Foeller specializes in treating a variety of conditions through acupuncture and holistic health practices in Wheat Ridge, CO. Her expertise covers pain management and musculoskeletal injuries.",
          alanaIntro,
        ],
        listLabel: "Her expertise covers…",
        list: [
          "Pain management: back, neck, & sciatic pain, knee pain, TMJ, shoulder pain, carpal tunnel, fibromyalgia, arthritis, neuropathy.",
          "Musculoskeletal injuries: sprains, strains, muscle tension, athletic injuries.",
        ],
      }}
      cards={{
        heading: "How 3 Pillars Approaches Pain",
        items: [
          {
            title: "Acupuncture",
            text: `Acupuncture can calm the nervous system, promote circulation, and stimulate the release of chemical mediators to promote healing. ${nihStatement}`,
            href: "/acupuncture",
          },
          {
            title: "Cupping",
            text: "Cupping uses glass or plastic cups to create suction of the skin and superficial tissues to increase circulation, relieve pain, promote myofascial release, clear out toxins and reduce inflammation.",
            href: "/cupping",
          },
          {
            title: "Yoga Therapy",
            text: "Yoga Therapy is a specialized practice designed to correct structural and musculoskeletal imbalances, promoting optimal physical function and alignment. By improving posture and reducing pain and tension, Yoga Therapy helps restore balance to the body and mind.",
            href: "/ayurveda",
          },
        ],
      }}
      faqs={[acupunctureFaqs.hurt, acupunctureFaqs.howMany, acupunctureFaqs.prepare]}
      related={{
        heading: "Other Conditions Alana Treats",
        links: conditionPages.filter((page) => page.href !== "/conditions/pain-management"),
      }}
    />
  );
}

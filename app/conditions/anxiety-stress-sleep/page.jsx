import TopicPage from "../../components/TopicPage";
import { createPageMetadata } from "../../lib/seo";
import { acupunctureFaqs, alanaIntro, conditionPages, herbalFaqs } from "../../lib/site-content";

export const metadata = createPageMetadata({
  absoluteTitle: "Acupuncture for Anxiety, Stress & Sleep | Wheat Ridge, CO",
  description:
    "Acupuncture, herbal medicine and Ayurveda for stress, anxiety and insomnia at 3 Pillars Holistic Health in Wheat Ridge, CO, with Alana Foeller, L.Ac.",
  path: "/conditions/anxiety-stress-sleep",
});

export default function AnxietyStressSleepPage() {
  return (
    <TopicPage
      eyebrow="STRESS, ANXIETY & SLEEP"
      title="Acupuncture for Anxiety, Stress & Sleep in Wheat Ridge"
      heroBody="Whether you suffer from chronic pain, chronic health conditions, or stress, anxiety, and insomnia, we work together to bring you back into balance."
      intro={{
        image: {
          src: "/assets/images/Abhyanga.jpg",
          alt: "Abhyanga treatment",
          width: 750,
          height: 503,
        },
        eyebrow: "Mental Well-being & Sleep",
        heading: "Support for Stress, Anxiety and Insomnia",
        paragraphs: [
          "Alana Foeller specializes in treating a variety of conditions through acupuncture and holistic health practices in Wheat Ridge, CO. Her expertise covers mental well-being (support for stress, anxiety, depression, PTSD, trauma) and sleep disorders (insomnia and other common sleep issues, promoting better rest).",
          alanaIntro,
        ],
        listLabel: "You are in the right place if…",
        list: [
          "High Stress has you feeling overwhelmed, anxious, or unable to relax",
          "You sleep poorly despite trying meds or every tip, trick, and app",
          "Fatigue or exhaustion keep you from being present and productive",
        ],
      }}
      cards={{
        heading: "How 3 Pillars Approaches Stress and Sleep",
        items: [
          {
            title: "Acupuncture",
            text: "By working with the body’s Qi (chee) “vital force” or the energy that animates all life, Acupuncture can calm the nervous system, promote circulation, and stimulate the release of chemical mediators to promote healing.",
            href: "/acupuncture",
          },
          {
            title: "Herbal Medicine",
            text: "Custom herbal formulas are tailored to treat individual symptoms and the root cause of imbalance. Traditional Chinese Medicine is useful in the treatment of mental health (insomnia, stress, anxiety, depression).",
            href: "/herbal-medicine",
          },
          {
            title: "Abhyanga & Yoga Therapy",
            text: "Abhyanga is a traditional Ayurvedic treatment in which warm medicinal oil is gently applied to the body to calm the nervous system and promote health. It is calming and grounding and promotes sleep. Yoga Therapy offers relief for conditions like insomnia, digestive problems, and chronic stress.",
            href: "/ayurveda",
          },
        ],
      }}
      faqs={[acupunctureFaqs.hurt, acupunctureFaqs.howMany, herbalFaqs.conditions]}
      related={{
        heading: "Other Conditions Alana Treats",
        links: conditionPages.filter((page) => page.href !== "/conditions/anxiety-stress-sleep"),
      }}
    />
  );
}

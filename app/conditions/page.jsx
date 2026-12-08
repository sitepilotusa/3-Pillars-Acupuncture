import Link from "next/link";
import TopicPage from "../components/TopicPage";
import { createPageMetadata } from "../lib/seo";
import { alanaIntro, servicePages } from "../lib/site-content";

export const metadata = createPageMetadata({
  absoluteTitle: "Conditions We Treat | 3 Pillars Holistic Health, Wheat Ridge",
  description:
    "Pain, headaches, digestive health, anxiety, sleep, women’s health and more: the conditions Alana Foeller treats at 3 Pillars in Wheat Ridge, CO.",
  path: "/conditions",
});

const conditions = [
  {
    title: "Pain Management",
    text: "Effective relief for back, neck, & sciatic pain, knee pain, TMJ, shoulder pain, carpal tunnel, fibromyalgia, arthritis, neuropathy.",
    href: "/conditions/pain-management",
  },
  {
    title: "Musculoskeletal Injuries",
    text: "Treatment for sprains, strains, muscle tension, athletic injuries.",
    href: "/conditions/pain-management",
  },
  {
    title: "Digestive Health",
    text: "Solutions for constipation, hemorrhoids, IBS, acid reflux and digestive disorders.",
    href: "/conditions/digestive-health",
  },
  {
    title: "Mental Well-being",
    text: "Support for stress, anxiety, depression, PTSD, trauma.",
    href: "/conditions/anxiety-stress-sleep",
  },
  {
    title: "Women’s Health",
    text: "Fertility, hormone balance, menstrual disorders, morning sickness, labor induction.",
    href: "/conditions/womens-health-fertility",
  },
  {
    title: "Post-Covid Recovery",
    text: "Addressing fatigue, chronic pain, and respiratory and digestive complications.",
  },
  {
    title: "Allergies and Sinus Issues",
    text: "Providing relief from seasonal or chronic allergies.",
  },
  {
    title: "Sleep Disorders",
    text: "Effective treatment for insomnia and other common sleep issues, promoting better rest.",
    href: "/conditions/anxiety-stress-sleep",
  },
  {
    title: "Autoimmune Conditions",
    text: "Tailored approaches for autoimmune challenges.",
  },
  {
    title: "Headaches",
    text: "Alleviating various types of headaches.",
    href: "/conditions/headaches-migraines",
  },
];

function ConditionsList() {
  return (
    <section className="conditions-block conditions-block--page">
      <h2 className="practitioner-subhead">
        Alana Foeller specializes in treating a variety of conditions through acupuncture
        and holistic health practices in Wheat Ridge, CO. Her expertise covers:
      </h2>
      <div className="conditions-grid">
        {conditions.map((condition) => (
          <article className="condition-card" key={condition.title}>
            <div className="condition-content">
              <h3 className="condition-title">
                {condition.href ? (
                  <Link href={condition.href}>{condition.title}</Link>
                ) : (
                  condition.title
                )}
              </h3>
              <p className="condition-text">{condition.text}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="practitioner-footer">
        Alana’s comprehensive approach in Wheat Ridge, CO, combines acupuncture with her
        vast knowledge in nutrition and Ayurvedic medicine, offering clients a unique path
        to healing and overall well-being.
      </p>
    </section>
  );
}

export default function ConditionsPage() {
  return (
    <TopicPage
      eyebrow="CONDITIONS WE TREAT"
      title="Conditions We Treat in Wheat Ridge, CO"
      heroBody="At 3 Pillars Holistic Health we believe that healthcare should address body, mind, and spirit which is why your story matters as much as your symptoms."
      intro={{
        eyebrow: "Holistic Care",
        heading: "Getting to the Root of Imbalance",
        paragraphs: [
          "Whether you suffer from chronic pain, chronic health conditions, or stress, anxiety, and insomnia, we work together to bring you back into balance using Acupuncture, Herbal Medicine, and Nutrition Therapy to get to the root of imbalance and disease.",
          alanaIntro,
        ],
        listLabel: "You are in the right place if…",
        list: [
          "Chronic pain is keeping you from doing what you love",
          "You’ve tried everything, but have yet to find lasting relief",
          "Fatigue or exhaustion keep you from being present and productive",
          "High Stress has you feeling overwhelmed, anxious, or unable to relax",
          "You sleep poorly despite trying meds or every tip, trick, and app",
        ],
      }}
      related={{ heading: "Our Services", links: servicePages }}
    >
      <ConditionsList />
    </TopicPage>
  );
}

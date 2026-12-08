import TopicPage from "../../components/TopicPage";
import { createPageMetadata } from "../../lib/seo";
import { alanaIntro, conditionPages, herbalFaqs, nutritionFaqs } from "../../lib/site-content";

export const metadata = createPageMetadata({
  absoluteTitle: "Holistic Care for Digestive Health | Wheat Ridge, CO",
  description:
    "Acupuncture, Chinese herbal medicine, Ayurveda and nutrition therapy for IBS, acid reflux, constipation and digestive disorders in Wheat Ridge, CO.",
  path: "/conditions/digestive-health",
});

export default function DigestiveHealthPage() {
  return (
    <TopicPage
      eyebrow="DIGESTIVE HEALTH"
      title="Holistic Care for Digestive Health in Wheat Ridge"
      heroBody="Acupuncture, herbal medicine, Ayurveda and nutrition therapy for digestive disorders at 3 Pillars Holistic Health in Wheat Ridge, CO."
      intro={{
        image: {
          src: "/assets/images/unsplash.jpg",
          alt: "Nutrition therapy",
          width: 1024,
          height: 682,
        },
        eyebrow: "Digestive Health",
        heading: "Digestive Concerns Alana Treats",
        paragraphs: [
          "Alana Foeller specializes in treating a variety of conditions through acupuncture and holistic health practices in Wheat Ridge, CO. Her expertise covers digestive health: constipation, hemorrhoids, IBS, acid reflux and digestive disorders.",
          alanaIntro,
          "Through incorporating Ayurvedic daily practices, nutrition therapy, and herbal medicine Alana was able to resolve her own chronic digestive issues and heal her gut.",
        ],
      }}
      cards={{
        heading: "How 3 Pillars Approaches Digestive Health",
        items: [
          {
            title: "Nutrition Therapy",
            text: "An elimination diet will sometimes be helpful for those with food sensitivities, autoimmune and chronic illness. Eliminating foods YOU cannot digest and focusing on foods as medicine that nourish you and help you thrive is often the key to optimal health.",
            href: "/nutrition-therapy",
          },
          {
            title: "Herbal Medicine",
            text: "Custom herbal formulas are tailored to treat individual symptoms and the root cause of imbalance. Traditional Chinese Medicine is useful in the treatment of chronic illnesses (digestive disorders, autoimmune conditions).",
            href: "/herbal-medicine",
          },
          {
            title: "Ayurveda",
            text: "Ayurveda addresses the root causes of imbalance in your constitution (Doshas), helping manage conditions like digestive issues, stress, skin disorders, and chronic pain by restoring natural harmony.",
            href: "/ayurveda",
          },
        ],
      }}
      faqs={[nutritionFaqs.chronic, nutritionFaqs.dieting, herbalFaqs.conditions]}
      related={{
        heading: "Other Conditions Alana Treats",
        links: conditionPages.filter((page) => page.href !== "/conditions/digestive-health"),
      }}
    />
  );
}

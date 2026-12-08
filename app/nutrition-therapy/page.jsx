import TopicPage from "../components/TopicPage";
import { createPageMetadata } from "../lib/seo";
import { conditionPages, fsaNote, nutritionFaqs } from "../lib/site-content";

export const metadata = createPageMetadata({
  absoluteTitle: "Nutrition Therapy in Wheat Ridge, CO | 3 Pillars",
  description:
    "Personalized nutrition therapy in Wheat Ridge, CO blending Ayurvedic and Traditional Chinese Medicine, with a focus on whole foods and food as medicine.",
  path: "/nutrition-therapy",
});

export default function NutritionTherapyPage() {
  return (
    <TopicPage
      eyebrow="NUTRITION THERAPY"
      title="Nutrition Therapy in Wheat Ridge, CO"
      heroBody="Personalized nutritional guidance, blending Ayurvedic and Traditional Chinese Medicine, focused on whole foods and food as medicine."
      intro={{
        image: {
          src: "/assets/images/unsplash.jpg",
          alt: "Nutrition therapy at 3 Pillars Holistic Health in Wheat Ridge",
          width: 1024,
          height: 682,
        },
        eyebrow: "Nutrition Therapy",
        heading: "Food as Medicine",
        paragraphs: [
          "Personalized nutritional guidance, blending Ayurvedic and Traditional Chinese Medicine, focuses on whole foods to enhance wellness and correct imbalances. Tailored elimination diets help manage autoimmune and chronic illnesses, embodying the philosophy of food as medicine for optimal health.",
          "Personalized nutrition using Ayurvedic and Traditional Chinese Medicine nutrition therapy with a focus on food as medicine and whole food clean eating to support health and wellness, prevent disease, and address current imbalances leading to disease and disharmony.",
        ],
      }}
      sections={[
        {
          eyebrow: "Elimination Diets",
          heading: "Eating for Your Body",
          paragraphs: [
            "An elimination diet will sometimes be helpful for those with food sensitivities, autoimmune and chronic illness. Eliminating foods YOU cannot digest and focusing on foods as medicine that nourish you and help you thrive is often the key to optimal health.",
          ],
          links: [
            { label: "Digestive health", href: "/conditions/digestive-health" },
            { label: "Ayurveda in Wheat Ridge", href: "/ayurveda" },
          ],
        },
        {
          eyebrow: "Your Practitioner",
          heading: "Alana Foeller",
          paragraphs: [
            "Alana Foeller is a nationally certified Acupuncturist and wellness expert based in Wheat Ridge, CO. She holds a Bachelor of Science in Human Performance, Sport & Nutrition, a Bachelor’s of Science in Nursing, and a Master’s in Acupuncture.",
            "Through incorporating Ayurvedic daily practices, nutrition therapy, and herbal medicine she was able to resolve her chronic digestive issues and heal her gut.",
          ],
          links: [{ label: "About Alana", href: "/about" }],
        },
      ]}
      faqs={[nutritionFaqs.dieting, nutritionFaqs.chronic]}
      pricing={{
        cards: [
          {
            heading: "Ayurveda & Nutrition Therapy",
            items: [
              "Custom Dietary & Lifestyle recommendations (tele-health or in person): $150",
              "*additional cost for herbs",
            ],
          },
          {
            heading: "Herbal Medicine & Nutrition Therapy",
            items: [
              "Comprehensive care package (Acupuncture + Herbal Medicine + Nutrition Consultation): $250",
            ],
          },
        ],
        notes: [fsaNote],
      }}
      related={{ heading: "Conditions Alana Treats", links: conditionPages }}
    />
  );
}

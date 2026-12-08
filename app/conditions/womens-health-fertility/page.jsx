import TopicPage from "../../components/TopicPage";
import { createPageMetadata } from "../../lib/seo";
import { acupunctureFaqs, alanaIntro, conditionPages, herbalFaqs } from "../../lib/site-content";

export const metadata = createPageMetadata({
  absoluteTitle: "Acupuncture for Fertility & Women’s Health | Wheat Ridge",
  description:
    "Acupuncture and Chinese herbal medicine for fertility, hormone balance, menstrual disorders and menopause at 3 Pillars Holistic Health in Wheat Ridge, CO.",
  path: "/conditions/womens-health-fertility",
});

export default function WomensHealthPage() {
  return (
    <TopicPage
      eyebrow="WOMEN’S HEALTH & FERTILITY"
      title="Acupuncture for Fertility & Women’s Health in Wheat Ridge"
      heroBody="Alana Foeller treats fertility, hormone balance and menstrual concerns with acupuncture and herbal medicine at 3 Pillars Holistic Health in Wheat Ridge, CO."
      intro={{
        image: {
          src: "/assets/images/accupuncture_img_intro.png",
          alt: "Acupuncture treatment at 3 Pillars Holistic Health",
          width: 461,
          height: 500,
        },
        eyebrow: "Women’s Health",
        heading: "Women’s Health Concerns Alana Treats",
        paragraphs: [
          "Alana Foeller specializes in treating a variety of conditions through acupuncture and holistic health practices in Wheat Ridge, CO. Her expertise covers women’s health: fertility, hormone balance, menstrual disorders, morning sickness, labor induction.",
          alanaIntro,
        ],
      }}
      cards={{
        heading: "How 3 Pillars Approaches Women’s Health",
        items: [
          {
            title: "Acupuncture",
            text: "Acupuncture is the insertion of thin disposable sterile needles at specific points on the body to balance the system and promote the body’s innate healing response. According to the National Institutes of Health, acupuncture is beneficial for treating addiction, fibromyalgia, headaches, cramps, back pain, osteoarthritis, carpal tunnel, asthma, and much more.",
            href: "/acupuncture",
          },
          {
            title: "Herbal Medicine",
            text: "Custom herbal formulas are tailored to treat individual symptoms and the root cause of imbalance. Traditional Chinese Medicine is useful in the treatment of hormonal imbalances (menstrual issues, fertility, menopause).",
            href: "/herbal-medicine",
          },
          {
            title: "Nutrition Therapy",
            text: "Personalized nutritional guidance, blending Ayurvedic and Traditional Chinese Medicine, focuses on whole foods to enhance wellness and correct imbalances.",
            href: "/nutrition-therapy",
          },
        ],
      }}
      faqs={[acupunctureFaqs.howMany, acupunctureFaqs.hurt, herbalFaqs.consult]}
      related={{
        heading: "Other Conditions Alana Treats",
        links: conditionPages.filter((page) => page.href !== "/conditions/womens-health-fertility"),
      }}
    />
  );
}

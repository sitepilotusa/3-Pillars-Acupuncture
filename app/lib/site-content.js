// Shared links and text reused across pages. Health statements here are copied
// from wording already published on the site (homepage, service pages, about page).

const servicePages = [
  { label: "Acupuncture", href: "/acupuncture" },
  { label: "Cupping", href: "/cupping" },
  { label: "Ayurveda", href: "/ayurveda" },
  { label: "Herbal Medicine", href: "/herbal-medicine" },
  { label: "Nutrition Therapy", href: "/nutrition-therapy" },
];

const conditionPages = [
  { label: "Back, Neck & Joint Pain", href: "/conditions/pain-management" },
  { label: "Headaches & Migraines", href: "/conditions/headaches-migraines" },
  { label: "Anxiety, Stress & Sleep", href: "/conditions/anxiety-stress-sleep" },
  { label: "Digestive Health", href: "/conditions/digestive-health" },
  { label: "Women’s Health & Fertility", href: "/conditions/womens-health-fertility" },
];

const acupunctureFaqs = {
  hurt: {
    question: "Does Acupuncture hurt?",
    answer:
      "Acupuncture involves the insertion of very thin needles, but acupuncture should not be a painful experience. I’m scared of needles myself! In fact, I never tell people I’m a nurse when I get my bloodwork done. That said, acupuncture is a very different experience than getting poked with a hypodermic needle like those used in medical settings. You may feel a quick prick on insertion of the needle, but after that the sensation should dissipate to a feeling of dullness, tingling, pressure, warmth or the feeling of energy traveling up or down the limbs.",
  },
  howMany: {
    question: "How many treatments will I need?",
    answer:
      "This all depends on the condition AND the person being treated. Most health issues require more than one treatment to resolve, but you should see improvement in as little as 1-3 treatments. Expect to have 3-6 treatments before reassessment. Chronic and severe conditions may require ten or more treatments before seeing significant benefit and resolution and often require 2-3 treatments per week in the initial stages of treatment. Throughout the process, you should see an overall improvement in your health as your main complaint improves as well.",
  },
  howLong: {
    question: "How long is a treatment session?",
    answer:
      "The first visit takes 60-90 minutes including client intake questionnaire, assessment and treatment. Follow up visits are typically 45-60 minutes.",
  },
  prepare: {
    question: "How should I prepare for my 1st visit?",
    answer:
      "If you’re new to acupuncture please call for a 15-minute consult prior to scheduling online. On the day of your appointment be sure to eat before your treatment; a light snack or a meal a few hours before will do. Wear comfortable and loose clothing; pants that can go up to the knees and a t-shirt or tank top. Most acupuncture points used are below the knees and elbows, so no need to disrobe for treatments.",
  },
};

const herbalFaqs = {
  conditions: {
    question: "What conditions can herbal medicine help with?",
    answer:
      "Chinese herbal medicine can support a wide range of concerns, including digestive issues, immune support, fatigue, hormonal imbalances, stress, sleep difficulties, and chronic conditions. Formulas are customized to your specific needs.",
  },
  consult: {
    question: "Do I need a consultation before taking herbs?",
    answer:
      "Yes. An herbal consultation is essential to determine the right formula and dosage for your unique constitution and current imbalances.",
  },
};

const nutritionFaqs = {
  dieting: {
    question: "How does Nutrition Therapy differ from regular dieting?",
    answer:
      "Unlike dieting, Nutrition Therapy is tailored to individual health needs and focuses on nourishing the body with whole foods to prevent and treat health conditions, not just weight loss.",
  },
  chronic: {
    question: "Can Nutrition Therapy help with chronic health conditions?",
    answer:
      "Yes, Nutrition Therapy can be highly effective in managing and improving chronic conditions such as diabetes, heart disease, digestive disorders, and autoimmune diseases.",
  },
};

const nihStatement =
  "According to the National Institutes of Health, acupuncture is beneficial for treating addiction, fibromyalgia, headaches, cramps, back pain, osteoarthritis, carpal tunnel, asthma, and much more.";

const alanaIntro =
  "As a Registered Nurse, Licensed Acupuncturist, and Herbalist, Alana offers a unique blend of Western clinical knowledge and Eastern healing modalities to promote health and vitality.";

const fsaNote =
  "You can use your flexible spending and health savings account debit cards for services offered.";

export {
  acupunctureFaqs,
  alanaIntro,
  conditionPages,
  fsaNote,
  herbalFaqs,
  nihStatement,
  nutritionFaqs,
  servicePages,
};

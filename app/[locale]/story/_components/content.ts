import type { Locale } from "@/components/site";

const en = {
  hero: ["Inspired by You", "Made for Your Rituals"] as [string, string],
  heroText: "Ladeena is a beauty and body care brand celebrating femininity, self-expression, and the joy of looking after yourself. We bring a touch of luxury to everyday rituals, making space for you to slow down, indulge your senses, and feel beautifully yourself. Because you deserve care that feels as special as you are.",
  brand: {
    sticker: "Our", lead: "Brand", rest: "Story",
    text: "Ladeena begins with the belief that you deserve to feel beautiful in your skin and in the life you make for yourself. That belief inspires beauty and body care that invites you to slow down and enjoy caring for yourself, turning familiar routines into moments you look forward to. Our signature bow brings that feeling to life, wrapping the softness and confidence of femininity into the joy of discovering something special, just for you.",
  },
  values: { lead: "Our", rest: "Values", items: ["Confident in\nSoftness", "Authentic &\nConscious", "Nurturing &\nRomantic", "Playful &\nLighthearted", "Feminine"] },
  mission: { title: "Our Mission", text: "To create beauty and body care products that become a cherished part of your life. Rooted in self-love, we turn everyday routines into indulgent rituals that help you feel confident, radiant, and connected to yourself." },
  vision: { title: "Our Vision", text: "To redefine luxury beauty by bringing modern elegance and playful energy into everyday life. We envision a community where women celebrate their individuality, express themselves freely, and find joy in their daily rituals of care." },
  products: { lead: "Explore", sticker: "Our", rest: "Products", action: "Explore More", label: "Our products" },
};

const ar: typeof en = {
  hero: ["إنتِ إلهامنا", "ولروتينك صمّمنا عنايتنا"],
  heroText: "لادينه علامة للعناية بالجمال والجسم، تحتفي بأنوثتك وبطريقتك في التعبير عن نفسك، وبمتعة اهتمامك بذاتك. نضيف لمسة فخامة لطقوسك اليومية، عشان تاخذين وقتك، تستمتعين بتجربة تلامس حواسك، وتكونين على طبيعتك بكل جمالك. لأنك تستاهلين عناية مميّزة مثلك.",
  brand: {
    sticker: "عن", lead: "قصتنا", rest: "",
    text: "تبدأ حكاية لادينه من إيماننا إنك تستاهلين تحسّين بجمالك، في بشرتك وفي الحياة اللي تصنعينها لنفسك. ومن هالإيمان، نقدّم عناية بالجمال والجسم تمنحك فرصة تاخذين وقتك وتستمتعين باهتمامك بنفسك، لين تصير تفاصيل روتينك لحظات تتشوّقين لها. وفيونكتنا المميّزة تعبّر عن هالإحساس، وتجمع نعومة الأنوثة وثقتها مع فرحة اكتشاف شيء مميّز، لك إنتِ وبس.",
  },
  values: { lead: "قيمنا", rest: "", items: ["واثقة\nبنعومتك", "أصيلة\nوواعية", "حنونة\nورومانسية", "مرحة\nوخفيفة الروح", "أنثوية"] },
  mission: { title: "مهمتنا", text: "نبتكر منتجات عناية بالجمال والجسم تصير جزءًا غاليًا من حياتك. ومن حبّ الذات، نحوّل روتينك اليومي إلى طقوس مدلّلة تساعدك تحسّين بالثقة والإشراق والقرب من نفسك." },
  vision: { title: "رؤيتنا", text: "نطمح نقدّم مفهوم جديد لفخامة الجمال، نجمع فيه الأناقة العصرية والروح المرحة في تفاصيل كل يوم. ونتطلّع لمجتمع تحتفي فيه كل امرأة باللي يميّزها، وتعبّر عن نفسها بحرّية، وتلقى المتعة في طقوس عنايتها اليومية." },
  products: { lead: "اكتشفي", sticker: "كل", rest: "منتجاتنا", action: "اكتشفي المزيد", label: "منتجاتنا" },
};

export const storyCopy = (locale: Locale) => (locale === "ar" ? ar : en);

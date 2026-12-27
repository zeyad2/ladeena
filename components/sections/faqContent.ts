import type { Locale } from "@/components/site";

type Group = [title: string, questions: [question: string, answer: string][]];

const en = {
  title: "FAQs",
  text: "Find answers about your order, delivery, returns, products, gifts and the Ladeena Girl Club.",
  search: "Search", empty: "No matching questions",
  groups: [
    ["Orders", [
      ["Can I change my order after payment?", "Please check your items and delivery details before paying. Once payment is complete, the products in your order cannot be changed."],
    ]],
    ["Delivery", [
      ["How long does delivery take?", "Allow 3–5 business days in Riyadh and 4–10 business days elsewhere in Saudi Arabia. Weekends and public holidays are excluded."],
      ["How can I track my shipment?", "Once your parcel leaves us, contact the shipping company directly for tracking and delivery updates."],
    ]],
    ["Returns", [
      ["What if I receive the wrong product?", "Please contact our support team. Keep the product in good condition in its original packaging so we can arrange a replacement."],
      ["How do I report a manufacturing defect?", "Contact us within 24 hours of delivery with clear photos or a short video showing the defect."],
    ]],
    ["Products", [
      ["How do I find a fragrance I like?", "Take the Scent Quiz. Choose the type of scent you like and answer one more question to see your matches."],
      ["Where can I find a store near me?", "Open Store Location, choose a branch in Riyadh and follow the link for directions."],
    ]],
    ["Gifting", [
      ["Can I send a gift card to someone else?", "Choose a gift card value, select Yes under Send to Someone and enter the recipient’s name and email in Receiver Details. You can add a personal note."],
      ["How can I request corporate gifts?", "Open Corporate Gifts and enter the occasion, budget, company name, quantity and contact details."],
    ]],
    ["Loyalty", [
      ["What is the Ladeena Girl Club?", "The club brings together people who enjoy sharing self-care tips, discovering new favourites and connecting over their beauty routines."],
      ["How can I join the club?", "Enter your email in the club form at the bottom of the page and choose Join. If an email draft opens, send it to complete your request."],
    ]],
  ] as Group[],
};

const ar: typeof en = {
  title: "الأسئلة الشائعة",
  text: "إجابات عن أسئلتكِ حول الطلبات والتوصيل والإرجاع والمنتجات والهدايا ونادي لادينه للفتيات.",
  search: "بحث", empty: "لا توجد أسئلة مطابقة",
  groups: [
    ["الطلبات", [
      ["هل يمكنني تعديل طلبي بعد الدفع؟", "راجعي المنتجات وبيانات التوصيل قبل الدفع، إذ لا يمكن تغيير المنتجات بعد إتمام عملية الدفع."],
    ]],
    ["التوصيل", [
      ["كم يستغرق توصيل طلبي؟", "يستغرق التوصيل من ٣ إلى ٥ أيام عمل في الرياض، ومن ٤ إلى ١٠ أيام عمل في باقي مناطق المملكة. لا تشمل هذه المدة عطلات نهاية الأسبوع والإجازات الرسمية."],
      ["كيف أتتبّع شحنتي؟", "بعد تسليم طلبكِ إلى شركة الشحن، يمكنكِ التواصل معها مباشرةً لتتبّع الشحنة ومعرفة موعد وصولها."],
    ]],
    ["الإرجاع", [
      ["ماذا أفعل إذا وصلني منتج غير الذي طلبته؟", "تواصلي مع فريق الدعم واحتفظي بالمنتج بحالته الأصلية وفي عبوته حتى نتمكن من استبداله."],
      ["كيف أبلّغ عن عيب في التصنيع؟", "تواصلي معنا خلال ٢٤ ساعة من استلام الطلب، وأرسلي صورًا واضحة أو مقطع فيديو قصيرًا يُظهر العيب."],
    ]],
    ["المنتجات", [
      ["كيف أختار من بين العطور ما يناسبني؟", "جرّبي اختبار «اكتشفي عطرك». اختاري نوع الرائحة التي تفضّلينها، ثم أجيبي عن سؤال آخر لتشاهدي اقتراحاتنا لكِ."],
      ["أين أجد أقرب فرع لي؟", "افتحي صفحة «موقع المتجر» واختاري أحد فروع الرياض، ثم اضغطي على رابط الاتجاهات للوصول إليه."],
    ]],
    ["الهدايا", [
      ["هل يمكنني إرسال بطاقة هدايا لشخص آخر؟", "اختاري قيمة البطاقة، ثم اختاري «نعم» تحت «إرسال كهدية». أدخلي اسم المستلم وبريده الإلكتروني في قسم «تفاصيل المرسل إليه». يمكنكِ أيضًا كتابة رسالة خاصة."],
      ["كيف أطلب هدايا لشركتي؟", "افتحي صفحة «هدايا الشركات» وحدّدي المناسبة والميزانية، ثم أدخلي اسم الشركة وعدد الهدايا المطلوب وبيانات التواصل."],
    ]],
    ["برنامج الولاء", [
      ["ما هو نادي لادينه للفتيات؟", "يجمع النادي فتيات يشاركنكِ الاهتمام بالجمال والعناية بالنفس. تتبادلن النصائح وتتعرّفن على منتجات جديدة وروتين العناية المفضّل لكلّ منكنّ."],
      ["كيف أنضمّ إلى النادي؟", "أدخلي بريدكِ الإلكتروني في نموذج النادي أسفل الصفحة، ثم اضغطي على «انضمي». إذا فُتحت مسودة رسالة في بريدكِ، فأرسليها لإكمال الطلب."],
    ]],
  ],
};

export const faqCopy = (locale: Locale) => (locale === "ar" ? ar : en);

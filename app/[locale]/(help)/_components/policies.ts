import type { Locale } from "@/components/site";

type Policy = { title: string[]; text: string; sections: [string, string][] };

export const privacy: Record<Locale, Policy[]> = {
  en: [
    {
      title: ["Privacy", "Policy"],
      text: "Learn about how we handle your personal information and your privacy rights.",
      sections: [
        ["Your Privacy Matters to Us", "We respect your privacy and are committed to protecting your personal information. We encourage you to read this policy carefully to understand how your information is collected and used."],
        ["How We Collect and Use Your Information", "By providing your personal information, you agree that we may collect, store, and process it to improve your experience on our website and provide our services effectively."],
        ["Keeping You Updated", "We may use the information you provide to share website updates, news, and other relevant information, provided you have subscribed to receive such communications."],
        ["Protecting Your Information", "We take appropriate measures to ensure that your personal information is handled securely and in accordance with this Privacy Policy."],
      ],
    },
    {
      title: ["Terms &", "Conditions"],
      text: "Read the terms and conditions that govern your use of our services.",
      sections: [
        ["Order Information", "When placing an order, please ensure that all personal and contact details are accurate and complete, including your name, contact number, address, and email address.\n\nThe information provided will be used to process your order and shared with the shipping company to arrange delivery."],
        ["Payment Methods", "Once your order is completed, you will receive an invoice detailing the purchased products and delivery fees.\n\nWe accept the following payment methods:\n- Mada\n- Visa\n- MasterCard\n- Apple Pay"],
        ["Shipping & Delivery", "We work with trusted delivery partners to ensure your orders reach you safely and on time.\n\n**Delivery Fees:**\nA flat delivery fee of SAR 35 applies to all regions across Saudi Arabia.\n\n**Delivery Timeframes:**\n- Riyadh: 3–5 business days.\n- Other regions across Saudi Arabia: 4–10 business days.\n\nPlease note that delivery estimates exclude weekends and official public holidays.\nOnce your order has been shipped, you will be able to follow up with the shipping company regarding its delivery status.\n\nIf you experience any issues or delays, please contact us within 24 hours of receiving your order."],
        ["Returns & Order Issues", "If you notice any issues, discrepancies, or problems with your order or delivery, please contact our customer support team so we can review the matter and assist you.\n\n**Customer Support:**\nWhatsApp: 0538067776"],
      ],
    },
  ],
  ar: [
    {
      title: ["سياسة", "الخصوصية"],
      text: "تعرف على كيفية تعاملنا مع معلوماتك الشخصية وحقوقك المتعلقة بالخصوصية.",
      sections: [
        ["خصوصيتك تهمنا", "نحن نحترم خصوصيتك ونلتزم بحماية معلوماتك الشخصية. لذا، نشجعك على قراءة هذه السياسة بعناية لفهم كيفية جمع معلوماتك واستخدامها."],
        ["كيف نجمع معلوماتك ونستخدمها", "بتقديم معلوماتك الشخصية، فإنك توافق على أنه يجوز لنا جمعها وتخزينها ومعالجتها لتحسين تجربتك على موقعنا الإلكتروني وتقديم خدماتنا بشكل فعال."],
        ["نبقيك على اطلاع دائم", "قد نستخدم المعلومات التي تقدمها لمشاركة تحديثات الموقع الإلكتروني والأخبار والمعلومات الأخرى ذات الصلة، شريطة أن تكون قد اشتركت لتلقي هذه الرسائل."],
        ["حماية معلوماتك", "نتخذ التدابير المناسبة لضمان التعامل مع معلوماتك الشخصية بشكل آمن ووفقًا لسياسة الخصوصية هذه."],
      ],
    },
    {
      title: ["الشروط", "والأحكام"],
      text: "اقرأ الشروط والأحكام التي تحكم استخدامك لخدماتنا.",
      sections: [
        ["معلومات الطلب", "عند تقديم طلب، يُرجى التأكد من دقة واكتمال جميع بياناتك الشخصية وبيانات الاتصال، بما في ذلك اسمك ورقم هاتفك وعنوانك وبريدك الإلكتروني.\n\nسيتم استخدام المعلومات المُقدمة لمعالجة طلبك ومشاركتها مع شركة الشحن لترتيب عملية التوصيل."],
        ["طرق الدفع", "بعد إتمام طلبك، ستتلقى فاتورة مفصلة تتضمن تفاصيل المنتجات المشتراة ورسوم التوصيل.\n\nنقبل طرق الدفع التالية:\nمدى\nفيزا\nماستركارد\nأبل باي"],
        ["الشحن والتوصيل", "نتعاون مع شركاء توصيل موثوقين لضمان وصول طلباتكم إليكم بأمان وفي الوقت المحدد.\n\n**رسوم التوصيل:** رسوم توصيل ثابتة قدرها 35 ريال سعودي لجميع مناطق المملكة العربية السعودية.\n\n**مدة التوصيل:**\nالرياض: من 3 إلى 5 أيام عمل.\n\n**باقي مناطق المملكة العربية السعودية:**\nمن 4 إلى 10 أيام عمل.\n\nيرجى العلم أن مدة التوصيل لا تشمل عطلات نهاية الأسبوع والعطلات الرسمية.\n\nبعد شحن طلبكم، يمكنكم متابعة حالة التوصيل مع شركة الشحن.\n\nفي حال واجهتم أي مشاكل أو تأخير، يرجى التواصل معنا خلال 24 ساعة من استلام طلبكم."],
        ["المرتجعات ومشاكل الطلبات", "إذا لاحظت أي مشاكل أو اختلافات أو صعوبات في طلبك أو توصيله، يُرجى التواصل مع فريق دعم العملاء لدينا لنتمكن من مراجعة الأمر ومساعدتك.\n\n**دعم العملاء:**\nواتساب: 0538067776"],
      ],
    },
  ],
};

export const shipping: Record<Locale, Policy[]> = {
  en: [
    {
      title: ["Shipping &", "Delivery Policy"],
      text: "Learn about our shipping and delivery policies for your orders.",
      sections: [
        ["Safe & Secure Delivery", "Your order matters to us! We make sure all products are carefully packed, sealed, and prepared before shipping to ensure they reach you in good condition.\n\nOnce your order is handed over to the shipping company, any issues related to loss, leakage, or damage during transit should be reported to the shipping company so you can request the appropriate compensation."],
        ["Accurate Contact Information", "To help us deliver your order smoothly, please provide a valid mobile number that can be reached by both phone and WhatsApp.\n\nA working contact number is essential for our delivery partners to coordinate your shipment and keep you updated."],
        ["Delivery Address & Order Details", "Please double-check your delivery address and mobile number before completing your order.\n\nOnce your invoice has been issued and your order has been shipped, changes to the address or contact details may no longer be possible.\n\nTo avoid any delivery difficulties, please make sure all information is correct before confirming your purchase."],
        ["Tracking Your Shipment", "Once your order has been handed over to the shipping company, you can contact them directly for shipment tracking and delivery updates."],
        ["International Shipping & Customs Fees", "For international orders, additional customs duties or taxes may apply depending on the destination country's regulations.\n\nThese charges are determined by the local customs authorities, are payable by the customer upon receiving the shipment, and are not included in the order total. Please note that customs fees are non-refundable."],
        ["Shipping Fees", "Shipping fees are calculated based on the shipment's total weight and may vary depending on the number and weight of the products ordered."],
        ["Delivery Address Restrictions", "We currently do not offer delivery to virtual addresses within Saudi Arabia, including Aramex P.O. Boxes and similar services.\n\nFor international shipments, please ensure that the registered mobile number belongs to the same country as the delivery destination."],
      ],
    },
    {
      title: ["Return &", "Exchange Policy"],
      text: "Learn about our return and exchange policy.",
      sections: [
        ["Our Return & Exchange Conditions", "We want you to be happy with your purchase. However, due to the nature of our products and services, returns and exchanges are generally not available.\n\nIf you receive an incorrect product, we'll be happy to help arrange a replacement, provided that the product is in good condition and remains in its original packaging."],
        ["Before Confirming Your Order", "To ensure you receive exactly what you need, please carefully review the product type and name before completing your purchase.\n\nOnce an order has been confirmed and payment has been completed, product changes are no longer possible."],
        ["Undelivered Orders", "If a shipment cannot be delivered and is returned to us:\n\n**If you choose to cancel the order:**\nThe original shipping and return fees will be deducted from the total order amount.\n\n**If you wish to receive the order again:**\nThe additional shipping fee for the second delivery will be your responsibility."],
        ["Manufacturing Defects", "Your satisfaction is important to us. If you receive a product with a manufacturing defect, please contact us within 24 hours of receiving your order.\n\nTo help us review the issue quickly, please provide clear photos or a video showing the defect.\n\nAfter reviewing your request, we'll assist you with the appropriate replacement or refund, where applicable."],
        ["Incorrect Delivery Information", "Please ensure your delivery address and mobile number are accurate when placing your order.\n\nAny additional costs resulting from incorrect or incomplete delivery information, including shipment returns or re-delivery, will be the customer's responsibility."],
        ["Shipping Damage & Leakage", "We take care to package every order securely before dispatch.\n\nIf your order arrives damaged, leaked, or affected during transit, please contact the shipping company directly to report the issue and request compensation."],
      ],
    },
  ],
  ar: [
    {
      title: ["سياسة", "الشحن والتوصيل"],
      text: "تعرف على سياسات الشحن والتوصيل الخاصة بطلباتك.",
      sections: [
        ["توصيل آمن ومضمون", "طلبك يهمنا! نحرص على تغليف جميع المنتجات بعناية فائقة، وإحكام إغلاقها، وتجهيزها قبل الشحن لضمان وصولها إليك بحالة ممتازة.\n\nبمجرد تسليم طلبك لشركة الشحن، يُرجى إبلاغ الشركة فورًا بأي مشكلة تتعلق بالفقدان أو التسرب أو التلف أثناء النقل، حتى تتمكن من طلب التعويض المناسب."],
        ["معلومات الاتصال الدقيقة", "لضمان توصيل طلبك بسلاسة، يُرجى تزويدنا برقم جوال صحيح يمكن الوصول إليه عبر الهاتف والواتساب.\n\nيُعدّ رقم الهاتف الفعال ضروريًا لشركائنا في التوصيل لتنسيق شحنتك وإبقائك على اطلاع دائم."],
        ["عنوان التوصيل وتفاصيل الطلب", "يرجى التأكد من صحة عنوان التوصيل ورقم الهاتف قبل إتمام طلبك.\n\nبعد إصدار الفاتورة وشحن طلبك، قد لا يكون من الممكن تعديل العنوان أو بيانات الاتصال.\n\nلتجنب أي صعوبات في التوصيل، يرجى التأكد من صحة جميع المعلومات قبل تأكيد عملية الشراء."],
        ["تتبع شحنتك", "بمجرد تسليم طلبك إلى شركة الشحن، يمكنك الاتصال بهم مباشرة لتتبع الشحنة والحصول على تحديثات التسليم."],
        ["الشحن الدولي والرسوم الجمركية", "بالنسبة للطلبات الدولية، قد تُفرض رسوم جمركية أو ضرائب إضافية وفقًا للوائح الدولة المُستلمة.\n\nتُحدد هذه الرسوم من قِبل سلطات الجمارك المحلية، ويدفعها العميل عند استلام الشحنة، وهي غير مُدرجة في إجمالي قيمة الطلب. يُرجى العلم بأن الرسوم الجمركية غير قابلة للاسترداد."],
        ["رسوم الشحن", "يتم احتساب رسوم الشحن بناءً على الوزن الإجمالي للشحنة، وقد تختلف الرسوم حسب عدد ووزن المنتجات المطلوبة."],
        ["قيود عنوان التسليم", "لا نوفر حاليًا خدمة التوصيل إلى العناوين الافتراضية داخل المملكة العربية السعودية، بما في ذلك صناديق بريد أرامكس والخدمات المماثلة.\n\nبالنسبة للشحنات الدولية، يُرجى التأكد من أن رقم الهاتف المحمول المُسجل ينتمي إلى نفس بلد وجهة التسليم."],
      ],
    },
    {
      title: ["سياسة", "الإرجاع والاستبدال"],
      text: "تعرف على سياسة الإرجاع والاستبدال الخاصة بنا.",
      sections: [
        ["شروط الإرجاع والاستبدال", "نرغب في أن تكون راضيًا عن مشترياتك. مع ذلك، ونظرًا لطبيعة منتجاتنا وخدماتنا، فإن عمليات الإرجاع والاستبدال غير متاحة بشكل عام.\n\nفي حال استلامك منتجًا خاطئًا، يسعدنا مساعدتك في استبداله، بشرط أن يكون المنتج بحالة جيدة وفي عبوته الأصلية."],
        ["قبل تأكيد طلبك", "لضمان حصولك على ما تحتاجه بالضبط، يُرجى مراجعة نوع المنتج واسمه بعناية قبل إتمام عملية الشراء.\n\nبعد تأكيد الطلب وإتمام الدفع، لا يُمكن إجراء أي تغييرات على المنتج."],
        ["الطلبات غير المسلمة", "في حال تعذر تسليم الشحنة وإعادتها إلينا:\n\n**في حال رغبتكم بإلغاء الطلب:**\nسيتم خصم رسوم الشحن والإرجاع الأصلية من إجمالي قيمة الطلب.\n\n**في حال رغبتكم باستلام الطلب مرة أخرى:**\nستتحملون رسوم الشحن الإضافية للتسليم الثاني."],
        ["عيوب التصنيع", "رضاكم يهمنا. إذا استلمتم منتجًا به عيب مصنعي، يُرجى التواصل معنا خلال ٢٤ ساعة من استلام طلبكم.\n\nلمساعدتنا في مراجعة المشكلة بسرعة، يُرجى تزويدنا بصور واضحة أو مقطع فيديو يُظهر العيب.\n\nبعد مراجعة طلبكم، سنساعدكم في استبدال المنتج أو استرداد ثمنه، حسب الاقتضاء."],
        ["معلومات توصيل غير صحيحة", "يرجى التأكد من صحة عنوان التوصيل ورقم الهاتف الجوال عند تقديم طلبك.\n\nيتحمل العميل أي تكاليف إضافية ناتجة عن معلومات توصيل غير صحيحة أو ناقصة، بما في ذلك تكاليف إرجاع الشحنة أو إعادة التوصيل."],
        ["تلف الشحن والتسرب", "نحرص على تغليف كل طلب بعناية فائقة قبل شحنه.\n\nفي حال وصول طلبك تالفًا أو متسربًا أو متضررًا أثناء النقل، يُرجى التواصل مباشرةً مع شركة الشحن للإبلاغ عن المشكلة وطلب التعويض."],
      ],
    },
  ],
};

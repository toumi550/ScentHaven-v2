/**
 * SCENTHAVEN - Application JavaScript
 * "Votre identité, en parfum"
 */


// Supabase configuration
const SUPABASE_URL = 'https://ndzgzrfqncehswafwtmb.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5kemd6cmZxbmNlaHN3YWZ3dG1iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY5MzE5NzAsImV4cCI6MjA4MjUwNzk3MH0.nhf3iynVsvKQ7TACjc5dYPb6EbJgg0iucQbwKvR9ZE8';
const supabaseClient = typeof window !== 'undefined' && window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;
const supabase = supabaseClient;

// =============================================
// TRANSLATIONS (FR/AR)
// =============================================
const translations = {
    fr: {
        slogan: "« Votre identité, en parfum »",
        "nav.home": "Accueil",
        "nav.products": "Collection",
        "nav.delivery": "Livraison",
        "nav.about": "À propos",
        "nav.contact": "Contact",
        "nav.admin": "Administration",
        "delivery.page.title": "Livraison en Algérie",
        "delivery.page.subtitle": "Domicile ou Stop Desk selon votre wilaya. Paiement à la livraison (COD).",
        "delivery.section.delays.title": "Délais",
        "delivery.section.delays.text": "En général, la livraison se fait sous 24-48h selon la wilaya et la disponibilité du transporteur.",
        "delivery.section.modes.title": "Modes de livraison",
        "delivery.section.modes.domicile": "<strong>Domicile</strong> : livraison à votre adresse.",
        "delivery.section.modes.stopdesk": "<strong>Stop Desk</strong> : retrait en agence / point relais (selon disponibilité).",
        "delivery.section.payment.title": "Paiement",
        "delivery.section.payment.text": "<strong>Paiement à la livraison (COD)</strong> : vous payez à la réception.",
        "delivery.section.questions.title": "Questions",
        "delivery.section.questions.text": "Pour toute question (wilaya, frais, suivi), contactez-nous via <a href=\"contact.html\" style=\"color: var(--color-gold);\">Contact</a>.",
        "about.page.title": "À propos de ScentHaven",
        "about.page.subtitle": "Votre boutique de parfums de luxe en Algérie.",
        "about.page.p1": "ScentHaven sélectionne des parfums originaux (bouteilles scellées) et propose aussi des <strong>décants</strong> (achat par ML) pour vous permettre de tester une fragrance avant de l’adopter.",
        "about.page.p2": "Nous mettons l’accent sur : l’authenticité, la qualité, un service client réactif et une livraison rapide en Algérie.",
        "about.page.h2.decant": "Pourquoi acheter en décant (par ML) ?",
        "about.page.p.decant": "Le décant est idéal si vous cherchez un parfum de niche, si vous voulez découvrir une nouvelle marque, ou si vous voulez un format pratique avant de commander une bouteille.",
        "about.page.h2.question": "Vous avez une question ?",
        "about.page.p.question": "Contactez-nous via la page <a href=\"contact.html\" style=\"color: var(--color-gold);\">Contact</a> (Instagram / TikTok / email / téléphone).",
        "contact.page.title": "Contactez ScentHaven",
        "contact.page.subtitle": "Questions, conseils, disponibilité, livraison : on vous répond rapidement.",
        "contact.page.links": "Pour consulter les parfums disponibles, allez sur <a href=\"collection.html\" style=\"color: var(--color-gold);\">Collection</a>. Pour les informations de livraison, consultez <a href=\"livraison.html\" style=\"color: var(--color-gold);\">Livraison</a>.",
        "legal.terms.title": "Conditions générales",
        "legal.terms.intro": "Cette page présente les conditions générales de vente. Vous pouvez adapter le contenu selon votre activité (prix, livraison, retours, paiement, etc.).",
        "legal.terms.products.title": "1. Produits",
        "legal.terms.products.text": "Les produits proposés sont des parfums (bouteilles scellées) et/ou des décants (achat par ML), selon la disponibilité.",
        "legal.terms.orders.title": "2. Commandes",
        "legal.terms.orders.text": "Une commande est confirmée après validation des informations client et disponibilité des produits.",
        "legal.terms.prices.title": "3. Prix",
        "legal.terms.prices.text": "Les prix sont affichés en DZD. Ils peuvent être mis à jour sans préavis.",
        "legal.terms.delivery.title": "4. Livraison",
        "legal.terms.delivery.text": "Voir la page <a href=\"livraison.html\" style=\"color: var(--color-gold);\">Livraison</a> pour les modalités et délais.",
        "legal.terms.contact.title": "5. Contact",
        "legal.terms.contact.text": "Pour toute question, contactez-nous via <a href=\"contact.html\" style=\"color: var(--color-gold);\">Contact</a>.",
        "legal.privacy.title": "Confidentialité",
        "legal.privacy.intro": "Cette page décrit comment ScentHaven traite vos données (nom, téléphone, adresse) pour gérer vos commandes.",
        "legal.privacy.data.title": "Données collectées",
        "legal.privacy.data.text": "Lors d’une commande, nous collectons les informations nécessaires à la livraison et au service client.",
        "legal.privacy.usage.title": "Utilisation",
        "legal.privacy.usage.text": "Les données sont utilisées uniquement pour traiter les commandes, la livraison et l’assistance.",
        "legal.privacy.contact.title": "Contact",
        "legal.privacy.contact.text": "Pour toute question, contactez-nous via <a href=\"contact.html\" style=\"color: var(--color-gold);\">Contact</a>.",
        "legal.returns.title": "Retours & Échanges",
        "legal.returns.intro": "Cette page décrit la politique de retours et échanges. Vous pouvez l’adapter selon vos règles (produits scellés, décants, etc.).",
        "legal.returns.sealed.title": "Produits scellés",
        "legal.returns.sealed.text": "Les retours dépendent de l’état du produit et des conditions de vente.",
        "legal.returns.decants.title": "Décants (achat par ML)",
        "legal.returns.decants.text": "Les décants étant des produits personnalisés, les retours peuvent être limités (à préciser).",
        "legal.returns.contact.title": "Contact",
        "legal.returns.contact.text": "Pour initier une demande, contactez-nous via <a href=\"contact.html\" style=\"color: var(--color-gold);\">Contact</a>.",
        "checkout.wilayaPlaceholder": "Sélectionner une wilaya",
        "checkout.deliveryType": "Type de livraison *",
        "checkout.deliveryType.domicile": "Domicile",
        "checkout.deliveryType.stopdesk": "Stop Desk",
        "collection.page.title": "Notre collection de parfums",
        "collection.page.subtitle": "Parfums de luxe, fragrances de niche, bouteilles scellées et achat par ML (décant) en Algérie.",
        "collection.page.p1": "ScentHaven sélectionne des parfums originaux et des fragrances d'exception. Vous pouvez acheter une bouteille scellée ou choisir un décant par ML pour tester avant d'adopter.",
        "collection.page.p2": "Vous avez besoin d'aide pour choisir ? Consultez la page <a href=\"a-propos.html\" style=\"color: var(--color-gold);\">À propos</a> ou contactez-nous via <a href=\"contact.html\" style=\"color: var(--color-gold);\">Contact</a>.",
        "marquee.luxe": "Luxe",
        "marquee.elegance": "Élégance",
        "marquee.raffinement": "Raffinement",
        "marquee.exclusivite": "Exclusivité",
        "marquee.authenticite": "Authenticité",
        "marquee.slogan": "Votre identité, en parfum",
        "features.delivery.title": "Livraison Rapide",
        "features.delivery.text": "Livraison express partout en Algérie sous 24-48h",
        "features.authentic.title": "100% Authentique",
        "features.authentic.text": "Tous nos parfums sont certifiés originaux",
        "features.payment.title": "Paiement à la Livraison",
        "features.payment.text": "Payez en toute sécurité à la réception",
        "features.service.title": "Service Client",
        "features.service.text": "Une équipe dédiée à votre satisfaction",
        "hero.slogan": "« Votre identité, en parfum »",
        "hero.cta": "Découvrir la Collection",
        "products.title": "Notre Collection",
        "products.subtitle": "Des fragrances d'exception pour révéler votre identité",
        "search.placeholder": "Rechercher un parfum...",
        "filter.price.all": "Tous les prix",
        "filter.price.under5000": "Moins de 5 000 DZD",
        "filter.price.5000to10000": "5 000 - 10 000 DZD",
        "filter.price.10000to20000": "10 000 - 20 000 DZD",
        "filter.price.over20000": "Plus de 20 000 DZD",
        "filter.availability.all": "Disponibilité",
        "filter.availability.inStock": "En stock",
        "filter.availability.outOfStock": "Rupture",
        "filter.availability.bottle": "Bouteille scellée",
        "filter.availability.decant": "Par ML",
        "product.bottle": "Bouteille",
        "product.decant": "Par ML",
        "product.mlRemaining": "ml restants",
        "product.mlAvailable": "ml disponibles",
        "product.chooseSize": "Choisir la taille :",
        "product.choosePurchaseType": "Choisir le type d'achat :",
        "product.buyByMl": "Acheter par ML",
        "product.buyBottle": "Acheter la bouteille",
        "product.bottlePrice": "Prix bouteille",
        "product.startingFrom": "À partir de",
        "sort.default": "Trier par",
        "sort.priceAsc": "Prix croissant",
        "sort.priceDesc": "Prix décroissant",
        "sort.nameAsc": "Nom A-Z",
        "sort.nameDesc": "Nom Z-A",
        "product.sku": "SKU",
        "product.availability": "Disponibilité",
        "product.quantity": "Quantité",
        "product.addToCart": "Ajouter au panier",
        "product.inStock": "En stock",
        "product.lowStock": "Stock limité",
        "product.outOfStock": "Rupture de stock",
        "cart.title": "Votre Panier",
        "cart.empty": "Votre panier est vide",
        "cart.subtotal": "Sous-total",
        "cart.checkout": "Passer la commande",
        "checkout.title": "Finaliser votre commande",
        "checkout.name": "Nom complet *",
        "checkout.phone": "Téléphone *",
        "checkout.email": "Email",
        "checkout.address": "Adresse de livraison *",
        "checkout.wilaya": "Wilaya *",
        "checkout.paymentMethod": "Mode de paiement",
        "checkout.cod": "Paiement à la livraison (COD)",
        "checkout.online": "Paiement en ligne (bientôt)",
        "checkout.notes": "Notes (optionnel)",
        "checkout.summary": "Récapitulatif",
        "checkout.shipping": "Livraison",
        "checkout.total": "Total",
        "checkout.placeOrder": "Confirmer la commande",
        "toast.addedToCart": "Produit ajouté au panier",
        "toast.orderSuccess": "Commande enregistrée avec succès !",
        "toast.orderError": "Erreur lors de la commande",
        "bestsellers.title": "Meilleures Ventes",
        "bestsellers.subtitle": "Les parfums préférés de nos clients",
        "testimonials.title": "Avis Clients",
        "testimonials.subtitle": "Ce que nos clients disent de nous",
        "testimonials.quote1": "Service impeccable et parfums 100% authentiques. Je recommande vivement ScentHaven !",
        "testimonials.quote2": "Livraison rapide et emballage soigné. Mon Dior Homme Intense est parfait.",
        "testimonials.quote3": "Enfin une boutique de confiance pour les parfums de luxe en Algérie. Merci !",
        "testimonials.author1": "Karim B.",
        "testimonials.author2": "Amina S.",
        "testimonials.author3": "Yacine M.",
        "testimonials.location1": "Alger",
        "testimonials.location2": "Oran",
        "testimonials.location3": "Constantine",
        "about.title": "À propos",
        "newsletter.title": "Restez Informé",
        "newsletter.subtitle": "Inscrivez-vous pour recevoir nos offres exclusives et nouveautés",
        "newsletter.emailPlaceholder": "Votre adresse email",
        "newsletter.cta": "S'inscrire",
        "contact.title": "Contactez-Nous",
        "contact.subtitle": "Une question ? N'hésitez pas à nous contacter",
        "contact.addressLabel": "Adresse",
        "contact.addressValue": "Alger, Algérie",
        "contact.phoneLabel": "Téléphone",
        "contact.emailLabel": "Email",
        "contact.form.name": "Votre nom",
        "contact.form.email": "Votre email",
        "contact.form.subject": "Sujet",
        "contact.form.message": "Votre message",
        "contact.form.submit": "Envoyer le message",
        "about.text": "ScentHaven vous propose une sélection exclusive des plus grandes maisons de parfumerie. Chaque fragrance est soigneusement choisie pour refléter l'élégance, le raffinement et l'unicité de votre personnalité. Découvrez des parfums d'exception qui révèlent votre identité.",
        "footer.description": "Votre destination pour les parfums de luxe en Algérie.",
        "footer.navigation": "Navigation",
        "footer.contact": "Contact",
        "footer.legal": "Légal",
        "footer.terms": "Conditions générales",
        "footer.privacy": "Confidentialité",
        "footer.returns": "Retours & Échanges",
        "footer.address": "Alger, Algérie",
        "footer.rights": "Tous droits réservés."
    },
    ar: {
        slogan: "« هويتك، في عطر »",
        "nav.home": "الرئيسية",
        "nav.products": "المجموعة",
        "nav.delivery": "التوصيل",
        "nav.about": "من نحن",
        "nav.contact": "اتصل بنا",
        "nav.admin": "الإدارة",
        "delivery.page.title": "التوصيل في الجزائر",
        "delivery.page.subtitle": "توصيل للمنزل أو ستوب ديسك حسب ولايتك. الدفع عند الاستلام (COD).",
        "delivery.section.delays.title": "الآجال",
        "delivery.section.delays.text": "عادةً يتم التوصيل خلال 24-48 ساعة حسب الولاية وتوفر شركة التوصيل.",
        "delivery.section.modes.title": "طرق التوصيل",
        "delivery.section.modes.domicile": "<strong>للمنزل</strong> : توصيل إلى عنوانك.",
        "delivery.section.modes.stopdesk": "<strong>ستوب ديسك</strong> : استلام من الوكالة / نقطة الاستلام (حسب التوفر).",
        "delivery.section.payment.title": "الدفع",
        "delivery.section.payment.text": "<strong>الدفع عند الاستلام (COD)</strong> : تدفع عند الاستلام.",
        "delivery.section.questions.title": "أسئلة",
        "delivery.section.questions.text": "لأي استفسار (الولاية، الرسوم، التتبع)، تواصل معنا عبر <a href=\"contact.html\" style=\"color: var(--color-gold);\">اتصل بنا</a>.",
        "about.page.title": "حول ScentHaven",
        "about.page.subtitle": "متجرك للعطور الفاخرة في الجزائر.",
        "about.page.p1": "يختار ScentHaven عطورًا أصلية (قوارير مختومة) ويوفر أيضًا <strong>ديكان</strong> (شراء بالمل) لتجربة العطر قبل اعتماده.",
        "about.page.p2": "نركز على: الأصالة، الجودة، خدمة عملاء سريعة، وتوصيل سريع داخل الجزائر.",
        "about.page.h2.decant": "لماذا تشتري ديكان (بالمل)؟",
        "about.page.p.decant": "الديكان مثالي إذا كنت تبحث عن عطر نيش، أو تريد اكتشاف علامة جديدة، أو تحتاج حجمًا عمليًا قبل طلب قارورة كاملة.",
        "about.page.h2.question": "هل لديك سؤال؟",
        "about.page.p.question": "تواصل معنا عبر صفحة <a href=\"contact.html\" style=\"color: var(--color-gold);\">اتصل بنا</a> (إنستغرام / تيك توك / بريد إلكتروني / هاتف).",
        "contact.page.title": "تواصل مع ScentHaven",
        "contact.page.subtitle": "أسئلة، نصائح، توفر، توصيل: نرد عليك بسرعة.",
        "contact.page.links": "للاطلاع على العطور المتوفرة، انتقل إلى <a href=\"collection.html\" style=\"color: var(--color-gold);\">المجموعة</a>. ولمعلومات التوصيل، راجع <a href=\"livraison.html\" style=\"color: var(--color-gold);\">التوصيل</a>.",
        "legal.terms.title": "الشروط العامة",
        "legal.terms.intro": "توضح هذه الصفحة الشروط العامة للبيع. يمكنك تعديل المحتوى حسب نشاطك (الأسعار، التوصيل، الإرجاع، الدفع، إلخ).",
        "legal.terms.products.title": "1. المنتجات",
        "legal.terms.products.text": "المنتجات المعروضة هي عطور (قوارير مختومة) و/أو ديكان (شراء بالمل) حسب التوفر.",
        "legal.terms.orders.title": "2. الطلبات",
        "legal.terms.orders.text": "يتم تأكيد الطلب بعد التحقق من معلومات العميل وتوفر المنتجات.",
        "legal.terms.prices.title": "3. الأسعار",
        "legal.terms.prices.text": "الأسعار معروضة بالدينار الجزائري ويمكن تحديثها دون إشعار مسبق.",
        "legal.terms.delivery.title": "4. التوصيل",
        "legal.terms.delivery.text": "راجع صفحة <a href=\"livraison.html\" style=\"color: var(--color-gold);\">التوصيل</a> لمعرفة الشروط والآجال.",
        "legal.terms.contact.title": "5. التواصل",
        "legal.terms.contact.text": "لأي سؤال، تواصل معنا عبر <a href=\"contact.html\" style=\"color: var(--color-gold);\">اتصل بنا</a>.",
        "legal.privacy.title": "الخصوصية",
        "legal.privacy.intro": "تشرح هذه الصفحة كيف يتعامل ScentHaven مع بياناتك (الاسم، الهاتف، العنوان) لإدارة طلباتك.",
        "legal.privacy.data.title": "البيانات المجمعة",
        "legal.privacy.data.text": "عند إجراء طلب، نجمع المعلومات اللازمة للتوصيل وخدمة العملاء.",
        "legal.privacy.usage.title": "الاستخدام",
        "legal.privacy.usage.text": "تُستخدم البيانات فقط لمعالجة الطلبات والتوصيل والدعم.",
        "legal.privacy.contact.title": "التواصل",
        "legal.privacy.contact.text": "لأي سؤال، تواصل معنا عبر <a href=\"contact.html\" style=\"color: var(--color-gold);\">اتصل بنا</a>.",
        "legal.returns.title": "الإرجاع والاستبدال",
        "legal.returns.intro": "تصف هذه الصفحة سياسة الإرجاع والاستبدال. يمكنك تعديلها حسب قواعدك (منتجات مختومة، ديكان، إلخ).",
        "legal.returns.sealed.title": "المنتجات المختومة",
        "legal.returns.sealed.text": "يعتمد الإرجاع على حالة المنتج وشروط البيع.",
        "legal.returns.decants.title": "الديكان (شراء بالمل)",
        "legal.returns.decants.text": "نظرًا لأن الديكان منتجات مخصصة، قد تكون عمليات الإرجاع محدودة (يتم تحديدها).",
        "legal.returns.contact.title": "التواصل",
        "legal.returns.contact.text": "لبدء طلب، تواصل معنا عبر <a href=\"contact.html\" style=\"color: var(--color-gold);\">اتصل بنا</a>.",
        "checkout.wilayaPlaceholder": "اختر ولاية",
        "checkout.deliveryType": "نوع التوصيل *",
        "checkout.deliveryType.domicile": "للمنزل",
        "checkout.deliveryType.stopdesk": "ستوب ديسك",
        "collection.page.title": "مجموعة العطور لدينا",
        "collection.page.subtitle": "عطور فاخرة، عطور نيش، قوارير مختومة وشراء بالمل (ديكان) في الجزائر.",
        "collection.page.p1": "يختار ScentHaven عطورًا أصلية وروائح استثنائية. يمكنك شراء قارورة مختومة أو اختيار ديكان بالمل للتجربة قبل الاعتماد.",
        "collection.page.p2": "تحتاج مساعدة في الاختيار؟ راجع صفحة <a href=\"a-propos.html\" style=\"color: var(--color-gold);\">من نحن</a> أو تواصل معنا عبر <a href=\"contact.html\" style=\"color: var(--color-gold);\">اتصل بنا</a>.",
        "marquee.luxe": "فخامة",
        "marquee.elegance": "أناقة",
        "marquee.raffinement": "رقي",
        "marquee.exclusivite": "حصرية",
        "marquee.authenticite": "أصالة",
        "marquee.slogan": "هويتك، في عطر",
        "features.delivery.title": "توصيل سريع",
        "features.delivery.text": "توصيل سريع في جميع أنحاء الجزائر خلال 24-48 ساعة",
        "features.authentic.title": "100% أصلي",
        "features.authentic.text": "جميع عطورنا مضمونة الأصالة",
        "features.payment.title": "الدفع عند الاستلام",
        "features.payment.text": "ادفع بأمان عند الاستلام",
        "features.service.title": "خدمة العملاء",
        "features.service.text": "فريق مخصص لرضاك",
        "hero.slogan": "« هويتك، في عطر »",
        "hero.cta": "اكتشف المجموعة",
        "products.title": "مجموعتنا",
        "products.subtitle": "عطور استثنائية لتكشف هويتك",
        "search.placeholder": "ابحث عن عطر...",
        "filter.price.all": "جميع الأسعار",
        "filter.price.under5000": "أقل من 5,000 دج",
        "filter.price.5000to10000": "5,000 - 10,000 دج",
        "filter.price.10000to20000": "10,000 - 20,000 دج",
        "filter.price.over20000": "أكثر من 20,000 دج",
        "filter.availability.all": "التوفر",
        "filter.availability.inStock": "متوفر",
        "filter.availability.outOfStock": "غير متوفر",
        "filter.availability.bottle": "زجاجة مختومة",
        "filter.availability.decant": "بالمل",
        "product.bottle": "زجاجة",
        "product.decant": "بالمل",
        "product.mlRemaining": "مل متبقي",
        "product.mlAvailable": "مل متوفر",
        "product.chooseSize": "اختر الحجم:",
        "product.choosePurchaseType": "اختر نوع الشراء:",
        "product.buyByMl": "شراء بالمل",
        "product.buyBottle": "شراء الزجاجة",
        "product.bottlePrice": "سعر الزجاجة",
        "product.startingFrom": "ابتداءً من",
        "sort.default": "ترتيب حسب",
        "sort.priceAsc": "السعر تصاعدي",
        "sort.priceDesc": "السعر تنازلي",
        "sort.nameAsc": "الاسم أ-ي",
        "sort.nameDesc": "الاسم ي-أ",
        "product.sku": "الرمز",
        "product.availability": "التوفر",
        "product.quantity": "الكمية",
        "product.addToCart": "أضف إلى السلة",
        "product.inStock": "متوفر",
        "product.lowStock": "كمية محدودة",
        "product.outOfStock": "غير متوفر",
        "cart.title": "سلة التسوق",
        "cart.empty": "سلتك فارغة",
        "cart.subtotal": "المجموع الفرعي",
        "cart.checkout": "إتمام الطلب",
        "checkout.title": "إتمام طلبك",
        "checkout.name": "الاسم الكامل *",
        "checkout.phone": "الهاتف *",
        "checkout.email": "البريد الإلكتروني",
        "checkout.address": "عنوان التوصيل *",
        "checkout.wilaya": "الولاية *",
        "checkout.paymentMethod": "طريقة الدفع",
        "checkout.cod": "الدفع عند الاستلام",
        "checkout.online": "الدفع الإلكتروني (قريباً)",
        "checkout.notes": "ملاحظات (اختياري)",
        "checkout.summary": "ملخص الطلب",
        "checkout.shipping": "التوصيل",
        "checkout.total": "المجموع",
        "checkout.placeOrder": "تأكيد الطلب",
        "toast.addedToCart": "تمت الإضافة إلى السلة",
        "toast.orderSuccess": "تم تسجيل طلبك بنجاح!",
        "toast.orderError": "حدث خطأ أثناء الطلب",
        "bestsellers.title": "أفضل المبيعات",
        "bestsellers.subtitle": "العطور المفضلة لدى زبائننا",
        "testimonials.title": "آراء العملاء",
        "testimonials.subtitle": "ما يقوله زبائننا عنا",
        "testimonials.quote1": "خدمة مثالية وعطور أصلية %100. أنصح بشدة بـ ScentHaven!",
        "testimonials.quote2": "توصيل سريع وتغليف متقن. ديور هوم إنتنس وصل في أبهى حلة.",
        "testimonials.quote3": "أخيراً متجر موثوق للعطور الفاخرة في الجزائر. شكراً لكم!",
        "testimonials.author1": "كريم ب.",
        "testimonials.author2": "أمينة س.",
        "testimonials.author3": "ياسين م.",
        "testimonials.location1": "الجزائر",
        "testimonials.location2": "وهران",
        "testimonials.location3": "قسنطينة",
        "about.title": "من نحن",
        "newsletter.title": "ابقَ على اطلاع",
        "newsletter.subtitle": "سجّل لتصلك عروضنا الحصرية وآخر المستجدات",
        "newsletter.emailPlaceholder": "بريدك الإلكتروني",
        "newsletter.cta": "اشترك",
        "contact.title": "اتصل بنا",
        "contact.subtitle": "لديك سؤال؟ لا تتردد في التواصل معنا",
        "contact.addressLabel": "العنوان",
        "contact.addressValue": "الجزائر العاصمة، الجزائر",
        "contact.phoneLabel": "الهاتف",
        "contact.emailLabel": "البريد الإلكتروني",
        "contact.form.name": "اسمك",
        "contact.form.email": "بريدك الإلكتروني",
        "contact.form.subject": "الموضوع",
        "contact.form.message": "رسالتك",
        "contact.form.submit": "أرسل الرسالة",
        "about.text": "ميزون أرومي تقدم لكم مجموعة حصرية من أكبر دور العطور العالمية. كل عطر يتم اختياره بعناية ليعكس الأناقة والرقي وتفرد شخصيتك. اكتشف عطوراً استثنائية تكشف هويتك.",
        "footer.description": "وجهتك للعطور الفاخرة في الجزائر.",
        "footer.navigation": "التنقل",
        "footer.contact": "اتصل بنا",
        "footer.legal": "قانوني",
        "footer.terms": "الشروط والأحكام",
        "footer.privacy": "الخصوصية",
        "footer.returns": "الإرجاع والاستبدال",
        "footer.address": "الجزائر العاصمة، الجزائر",
        "footer.rights": "جميع الحقوق محفوظة."
    }
};

// =============================================
// SHIPPING RATES BY WILAYA (ZR Express)
// =============================================
const shippingRates = {
    '01': { domicile: 1400, stopdesk: 900 },   // Adrar
    '02': { domicile: 750, stopdesk: 450 },    // Chlef
    '03': { domicile: 950, stopdesk: 600 },    // Laghouat
    '04': { domicile: 800, stopdesk: 450 },    // Oum El Bouaghi
    '05': { domicile: 800, stopdesk: 450 },    // Batna
    '06': { domicile: 800, stopdesk: 450 },    // Béjaïa
    '07': { domicile: 950, stopdesk: 600 },    // Biskra
    '08': { domicile: 1100, stopdesk: 650 },   // Béchar
    '09': { domicile: 400, stopdesk: 300 },    // Blida
    '10': { domicile: 750, stopdesk: 450 },    // Bouira
    '11': { domicile: 1600, stopdesk: 1050 },  // Tamanrasset
    '12': { domicile: 850, stopdesk: 450 },    // Tébessa
    '13': { domicile: 850, stopdesk: 500 },    // Tlemcen
    '14': { domicile: 800, stopdesk: 450 },    // Tiaret
    '15': { domicile: 750, stopdesk: 450 },    // Tizi Ouzou
    '16': { domicile: 500, stopdesk: 350 },    // Alger
    '17': { domicile: 950, stopdesk: 600 },    // Djelfa
    '18': { domicile: 800, stopdesk: 450 },    // Jijel
    '19': { domicile: 750, stopdesk: 450 },    // Sétif
    '20': { domicile: 800, stopdesk: 500 },    // Saïda
    '21': { domicile: 800, stopdesk: 450 },    // Skikda
    '22': { domicile: 800, stopdesk: 450 },    // Sidi Bel Abbès
    '23': { domicile: 800, stopdesk: 450 },    // Annaba
    '24': { domicile: 800, stopdesk: 450 },    // Guelma
    '25': { domicile: 800, stopdesk: 450 },    // Constantine
    '26': { domicile: 750, stopdesk: 450 },    // Médéa
    '27': { domicile: 800, stopdesk: 450 },    // Mostaganem
    '28': { domicile: 850, stopdesk: 500 },    // M'Sila
    '29': { domicile: 800, stopdesk: 450 },    // Mascara
    '30': { domicile: 950, stopdesk: 600 },    // Ouargla
    '31': { domicile: 800, stopdesk: 450 },    // Oran
    '32': { domicile: 1100, stopdesk: 600 },   // El Bayadh
    '33': { domicile: 0, stopdesk: 0 },        // Illizi (non desservi)
    '34': { domicile: 750, stopdesk: 450 },    // Bordj Bou Arreridj
    '35': { domicile: 750, stopdesk: 450 },    // Boumerdès
    '36': { domicile: 800, stopdesk: 450 },    // El Tarf
    '37': { domicile: 0, stopdesk: 0 },        // Tindouf (non desservi)
    '38': { domicile: 800, stopdesk: 0 },      // Tissemsilt
    '39': { domicile: 950, stopdesk: 600 },    // El Oued
    '40': { domicile: 800, stopdesk: 0 },      // Khenchela
    '41': { domicile: 800, stopdesk: 450 },    // Souk Ahras
    '42': { domicile: 750, stopdesk: 450 },    // Tipaza
    '43': { domicile: 800, stopdesk: 450 },    // Mila
    '44': { domicile: 750, stopdesk: 450 },    // Aïn Defla
    '45': { domicile: 1100, stopdesk: 600 },   // Naâma
    '46': { domicile: 800, stopdesk: 450 },    // Aïn Témouchent
    '47': { domicile: 950, stopdesk: 600 },    // Ghardaïa
    '48': { domicile: 800, stopdesk: 450 },    // Relizane
    '49': { domicile: 1400, stopdesk: 0 },     // Timimoun
    '50': { domicile: 0, stopdesk: 0 },        // Bordj Badji Mokhtar (non desservi)
    '51': { domicile: 950, stopdesk: 600 },    // Ouled Djellal
    '52': { domicile: 1000, stopdesk: 0 },     // Béni Abbès
    '53': { domicile: 1600, stopdesk: 0 },     // In Salah
    '54': { domicile: 1600, stopdesk: 0 },     // In Guezzam
    '55': { domicile: 950, stopdesk: 600 },    // Touggourt
    '56': { domicile: 0, stopdesk: 0 },        // Djanet (non desservi)
    '57': { domicile: 950, stopdesk: 0 },      // M'Ghair
    '58': { domicile: 950, stopdesk: 600 }     // El Meniaa
};

// =============================================
// INITIAL PRODUCTS DATA (Fallback)
// =============================================
const initialProducts = [
    {
        id: "spicebomb-vr",
        sku: "MA-SPICE-001",
        nameFr: "Spicebomb V&R",
        nameAr: "سبايسبومب فيكتور آند رولف",
        descriptionFr: "Une explosion épicée et intense. Notes de cannelle, safran, cuir et tabac pour un homme audacieux et charismatique.",
        descriptionAr: "انفجار حار ومكثف. نفحات من القرفة والزعفران والجلد والتبغ لرجل جريء وذو كاريزما.",
        price: 15000,
        stock: 10,
        images: ["./assets/images/Spicebomb-vr.jpg", "./assets/images/Spicebomb-vr2.jpg"],
        videos: [],
        brand: "Viktor & Rolf"
    },
    {
        id: "stronger-with-you-intensely",
        sku: "MA-SWYI-002",
        nameFr: "Stronger With You Intensely",
        nameAr: "سترونغر ويذ يو إنتنسلي",
        descriptionFr: "Un parfum gourmand et sensuel avec des notes de cannelle, vanille et ambre. Irrésistible et addictif.",
        descriptionAr: "عطر حلو وحسي مع نفحات من القرفة والفانيليا والعنبر. لا يقاوم وإدماني.",
        price: 14500,
        stock: 8,
        images: ["./assets/images/Stronger with you intensely.jpeg", "./assets/images/Stronger with you intensely2.jpg"],
        videos: ["./assets/images/Stronger with you intensely.mp4"],
        brand: "Emporio Armani"
    },
    {
        id: "stronger-with-you-absolutely",
        sku: "MA-SWYA-003",
        nameFr: "Stronger With You Absolutely",
        nameAr: "سترونغر ويذ يو أبسولوتلي",
        descriptionFr: "L'intensité absolue. Vanille caramélisée, bois de cachemire et musc pour une présence inoubliable.",
        descriptionAr: "الكثافة المطلقة. فانيليا كراميل وخشب الكشمير والمسك لحضور لا يُنسى.",
        price: 16000,
        stock: 6,
        images: ["./assets/images/Stronger with you absolutely.jpg", "./assets/images/Stronger with you absolutely2.jpg"],
        videos: [],
        brand: "Emporio Armani"
    },
    {
        id: "dior-homme-intense",
        sku: "MA-DHI-004",
        nameFr: "Dior Homme Intense",
        nameAr: "ديور هوم إنتنس",
        descriptionFr: "L'élégance masculine à son apogée. Iris, ambre et bois précieux pour un gentleman moderne.",
        descriptionAr: "الأناقة الذكورية في ذروتها. السوسن والعنبر والأخشاب الثمينة لرجل عصري أنيق.",
        price: 18000,
        stock: 5,
        images: ["./assets/images/Dior Homme intense.jpg", "./assets/images/Dior Homme intense2.jpg"],
        videos: [],
        brand: "Dior"
    },
    {
        id: "armani-code",
        sku: "MA-AC-005",
        nameFr: "Armani Code",
        nameAr: "أرماني كود",
        descriptionFr: "Le code de la séduction. Bergamote, olive verte et cuir pour un charme irrésistible.",
        descriptionAr: "رمز الإغراء. البرغموت والزيتون الأخضر والجلد لسحر لا يقاوم.",
        price: 13500,
        stock: 12,
        images: ["./assets/images/Armani code.jpg", "./assets/images/Armani code2.jpg"],
        videos: [],
        brand: "Giorgio Armani"
    },
    {
        id: "scandal-absolu",
        sku: "MA-SCAB-006",
        nameFr: "Scandal Absolu",
        nameAr: "سكاندال أبسولو",
        descriptionFr: "L'audace absolue. Miel, vanille et bois de santal pour un parfum provocant et sensuel.",
        descriptionAr: "الجرأة المطلقة. العسل والفانيليا وخشب الصندل لعطر استفزازي وحسي.",
        price: 17000,
        stock: 7,
        images: ["./assets/images/Scandal absoulu.jpg", "./assets/images/Scandal absoulu2.jpg"],
        videos: ["./assets/images/Scandal absoulu.mp4"],
        brand: "Jean Paul Gaultier"
    },
    {
        id: "scandal-intense",
        sku: "MA-SCI-007",
        nameFr: "Scandal Intense",
        nameAr: "سكاندال إنتنس",
        descriptionFr: "L'intensité du scandale. Mandarine, cannelle et praline pour une addiction gourmande.",
        descriptionAr: "كثافة الفضيحة. اليوسفي والقرفة والبرالين لإدمان حلو.",
        price: 16500,
        stock: 4,
        images: ["./assets/images/Scandal intense.jpg", "./assets/images/Scandal intense2.jpg"],
        videos: [],
        brand: "Jean Paul Gaultier"
    },
    {
        id: "ysl-myself-absolu",
        sku: "MA-YMA-008",
        nameFr: "YSL Myself Absolu",
        nameAr: "واي إس إل مايسلف أبسولو",
        descriptionFr: "L'essence de soi. Orange douce, fleur d'oranger et bois de cèdre pour une signature unique.",
        descriptionAr: "جوهر الذات. البرتقال الحلو وزهر البرتقال وخشب الأرز لتوقيع فريد.",
        price: 19000,
        stock: 6,
        images: ["./assets/images/YSL Myself absoulu.jpg", "./assets/images/YSL Myself absoulu2.jpg"],
        videos: [],
        brand: "Yves Saint Laurent"
    },
    {
        id: "ysl-myself-le-parfum",
        sku: "MA-YMLP-009",
        nameFr: "YSL Myself Le Parfum",
        nameAr: "واي إس إل مايسلف لو بارفوم",
        descriptionFr: "L'ultime expression de soi. Fleur d'oranger intense, vanille et bois précieux.",
        descriptionAr: "التعبير الأقصى عن الذات. زهر البرتقال المكثف والفانيليا والأخشاب الثمينة.",
        price: 21000,
        stock: 3,
        images: ["./assets/images/YSL Myself le parfum.jpg", "./assets/images/YSL Myself le parfum2.jpg"],
        videos: [],
        brand: "Yves Saint Laurent"
    },
    {
        id: "nishane-ani",
        sku: "MA-NANI-010",
        nameFr: "Nishane Ani",
        nameAr: "نيشان آني",
        descriptionFr: "Une création de niche exceptionnelle. Bergamote, jasmin et vanille pour un sillage envoûtant.",
        descriptionAr: "إبداع نيش استثنائي. البرغموت والياسمين والفانيليا لشذا ساحر.",
        price: 28000,
        stock: 4,
        images: ["./assets/images/Nishan ani.jpg", "./assets/images/Nishan ani2.jpg"],
        videos: [],
        brand: "Nishane"
    },
    {
        id: "xerjoff-alexandria-2",
        sku: "MA-XA2-011",
        nameFr: "Xerjoff Alexandria 2",
        nameAr: "زيرجوف الإسكندرية 2",
        descriptionFr: "Le luxe à l'état pur. Oud, ambre et roses de Damas pour une opulence royale.",
        descriptionAr: "الفخامة في أنقى صورها. العود والعنبر وورد دمشق لعظمة ملكية.",
        price: 35000,
        stock: 2,
        images: ["./assets/images/Xerjoff Alexandria 2.jpg", "./assets/images/Xerjoff Alexandria 2.2.jpg"],
        videos: ["./assets/images/Xerjoff Alexandria 2.mp4"],
        brand: "Xerjoff"
    },
    {
        id: "versace-eros",
        sku: "MA-VE-012",
        nameFr: "Versace Eros",
        nameAr: "فرساتشي إيروس",
        descriptionFr: "La passion incarnée. Menthe, pomme verte et vanille pour un dieu grec moderne.",
        descriptionAr: "العاطفة المتجسدة. النعناع والتفاح الأخضر والفانيليا لإله إغريقي عصري.",
        price: 12000,
        stock: 15,
        images: ["./assets/images/Versace Eros.jpg", "./assets/images/Versace Eros2.jpg"],
        videos: ["./assets/images/Versace Eros.mp4"],
        brand: "Versace"
    },
    {
        id: "dior-homme-parfum",
        sku: "MA-DHP-013",
        nameFr: "Dior Homme Parfum",
        nameAr: "ديور هوم بارفوم",
        descriptionFr: "L'excellence masculine. Iris, cuir et bois de cèdre pour une signature indélébile.",
        descriptionAr: "التميز الذكوري. السوسن والجلد وخشب الأرز لتوقيع لا يُمحى.",
        price: 22000,
        stock: 4,
        images: ["./assets/images/Dior Homme parfum.jpg", "./assets/images/Dior Homme parfum2.jpg"],
        videos: [],
        brand: "Dior"
    },
    {
        id: "1-million-gold",
        sku: "MA-1MG-014",
        nameFr: "1 Million Gold",
        nameAr: "ون مليون غولد",
        descriptionFr: "Le succès incarné. Mandarine, cannelle et cuir pour un homme qui vise les sommets.",
        descriptionAr: "النجاح المتجسد. اليوسفي والقرفة والجلد لرجل يهدف للقمم.",
        price: 14000,
        stock: 10,
        images: ["./assets/images/1 millions gold.jpg", "./assets/images/1 millions gold2.jpg"],
        videos: ["./assets/images/1 millions gold.mp4"],
        brand: "Paco Rabanne"
    },
    {
        id: "ysl-y",
        sku: "MA-YSLY-015",
        nameFr: "YSL Y",
        nameAr: "واي إس إل واي",
        descriptionFr: "La fraîcheur audacieuse. Bergamote, gingembre et bois de cèdre pour un homme dynamique.",
        descriptionAr: "الانتعاش الجريء. البرغموت والزنجبيل وخشب الأرز لرجل نشيط.",
        price: 15500,
        stock: 8,
        images: ["./assets/images/YSL Y.jpg", "./assets/images/YSL Y2.jpg"],
        videos: [],
        brand: "Yves Saint Laurent"
    },
    {
        id: "terre-dhermes-le-parfum",
        sku: "MA-TDHLP-016",
        nameFr: "Terre d'Hermès Le Parfum",
        nameAr: "تير دي هيرميس لو بارفوم",
        descriptionFr: "L'essence de la terre. Orange, silex et bois de cèdre pour un homme ancré et élégant.",
        descriptionAr: "جوهر الأرض. البرتقال والصوان وخشب الأرز لرجل راسخ وأنيق.",
        price: 20000,
        stock: 5,
        images: ["./assets/images/Terre d'Hermés le parfum.jpg", "./assets/images/Terre d'Hermés le parfum2.jpg"],
        videos: [],
        brand: "Hermès"
    },
    {
        id: "bois-imperial",
        sku: "MA-BI-017",
        nameFr: "Bois Impérial",
        nameAr: "بوا إمبريال",
        descriptionFr: "La noblesse du bois. Cèdre, vétiver et épices pour une présence impériale.",
        descriptionAr: "نبل الخشب. الأرز والفيتيفر والتوابل لحضور إمبراطوري.",
        price: 32000,
        stock: 3,
        images: ["./assets/images/Bois impérial.jpg", "./assets/images/Bois impérial2.jpg"],
        videos: ["./assets/images/Bois impérial.mp4"],
        brand: "Essential Parfums"
    },
    {
        id: "mancera-cedrat-boise",
        sku: "MA-MCB-018",
        nameFr: "Mancera Cedrat Boisé",
        nameAr: "مانسيرا سيدرا بواز",
        descriptionFr: "La fraîcheur boisée. Cédrat, bois de santal et musc blanc pour une énergie vibrante.",
        descriptionAr: "الانتعاش الخشبي. الأترج وخشب الصندل والمسك الأبيض لطاقة نابضة.",
        price: 18000,
        stock: 7,
        images: ["./assets/images/Mancera cedrat boise.jpg", "./assets/images/Mancera cedrat boise2.jpg"],
        videos: ["./assets/images/Mancera cedrat boise.mp4"],
        brand: "Mancera"
    }
];

// =============================================
// APP STATE
// =============================================
let state = {
    products: [],
    cart: [],
    currentLang: 'fr',
    currentProduct: null,
    settings: {
        currency: 'DZD',
        shippingFee: 500,
        storeName: 'ScentHaven'
    }
};

// =============================================
// DOM ELEMENTS
// =============================================
let elements = {};

function initElements() {
    elements = {
        header: document.getElementById('header'),
        navMain: document.getElementById('nav-main'),
        menuToggle: document.getElementById('menu-toggle'),
        menuOverlay: document.getElementById('menu-overlay'),
        langToggle: document.getElementById('lang-toggle'),
        currentLang: document.getElementById('current-lang'),
        cartBtn: document.getElementById('cart-btn'),
        cartCount: document.getElementById('cart-count'),
        cartDrawer: document.getElementById('cart-drawer'),
        cartClose: document.getElementById('cart-close'),
        cartItems: document.getElementById('cart-items'),
        cartEmpty: document.getElementById('cart-empty'),
        cartFooter: document.getElementById('cart-footer'),
        cartSubtotal: document.getElementById('cart-subtotal'),
        cartOverlay: document.getElementById('cart-overlay'),
        btnCheckout: document.getElementById('btn-checkout'),
        productsGrid: document.getElementById('products-grid'),
        productsLoading: document.getElementById('products-loading'),
        searchInput: document.getElementById('search-input'),
        filterPrice: document.getElementById('filter-price'),
        filterAvailability: document.getElementById('filter-availability'),
        sortBy: document.getElementById('sort-by'),
        productModal: document.getElementById('product-modal'),
        modalClose: document.getElementById('modal-close'),
        galleryMain: document.getElementById('gallery-main'),
        galleryMainImg: document.getElementById('gallery-main-img'),
        galleryThumbnails: document.getElementById('gallery-thumbnails'),
        modalBrand: document.getElementById('modal-brand'),
        modalName: document.getElementById('modal-name'),
        modalPrice: document.getElementById('modal-price'),
        modalDescription: document.getElementById('modal-description'),
        modalSku: document.getElementById('modal-sku'),
        modalStock: document.getElementById('modal-stock'),
        qtyMinus: document.getElementById('qty-minus'),
        qtyPlus: document.getElementById('qty-plus'),
        qtyInput: document.getElementById('qty-input'),
        btnAddToCart: document.getElementById('btn-add-to-cart'),
        checkoutModal: document.getElementById('checkout-modal'),
        checkoutClose: document.getElementById('checkout-close'),
        checkoutForm: document.getElementById('checkout-form'),
        summaryItems: document.getElementById('summary-items'),
        summaryShipping: document.getElementById('summary-shipping'),
        summaryTotal: document.getElementById('summary-total'),
        toastContainer: document.getElementById('toast-container')
    };
}

// =============================================
// UTILITY FUNCTIONS
// =============================================
function formatPrice(price) {
    return new Intl.NumberFormat('fr-DZ').format(price) + ' ' + state.settings.currency;
}

function t(key) {
    return translations[state.currentLang][key] || key;
}

function updateTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.getAttribute('data-i18n-html');
        el.innerHTML = t(key);
    });
    
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = t(key);
    });
}

function showToast(message, type = 'success') {
    if (!elements.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            ${type === 'success' 
                ? '<polyline points="20 6 9 17 4 12"></polyline>' 
                : '<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>'}
        </svg>
        <span>${message}</span>
    `;
    elements.toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// =============================================
// PRODUCTS FUNCTIONS
// =============================================
// Fix broken image paths (for legacy data)
function fixImagePath(path) {
    if (!path) return './assets/images/placeholder.svg';
    // Fix Spicebomb path with special characters (multiple patterns)
    if (path.includes('Spicebomb')) {
        // Handle all variations: v&r, v%26r, v&amp;r
        return path
            .replace(/Spicebomb v&amp;r/gi, 'Spicebomb-vr')
            .replace(/Spicebomb v%26r/gi, 'Spicebomb-vr')
            .replace(/Spicebomb v&r/gi, 'Spicebomb-vr');
    }
    return path;
}

function getValidVideoUrls(videos) {
    let list = [];

    if (Array.isArray(videos)) {
        list = videos;
    } else if (typeof videos === 'string') {
        list = [videos];
    } else if (videos && typeof videos === 'object') {
        if (typeof videos.url === 'string') list = [videos.url];
        else if (typeof videos.src === 'string') list = [videos.src];
    }

    return list
        .filter(v => typeof v === 'string')
        .map(v => v.trim())
        .filter(Boolean)
        .filter(v => /\.(mp4|webm|ogg|mov|m4v)(\?|#|$)/i.test(v));
}

function fixProductImages(product) {
    // Special handling for Spicebomb product
    if (product.id === 'spicebomb-vr' || (product.nameFr && product.nameFr.includes('Spicebomb'))) {
        // Force correct images if missing or broken
        if (!product.images || product.images.length === 0 || 
            (product.images[0] && (product.images[0].includes('v&r') || product.images[0].includes('v%26r') || product.images[0].includes('v&amp;r')))) {
            product.images = ['./assets/images/Spicebomb-vr.jpg', './assets/images/Spicebomb-vr2.jpg'];
        }
    }
    
    if (product.images && Array.isArray(product.images)) {
        product.images = product.images.map(fixImagePath);
    }

    product.videos = getValidVideoUrls(product.videos);
    return product;
}

async function loadProducts() {
    if (!elements.productsGrid || !elements.productsLoading) return;
    elements.productsLoading.style.display = 'grid';
    elements.productsGrid.innerHTML = '';
    
    try {
        // Load from Supabase
        if (supabase) {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('name_fr', { ascending: true });
            
            if (error) throw error;
            
            if (data && data.length > 0) {
                // Map Supabase fields to frontend fields
                state.products = data.map(item => ({
                    ...item,
                    nameFr: item.name_fr,
                    nameAr: item.name_ar,
                    descriptionFr: item.description_fr,
                    descriptionAr: item.description_ar,
                }));
                console.log('Produits chargés depuis Supabase');
            }
        }
        
        // Fallback to initialProducts if no data
        if (state.products.length === 0) {
            state.products = initialProducts.map(fixProductImages);
            console.log('Produits chargés depuis les données locales (fallback)');
        }
        
        renderProducts(state.products);
    } catch (error) {
        console.error('Erreur chargement produits:', error);
        state.products = initialProducts.map(fixProductImages);
        renderProducts(state.products);
    } finally {
        elements.productsLoading.style.display = 'none';
    }
}

function renderProducts(products) {
    if (!elements.productsGrid) return;
    elements.productsGrid.innerHTML = products.map(product => {
        const name = state.currentLang === 'fr' ? (product.nameFr || product.name || 'Produit') : (product.nameAr || product.name || 'منتج');
        const videos = getValidVideoUrls(product.videos);
        const hasVideo = videos.length > 0;
        const hasImage = product.images && product.images.length > 0;
        const defaultImage = './assets/images/placeholder.svg';
        const mainImage = hasImage ? product.images[0] : defaultImage;
        
        // Determine stock status based on sale type
        const isDecant = product.sale_type === 'decant';
        const isBoth = product.sale_type === 'both';
        const isBottle = product.sale_type === 'bottle';
        const remainingMl = product.remaining_ml || 0;
        const stock = product.stock || 0;
        const bottleStock = product.bottle_stock || 0;
        
        let stockStatus, stockText, isOutOfStock;
        if (isBoth) {
            // For 'both' type: check both ML and bottle stock
            const mlAvailable = remainingMl > 0;
            const bottleAvailable = bottleStock > 0;
            isOutOfStock = !mlAvailable && !bottleAvailable;
            stockStatus = (mlAvailable || bottleAvailable) ? (remainingMl > 20 || bottleStock > 2 ? 'in-stock' : 'low-stock') : 'out-of-stock';
            stockText = isOutOfStock ? t('product.outOfStock') : `${remainingMl} ML + ${bottleStock} ${t('product.bottle')}`;
        } else if (isDecant) {
            isOutOfStock = remainingMl <= 0;
            stockStatus = remainingMl > 20 ? 'in-stock' : remainingMl > 0 ? 'low-stock' : 'out-of-stock';
            stockText = isOutOfStock ? t('product.outOfStock') : `${remainingMl} ${t('product.mlRemaining')}`;
        } else {
            isOutOfStock = stock <= 0;
            stockStatus = stock > 5 ? 'in-stock' : stock > 0 ? 'low-stock' : 'out-of-stock';
            stockText = stock > 5 ? t('product.inStock') : stock > 0 ? t('product.lowStock') : t('product.outOfStock');
        }
        
        // Price display
        const priceDisplay = (isDecant || isBoth)
            ? `${t('product.startingFrom')} ${formatPrice((product.price_per_ml || Math.round(product.price / 100)) * 10)}`
            : formatPrice(product.price || 0);
        
        // Sale type badge
        let saleTypeBadge;
        if (isBoth) {
            saleTypeBadge = `<span class="product-badge both-badge">${t('product.decant')} + ${t('product.bottle')}</span>`;
        } else if (isDecant) {
            saleTypeBadge = `<span class="product-badge decant-badge">${t('product.decant')}</span>`;
        } else {
            saleTypeBadge = `<span class="product-badge bottle-badge">${t('product.bottle')}</span>`;
        }
        
        return `
            <article class="product-card" data-id="${product.id}">
                <div class="product-image">
                    ${
                        hasVideo
                            ? `<video class="product-media product-media--video" src="${videos[0]}" muted autoplay loop playsinline poster="${mainImage}"></video>`
                            : `<img class="product-media" src="${mainImage}" alt="${name}" loading="lazy">`
                    }
                    ${isOutOfStock ? '<span class="product-badge out-of-stock">' + t('product.outOfStock') + '</span>' : saleTypeBadge}
                    ${hasVideo ? '<span class="product-badge video-badge">Vidéo</span>' : ''}
                    <div class="product-actions-overlay">
                        <button class="product-action-btn btn-quick-view" data-id="${product.id}" aria-label="Voir le produit">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                        </button>
                        <button class="product-action-btn btn-add-cart-quick" data-id="${product.id}" ${isOutOfStock ? 'disabled' : ''} aria-label="Ajouter au panier">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                                <line x1="3" y1="6" x2="21" y2="6"></line>
                                <path d="M16 10a4 4 0 0 1-8 0"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-brand">${product.brand || ''}</span>
                    <h3 class="product-name">${name}</h3>
                    <p class="product-price">${priceDisplay}</p>
                    <div class="stock-indicator ${stockStatus}">
                        <span class="dot"></span>
                        <span>${stockText}</span>
                    </div>
                </div>
            </article>
        `;
    }).join('');
    
    // Add event listeners
    document.querySelectorAll('.btn-quick-view').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openProductModal(btn.dataset.id);
        });
    });
    
    document.querySelectorAll('.btn-add-cart-quick').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const product = state.products.find(p => p.id === btn.dataset.id);
            // For decant products, open modal to select size
            if (product && product.sale_type === 'decant') {
                openProductModal(btn.dataset.id);
            } else {
                addToCart(btn.dataset.id, 1);
            }
        });
    });
    
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            openProductModal(card.dataset.id);
        });
    });
}

function filterAndSortProducts() {
    if (!elements.searchInput || !elements.filterPrice || !elements.filterAvailability || !elements.sortBy) {
        return;
    }
    let filtered = [...state.products];
    
    // Search
    const searchTerm = elements.searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(p => 
            (p.nameFr || '').toLowerCase().includes(searchTerm) ||
            (p.nameAr || '').includes(searchTerm) ||
            (p.brand || '').toLowerCase().includes(searchTerm)
        );
    }
    
    // Price filter
    const priceFilter = elements.filterPrice.value;
    if (priceFilter) {
        if (priceFilter === '20000+') {
            filtered = filtered.filter(p => p.price >= 20000);
        } else {
            const [min, max] = priceFilter.split('-').map(Number);
            filtered = filtered.filter(p => p.price >= min && p.price <= max);
        }
    }
    
    // Availability filter
    const availFilter = elements.filterAvailability.value;
    if (availFilter === 'in-stock') {
        filtered = filtered.filter(p => {
            if (p.sale_type === 'decant') {
                return (p.remaining_ml || 0) > 0;
            }
            return p.stock > 0;
        });
    } else if (availFilter === 'out-of-stock') {
        filtered = filtered.filter(p => {
            if (p.sale_type === 'decant') {
                return (p.remaining_ml || 0) <= 0;
            }
            return p.stock === 0;
        });
    } else if (availFilter === 'bottle') {
        filtered = filtered.filter(p => p.sale_type === 'bottle');
    } else if (availFilter === 'decant') {
        filtered = filtered.filter(p => p.sale_type === 'decant');
    }
    
    // Sort
    const sortBy = elements.sortBy.value;
    if (sortBy === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
        filtered.sort((a, b) => (a.nameFr || '').localeCompare(b.nameFr || ''));
    } else if (sortBy === 'name-desc') {
        filtered.sort((a, b) => (b.nameFr || '').localeCompare(a.nameFr || ''));
    }
    
    renderProducts(filtered);
}

// =============================================
// PRODUCT MODAL
// =============================================
function updateSizeBtnStyle(btn, isSelected) {
    if (isSelected) {
        btn.classList.add('selected');
        btn.dataset.selected = 'true';
    } else {
        btn.classList.remove('selected');
        btn.dataset.selected = 'false';
    }
}

function openProductModal(productId) {
    if (!elements.productModal) return;
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    state.currentProduct = product;
    state.selectedSize = null; // Reset selected size
    state.selectedPurchaseType = null; // Reset purchase type for 'both' products
    
    const name = state.currentLang === 'fr' ? (product.nameFr || product.name || 'Produit') : (product.nameAr || product.name || 'منتج');
    const description = state.currentLang === 'fr' ? (product.descriptionFr || '') : (product.descriptionAr || '');
    const hasImage = product.images && product.images.length > 0;
    const defaultImage = './assets/images/placeholder.svg';
    const mainImage = hasImage ? product.images[0] : defaultImage;
    
    // Determine sale type
    const isDecant = product.sale_type === 'decant';
    const isBoth = product.sale_type === 'both';
    const isBottle = product.sale_type === 'bottle';
    const remainingMl = product.remaining_ml || 0;
    const stock = product.stock || 0;
    const bottleStock = product.bottle_stock || 0;
    const pricePerMl = product.price_per_ml || Math.round(product.price / 100);
    const availableSizes = product.available_sizes || [10];
    
    // Stock status
    let stockStatus, isOutOfStock;
    if (isBoth) {
        const mlAvailable = remainingMl > 0;
        const bottleAvailable = bottleStock > 0;
        isOutOfStock = !mlAvailable && !bottleAvailable;
        stockStatus = isOutOfStock ? t('product.outOfStock') : `${remainingMl} ML + ${bottleStock} ${t('product.bottle')}`;
    } else if (isDecant) {
        isOutOfStock = remainingMl <= 0;
        stockStatus = isOutOfStock ? t('product.outOfStock') : `${remainingMl} ${t('product.mlAvailable')}`;
    } else {
        isOutOfStock = stock <= 0;
        stockStatus = stock > 5 ? t('product.inStock') : stock > 0 ? t('product.lowStock') : t('product.outOfStock');
    }
    
    if (elements.modalBrand) elements.modalBrand.textContent = product.brand || '';
    if (elements.modalName) elements.modalName.textContent = name;
    if (elements.modalDescription) elements.modalDescription.textContent = description;
    if (elements.modalSku) elements.modalSku.textContent = product.sku || '';
    if (elements.modalStock) elements.modalStock.textContent = stockStatus;
    
    // Size selector container
    const sizeSelectorContainer = document.getElementById('size-selector-container');
    const qtyContainer = document.getElementById('qty-container');
    
    if (isBoth && sizeSelectorContainer) {
        // Show purchase type selector (ML or Bottle)
        sizeSelectorContainer.style.display = 'block';
        if (qtyContainer) qtyContainer.style.display = 'none';
        
        const mlAvailable = remainingMl > 0;
        const bottleAvailable = bottleStock > 0;
        const validSizes = availableSizes.filter(size => size <= remainingMl);
        
        sizeSelectorContainer.innerHTML = `
            <label style="font-weight: 600; margin-bottom: 0.5rem; display: block;">${t('product.choosePurchaseType')}</label>
            <div class="purchase-type-selector" style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
                <button type="button" class="purchase-type-btn ${mlAvailable ? '' : 'disabled'}" data-type="ml" ${!mlAvailable ? 'disabled' : ''}>
                    ${t('product.buyByMl')} ${mlAvailable ? `(${remainingMl} ML)` : `(${t('product.outOfStock')})`}
                </button>
                <button type="button" class="purchase-type-btn ${bottleAvailable ? '' : 'disabled'}" data-type="bottle" ${!bottleAvailable ? 'disabled' : ''}>
                    ${t('product.buyBottle')} ${bottleAvailable ? `(${bottleStock})` : `(${t('product.outOfStock')})`}
                </button>
            </div>
            <div id="ml-size-options" style="display: none;">
                <label style="font-weight: 600; margin-bottom: 0.5rem; display: block;">${t('product.chooseSize')}</label>
                <div class="size-options" style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    ${validSizes.map((size, i) => `
                        <button type="button" class="size-btn" data-size="${size}" data-selected="false">
                            ${size}ml - ${formatPrice(pricePerMl * size)}
                        </button>
                    `).join('')}
                </div>
            </div>
            <div id="bottle-qty-options" style="display: none;">
                <p style="font-size: 1.1rem; color: var(--color-gold);">${t('product.bottlePrice')}: ${formatPrice(product.price)}</p>
            </div>
        `;
        
        // Default: select first available option
        state.selectedPurchaseType = mlAvailable ? 'ml' : (bottleAvailable ? 'bottle' : null);
        
        // Purchase type button handlers
        document.querySelectorAll('.purchase-type-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (btn.disabled) return;
                
                document.querySelectorAll('.purchase-type-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                
                state.selectedPurchaseType = btn.dataset.type;
                const mlOptions = document.getElementById('ml-size-options');
                const bottleOptions = document.getElementById('bottle-qty-options');
                
                if (btn.dataset.type === 'ml') {
                    mlOptions.style.display = 'block';
                    bottleOptions.style.display = 'none';
                    // Select first size by default
                    const firstSizeBtn = document.querySelector('.size-btn');
                    if (firstSizeBtn) {
                        firstSizeBtn.click();
                    }
                } else {
                    mlOptions.style.display = 'none';
                    bottleOptions.style.display = 'block';
                    state.selectedSize = null;
                    if (elements.modalPrice) elements.modalPrice.textContent = formatPrice(product.price);
                }
                
                if (elements.btnAddToCart) elements.btnAddToCart.disabled = false;
            });
        });
        
        // Size button handlers for ML
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.size-btn').forEach(b => {
                    b.dataset.selected = 'false';
                    updateSizeBtnStyle(b, false);
                });
                btn.dataset.selected = 'true';
                updateSizeBtnStyle(btn, true);
                
                state.selectedSize = parseInt(btn.dataset.size);
                if (elements.modalPrice) elements.modalPrice.textContent = formatPrice(pricePerMl * state.selectedSize);
            });
        });
        
        // Auto-select first available type
        const firstAvailableBtn = document.querySelector('.purchase-type-btn:not([disabled])');
        if (firstAvailableBtn) {
            firstAvailableBtn.click();
        }
        
        if (elements.btnAddToCart) elements.btnAddToCart.disabled = isOutOfStock;
        
    } else if (isDecant && sizeSelectorContainer) {
        // Show size selector, hide quantity
        sizeSelectorContainer.style.display = 'block';
        if (qtyContainer) qtyContainer.style.display = 'none';
        
        // Filter sizes based on remaining ML
        const validSizes = availableSizes.filter(size => size <= remainingMl);
        
        sizeSelectorContainer.innerHTML = `
            <label style="font-weight: 600; margin-bottom: 0.5rem; display: block;">${t('product.chooseSize')}</label>
            <div class="size-options" style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                ${validSizes.map((size, i) => `
                    <button type="button" class="size-btn" data-size="${size}" data-selected="${i === 0 ? 'true' : 'false'}">
                        ${size}ml - ${formatPrice(pricePerMl * size)}
                    </button>
                `).join('')}
            </div>
        `;
        
        // Set default selected size
        state.selectedSize = validSizes[0] || 10;
        if (elements.modalPrice) elements.modalPrice.textContent = formatPrice(pricePerMl * state.selectedSize);
        
        // Apply initial styles and add click handlers for size buttons
        document.querySelectorAll('.size-btn').forEach(btn => {
            // Apply initial style based on data-selected
            updateSizeBtnStyle(btn, btn.dataset.selected === 'true');
            
            btn.addEventListener('click', () => {
                document.querySelectorAll('.size-btn').forEach(b => {
                    b.dataset.selected = 'false';
                    updateSizeBtnStyle(b, false);
                });
                btn.dataset.selected = 'true';
                updateSizeBtnStyle(btn, true);
                
                state.selectedSize = parseInt(btn.dataset.size);
                if (elements.modalPrice) elements.modalPrice.textContent = formatPrice(pricePerMl * state.selectedSize);
            });
        });
        
        if (elements.btnAddToCart) elements.btnAddToCart.disabled = validSizes.length === 0;
    } else {
        // Bottle sale - show quantity, hide size selector
        if (sizeSelectorContainer) sizeSelectorContainer.style.display = 'none';
        if (qtyContainer) qtyContainer.style.display = 'flex';
        
        if (elements.modalPrice) elements.modalPrice.textContent = formatPrice(product.price || 0);
        if (elements.qtyInput) {
            elements.qtyInput.value = 1;
            elements.qtyInput.max = stock;
        }
        if (elements.btnAddToCart) elements.btnAddToCart.disabled = isOutOfStock;
    }
    
    // Gallery
    if (elements.galleryMainImg) {
        elements.galleryMainImg.src = mainImage;
        elements.galleryMainImg.alt = name;
    }
    
    const images = product.images || [];
    const videos = getValidVideoUrls(product.videos);
    let thumbsHTML = images.map((img, i) => `
        <div class="gallery-thumb ${i === 0 ? 'active' : ''}" data-type="image" data-src="${img}">
            <img src="${img}" alt="${name}">
        </div>
    `).join('');
    
    if (videos.length > 0) {
        thumbsHTML += videos.map(vid => `
            <div class="gallery-thumb video-thumb" data-type="video" data-src="${vid}">
                <video src="${vid}" muted></video>
            </div>
        `).join('');
    }
    
    if (elements.galleryThumbnails) elements.galleryThumbnails.innerHTML = thumbsHTML;
    
    // Thumbnail click handlers
    document.querySelectorAll('.gallery-thumb').forEach(thumb => {
        thumb.addEventListener('click', () => {
            document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            
            if (!elements.galleryMain) return;
            if (thumb.dataset.type === 'video') {
                elements.galleryMain.innerHTML = `<video src="${thumb.dataset.src}" controls autoplay></video>`;
            } else {
                elements.galleryMain.innerHTML = `<img src="${thumb.dataset.src}" alt="${name}" id="gallery-main-img">`;
            }
        });
    });
    
    elements.productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    if (!elements.productModal) return;
    elements.productModal.classList.remove('active');
    document.body.style.overflow = '';
    state.currentProduct = null;
}

// =============================================
// CART FUNCTIONS
// =============================================
function addToCart(productId, quantity = 1, selectedSize = null, purchaseType = null) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    const isDecant = product.sale_type === 'decant';
    const isBoth = product.sale_type === 'both';
    const remainingMl = product.remaining_ml || 0;
    const stock = product.stock || 0;
    const bottleStock = product.bottle_stock || 0;
    
    // For 'both' type, determine if buying ML or bottle based on purchaseType or state
    const buyingMl = isBoth ? (purchaseType === 'ml' || state.selectedPurchaseType === 'ml') : isDecant;
    const buyingBottle = isBoth ? (purchaseType === 'bottle' || state.selectedPurchaseType === 'bottle') : !isDecant;
    
    // Check availability
    if (buyingMl && remainingMl <= 0) return;
    if (buyingBottle && !isBoth && stock <= 0) return;
    if (buyingBottle && isBoth && bottleStock <= 0) return;
    
    // For ML purchases, use selectedSize from state if not provided
    const size = buyingMl ? (selectedSize || state.selectedSize || 10) : null;
    
    // Create unique cart item ID
    let cartItemId;
    if (buyingMl) {
        cartItemId = `${productId}-${size}ml`;
    } else if (isBoth) {
        cartItemId = `${productId}-bottle`;
    } else {
        cartItemId = productId;
    }
    
    const existingItem = state.cart.find(item => item.cartItemId === cartItemId);
    const maxStock = buyingBottle && isBoth ? bottleStock : stock;
    
    if (existingItem) {
        if (buyingMl) {
            // For ML, check if we have enough
            const totalMl = (existingItem.quantity + 1) * size;
            if (totalMl <= remainingMl) {
                existingItem.quantity += 1;
            }
        } else {
            existingItem.quantity = Math.min(existingItem.quantity + quantity, maxStock);
        }
    } else {
        state.cart.push({
            cartItemId: cartItemId,
            id: productId,
            quantity: buyingMl ? 1 : Math.min(quantity, maxStock),
            size: size, // ML size for decant/both products buying ML
            isDecant: buyingMl, // true if buying by ML
            isBothBottle: isBoth && buyingBottle // true if buying bottle from 'both' type product
        });
    }
    
    updateCart();
    showToast(t('toast.addedToCart'));
    
    // Animation
    if (elements.cartCount) {
        elements.cartCount.style.transform = 'scale(1.3)';
        setTimeout(() => {
            if (elements.cartCount) elements.cartCount.style.transform = '';
        }, 200);
    }
}

function removeFromCart(cartItemId) {
    state.cart = state.cart.filter(item => item.cartItemId !== cartItemId);
    updateCart();
}

function updateCartItemQuantity(cartItemId, delta) {
    const item = state.cart.find(i => i.cartItemId === cartItemId);
    if (!item) return;
    
    const product = state.products.find(p => p.id === item.id);
    if (!product) return;
    
    if (item.isDecant) {
        const newQty = item.quantity + delta;
        const totalMl = newQty * item.size;
        if (newQty >= 1 && totalMl <= (product.remaining_ml || 0)) {
            item.quantity = newQty;
        }
    } else {
        item.quantity = Math.max(1, Math.min(item.quantity + delta, product.stock));
    }
    updateCart();
}

function updateCart() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    if (elements.cartCount) elements.cartCount.textContent = totalItems;

    // If the cart drawer UI doesn't exist on this page, stop here (count is still updated)
    if (!elements.cartItems || !elements.cartEmpty || !elements.cartFooter || !elements.cartSubtotal) {
        return;
    }
    
    if (state.cart.length === 0) {
        elements.cartEmpty.style.display = 'flex';
        elements.cartFooter.style.display = 'none';
        elements.cartItems.innerHTML = elements.cartEmpty.outerHTML;
    } else {
        elements.cartFooter.style.display = 'block';
        
        let subtotal = 0;
        const itemsHTML = state.cart.map(item => {
            const product = state.products.find(p => p.id === item.id);
            if (!product) return '';
            
            const name = state.currentLang === 'fr' ? product.nameFr : product.nameAr;
            
            // Calculate price based on sale type
            let itemPrice, itemTotal, sizeLabel;
            if (item.isDecant && item.size) {
                const pricePerMl = product.price_per_ml || Math.round(product.price / 100);
                itemPrice = pricePerMl * item.size;
                itemTotal = itemPrice * item.quantity;
                sizeLabel = `${item.size}ml`;
            } else {
                itemPrice = product.price;
                itemTotal = itemPrice * item.quantity;
                sizeLabel = '';
            }
            subtotal += itemTotal;
            
            return `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${product.images[0]}" alt="${name}">
                    </div>
                    <div class="cart-item-details">
                        <h4 class="cart-item-name">${name}${sizeLabel ? ` <span style="color: var(--color-gold); font-size: 0.85em;">(${sizeLabel})</span>` : ''}</h4>
                        <p class="cart-item-price">${formatPrice(itemPrice)}</p>
                        <div class="cart-item-controls">
                            <button class="cart-qty-btn" data-id="${item.cartItemId}" data-action="minus">-</button>
                            <span class="cart-item-qty">${item.quantity}</span>
                            <button class="cart-qty-btn" data-id="${item.cartItemId}" data-action="plus">+</button>
                            <button class="cart-item-remove" data-id="${item.cartItemId}">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <polyline points="3 6 5 6 21 6"></polyline>
                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        elements.cartItems.innerHTML = itemsHTML;
        elements.cartSubtotal.textContent = formatPrice(subtotal);
        
        // Add event listeners
        document.querySelectorAll('.cart-qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const delta = btn.dataset.action === 'plus' ? 1 : -1;
                updateCartItemQuantity(btn.dataset.id, delta);
            });
        });
        
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                removeFromCart(btn.dataset.id);
            });
        });
    }
}

function openCart() {
    if (!elements.cartDrawer || !elements.cartOverlay) return;
    elements.cartDrawer.classList.add('active');
    elements.cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    if (!elements.cartDrawer || !elements.cartOverlay) return;
    elements.cartDrawer.classList.remove('active');
    elements.cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// =============================================
// CHECKOUT FUNCTIONS
// =============================================
let checkoutSubtotal = 0;

function getShippingFee() {
    const wilayaEl = document.getElementById('checkout-wilaya');
    const deliveryTypeEl = document.getElementById('checkout-delivery-type');
    if (!wilayaEl || !deliveryTypeEl) return 0;

    const wilaya = wilayaEl.value;
    const deliveryType = deliveryTypeEl.value;
    
    if (!wilaya || !shippingRates[wilaya]) return 0;
    
    const rate = shippingRates[wilaya][deliveryType];
    return rate || 0;
}

function updateCheckoutSummary() {
    if (!elements.summaryShipping || !elements.summaryTotal) return;

    const shippingFee = getShippingFee();
    const total = checkoutSubtotal + shippingFee;
    
    elements.summaryShipping.textContent = shippingFee > 0 ? formatPrice(shippingFee) : 'Non disponible';
    elements.summaryTotal.textContent = formatPrice(total);
    
    // Disable submit if shipping not available
    const submitBtn = document.getElementById('btn-place-order');
    const wilayaEl = document.getElementById('checkout-wilaya');
    if (!submitBtn || !wilayaEl) return;

    const wilaya = wilayaEl.value;
    if (wilaya && shippingFee === 0) {
        submitBtn.disabled = true;
        elements.summaryShipping.textContent = 'Non desservi';
        elements.summaryShipping.style.color = '#e74c3c';
    } else {
        submitBtn.disabled = false;
        elements.summaryShipping.style.color = '';
    }
}

function openCheckout() {
    if (!elements.checkoutModal || !elements.summaryItems) return;

    closeCart();
    
    checkoutSubtotal = 0;
    const itemsHTML = state.cart.map(item => {
        const product = state.products.find(p => p.id === item.id);
        if (!product) return '';
        
        const name = state.currentLang === 'fr' ? product.nameFr : product.nameAr;
        
        // Calculate price based on sale type
        let itemPrice, itemTotal, displayName;
        if (item.isDecant && item.size) {
            const pricePerMl = product.price_per_ml || Math.round(product.price / 100);
            itemPrice = pricePerMl * item.size;
            itemTotal = itemPrice * item.quantity;
            displayName = `${name} (${item.size}ml)`;
        } else {
            itemPrice = product.price;
            itemTotal = itemPrice * item.quantity;
            displayName = name;
        }
        checkoutSubtotal += itemTotal;
        
        return `
            <div class="order-line">
                <span>${displayName} x${item.quantity}</span>
                <span>${formatPrice(itemTotal)}</span>
            </div>
        `;
    }).join('');
    
    elements.summaryItems.innerHTML = itemsHTML;
    updateCheckoutSummary();
    
    elements.checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckout() {
    if (!elements.checkoutModal) return;
    elements.checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
}

async function submitOrder(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('btn-place-order');
    if (!submitBtn) return;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="loading-spinner"></span>';
    
    const orderData = {
        customer: {
            name: document.getElementById('checkout-name').value,
            phone: document.getElementById('checkout-phone').value,
            email: document.getElementById('checkout-email').value || '',
            address: document.getElementById('checkout-address').value,
            wilaya: document.getElementById('checkout-wilaya').value,
            deliveryType: document.getElementById('checkout-delivery-type').value
        },
        items: state.cart.map(item => {
            const product = state.products.find(p => p.id === item.id);
            let itemPrice, itemName;
            if (item.isDecant && item.size) {
                const pricePerMl = product.price_per_ml || Math.round(product.price / 100);
                itemPrice = pricePerMl * item.size;
                itemName = `${product.nameFr} (${item.size}ml)`;
            } else {
                itemPrice = product.price;
                itemName = product.nameFr;
            }
            return {
                productId: item.id,
                name: itemName,
                price: itemPrice,
                quantity: item.quantity,
                subtotal: itemPrice * item.quantity,
                size: item.size || null,
                isDecant: item.isDecant || false
            };
        }),
        subtotal: checkoutSubtotal,
        shipping: getShippingFee(),
        total: 0,
        paymentMethod: document.querySelector('input[name="payment"]:checked').value,
        notes: document.getElementById('checkout-notes').value || '',
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    orderData.total = orderData.subtotal + orderData.shipping;
    
    try {
        if (supabase) {
            const { error } = await supabase
                .from('orders')
                .insert({
                    customer_name: orderData.customer.name,
                    customer_phone: orderData.customer.phone,
                    customer_address: orderData.customer.address,
                    wilaya: orderData.customer.wilaya,
                    subtotal: orderData.subtotal,
                    shipping_fee: orderData.shipping,
                    total_amount: orderData.total,
                    payment_method: orderData.paymentMethod,
                    notes: orderData.notes,
                    status: 'pending',
                    items: orderData.items
                });
            
            if (error) throw error;
            console.log('Commande enregistrée dans Supabase');
        }
        
        // Clear cart
        state.cart = [];
        updateCart();
        closeCheckout();
        if (elements.checkoutForm) elements.checkoutForm.reset();
        
        showToast(t('toast.orderSuccess'));
    } catch (error) {
        console.error('Erreur commande:', error);
        showToast(t('toast.orderError'), 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span>${t('checkout.placeOrder')}</span>`;
    }
}

// =============================================
// LANGUAGE TOGGLE
// =============================================
function toggleLanguage() {
    state.currentLang = state.currentLang === 'fr' ? 'ar' : 'fr';
    if (elements.currentLang) elements.currentLang.textContent = state.currentLang.toUpperCase();
    
    // Update direction
    document.documentElement.dir = state.currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = state.currentLang;
    
    updateTranslations();
    renderProducts(state.products);
    updateCart();
}

// =============================================
// HEADER SCROLL
// =============================================
function handleScroll() {
    if (!elements.header) return;
    if (window.scrollY > 50) {
        elements.header.classList.add('scrolled');
    } else {
        elements.header.classList.remove('scrolled');
    }
}

// =============================================
// MOBILE MENU
// =============================================
function toggleMobileMenu() {
    if (!elements.navMain || !elements.menuOverlay) return;
    const isOpening = !elements.navMain.classList.contains('active');
    elements.navMain.classList.toggle('active');
    elements.menuOverlay.classList.toggle('active');
    
    if (isOpening) {
        document.body.classList.add('no-scroll');
    } else {
        document.body.classList.remove('no-scroll');
    }
}

function closeMobileMenu() {
    if (!elements.navMain || !elements.menuOverlay || !elements.menuToggle) return;
    elements.navMain.classList.remove('active');
    elements.menuOverlay.classList.remove('active');
    document.body.classList.remove('no-scroll');
    elements.menuToggle.classList.remove('active');
}

// =============================================
// BACK TO TOP BUTTON
// =============================================
function initBackToTop() {
    // Create back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'back-to-top';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Retour en haut');
    backToTopBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
    `;
    document.body.appendChild(backToTopBtn);
    
    // Show/hide on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top on click
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// =============================================
// URL PRODUCT PARAMETER (for Facebook/Social links)
// =============================================
function checkUrlForProduct() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('product');
    
    if (productId) {
        const hasProductsGrid = !!document.getElementById('products-grid');
        const currentPage = (window.location.pathname || '').toLowerCase();
        const isCollectionPage = currentPage.endsWith('/collection.html') || currentPage.endsWith('collection.html');
        if (!hasProductsGrid && !isCollectionPage) {
            window.location.href = `collection.html?product=${encodeURIComponent(productId)}`;
            return;
        }

        // Wait a bit for products to load, then open modal
        setTimeout(() => {
            const product = state.products.find(p => 
                p.id === productId || 
                (p.sku && p.sku.toLowerCase() === productId.toLowerCase()) ||
                (p.nameFr && p.nameFr.toLowerCase().replace(/\s+/g, '-') === productId.toLowerCase())
            );
            
            if (product) {
                openProductModal(product.id);
                // Scroll to products section
                const productsSection = document.getElementById('products');
                if (productsSection) {
                    productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            } else {
                console.warn('Produit non trouvé:', productId);
            }
        }, 1000);
    }
}

// Get shareable product link
function getProductShareLink(productId) {
    const baseUrl = window.location.origin + window.location.pathname;
    return `${baseUrl}?product=${productId}`;
}

// =============================================
// QUANTITY CONTROLS (Modal)
// =============================================
function handleQuantityChange(delta) {
    if (!state.currentProduct) return;
    if (!elements.qtyInput) return;
    
    let value = parseInt(elements.qtyInput.value) + delta;
    value = Math.max(1, Math.min(value, state.currentProduct.stock));
    elements.qtyInput.value = value;
}

// =============================================
// EVENT LISTENERS
// =============================================
function initEventListeners() {
    // Scroll
    window.addEventListener('scroll', handleScroll);
    
    // Mobile menu
    if (elements.menuToggle) elements.menuToggle.addEventListener('click', toggleMobileMenu);
    if (elements.menuOverlay) elements.menuOverlay.addEventListener('click', closeMobileMenu);
    
    // Mobile menu links - rely on native anchor scroll, just close menu
    document.querySelectorAll('#nav-main a').forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });
    
    // Language toggle
    if (elements.langToggle) elements.langToggle.addEventListener('click', toggleLanguage);
    
    // Cart
    if (elements.cartBtn) elements.cartBtn.addEventListener('click', openCart);
    if (elements.cartClose) elements.cartClose.addEventListener('click', closeCart);
    if (elements.cartOverlay) elements.cartOverlay.addEventListener('click', closeCart);
    if (elements.btnCheckout) elements.btnCheckout.addEventListener('click', openCheckout);
    
    // Product modal
    if (elements.modalClose) elements.modalClose.addEventListener('click', closeProductModal);
    if (elements.productModal) {
        elements.productModal.addEventListener('click', (e) => {
            if (e.target === elements.productModal) closeProductModal();
        });
    }
    
    // Quantity controls
    if (elements.qtyMinus) elements.qtyMinus.addEventListener('click', () => handleQuantityChange(-1));
    if (elements.qtyPlus) elements.qtyPlus.addEventListener('click', () => handleQuantityChange(1));
    if (elements.qtyInput) {
        elements.qtyInput.addEventListener('change', () => {
            let value = parseInt(elements.qtyInput.value);
            if (state.currentProduct) {
                value = Math.max(1, Math.min(value, state.currentProduct.stock));
            }
            elements.qtyInput.value = value;
        });
    }
    
    // Add to cart from modal
    if (elements.btnAddToCart) {
        elements.btnAddToCart.addEventListener('click', () => {
            if (state.currentProduct && elements.qtyInput) {
                addToCart(state.currentProduct.id, parseInt(elements.qtyInput.value));
                closeProductModal();
            }
        });
    }
    
    // Checkout
    if (elements.checkoutClose) elements.checkoutClose.addEventListener('click', closeCheckout);
    if (elements.checkoutModal) {
        elements.checkoutModal.addEventListener('click', (e) => {
            if (e.target === elements.checkoutModal) closeCheckout();
        });
    }
    if (elements.checkoutForm) elements.checkoutForm.addEventListener('submit', submitOrder);
    
    // Shipping calculation on wilaya/delivery type change
    const wilayaSelect = document.getElementById('checkout-wilaya');
    if (wilayaSelect) wilayaSelect.addEventListener('change', updateCheckoutSummary);
    const deliveryTypeSelect = document.getElementById('checkout-delivery-type');
    if (deliveryTypeSelect) deliveryTypeSelect.addEventListener('change', updateCheckoutSummary);
    
    // Payment options
    document.querySelectorAll('.payment-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            option.querySelector('input').checked = true;
        });
    });
    
    // Filters
    if (elements.searchInput) elements.searchInput.addEventListener('input', debounce(filterAndSortProducts, 300));
    if (elements.filterPrice) elements.filterPrice.addEventListener('change', filterAndSortProducts);
    if (elements.filterAvailability) elements.filterAvailability.addEventListener('change', filterAndSortProducts);
    if (elements.sortBy) elements.sortBy.addEventListener('change', filterAndSortProducts);
    
    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            closeMobileMenu();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProductModal();
            closeCart();
            closeCheckout();
            closeMobileMenu();
        }
    });
}

// Debounce utility
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// =============================================
// HERO CAROUSEL
// =============================================
function initHeroCarousel() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    let currentSlide = 0;
    let autoplayInterval;
    
    if (slides.length === 0) return;
    
    function goToSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        currentSlide = index;
        if (currentSlide >= slides.length) currentSlide = 0;
        if (currentSlide < 0) currentSlide = slides.length - 1;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    // Auto-play
    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }
    
    // Dot click handlers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoplay();
            goToSlide(index);
            startAutoplay();
        });
    });
    
    // Start autoplay
    startAutoplay();
    
    // Pause on hover
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mouseenter', stopAutoplay);
        hero.addEventListener('mouseleave', startAutoplay);
    }
}

function initBestsellersScroll() {
    const scroller = document.querySelector('.bestsellers-scroll');
    if (!scroller) return;

    const firstCard = scroller.querySelector('.bestseller-card');
    if (!firstCard) return;

    let autoplayInterval;
    let isPointerDown = false;
    let startX = 0;
    let startScrollLeft = 0;
    let didDrag = false;
    let preventClick = false;
    let isPaused = false;

    const getStep = () => {
        const cardWidth = firstCard.getBoundingClientRect().width || 0;
        const styles = window.getComputedStyle(scroller);
        const gap = parseFloat(styles.gap || styles.columnGap || '0') || 0;
        return cardWidth + gap;
    };

    const stopAutoplay = () => {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
            autoplayInterval = undefined;
        }
    };

    const startAutoplay = () => {
        stopAutoplay();
        autoplayInterval = setInterval(() => {
            if (isPaused || isPointerDown) return;

            const maxScroll = scroller.scrollWidth - scroller.clientWidth;
            if (maxScroll <= 0) return;

            const nearEnd = scroller.scrollLeft >= maxScroll - 5;
            if (nearEnd) {
                scroller.scrollTo({ left: 0, behavior: 'smooth' });
                return;
            }

            const step = getStep();
            const nextLeft = Math.min(scroller.scrollLeft + step, maxScroll);
            scroller.scrollTo({ left: nextLeft, behavior: 'smooth' });
        }, 2500);
    };

    const pause = () => {
        isPaused = true;
        stopAutoplay();
    };

    const resume = () => {
        isPaused = false;
        startAutoplay();
    };

    scroller.addEventListener('mouseenter', pause);
    scroller.addEventListener('mouseleave', resume);
    scroller.addEventListener('focusin', pause);
    scroller.addEventListener('focusout', resume);

    scroller.addEventListener(
        'wheel',
        (e) => {
            if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
            e.preventDefault();
            scroller.scrollLeft += e.deltaY;
        },
        { passive: false }
    );

    scroller.addEventListener(
        'pointerdown',
        (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;

            isPointerDown = true;
            didDrag = false;
            scroller.classList.add('is-dragging');
            startX = e.clientX;
            startScrollLeft = scroller.scrollLeft;
            pause();

            if (typeof scroller.setPointerCapture === 'function') {
                scroller.setPointerCapture(e.pointerId);
            }
        },
        { passive: true }
    );

    scroller.addEventListener(
        'pointermove',
        (e) => {
            if (!isPointerDown) return;
            const dx = e.clientX - startX;
            if (Math.abs(dx) > 6) didDrag = true;
            scroller.scrollLeft = startScrollLeft - dx;
            if (e.pointerType === 'mouse') e.preventDefault();
        },
        { passive: false }
    );

    const endDrag = () => {
        if (!isPointerDown) return;
        isPointerDown = false;
        scroller.classList.remove('is-dragging');

        if (didDrag) {
            preventClick = true;
            setTimeout(() => {
                preventClick = false;
            }, 0);

            const step = getStep();
            if (step > 0) {
                const target = Math.round(scroller.scrollLeft / step) * step;
                scroller.scrollTo({ left: target, behavior: 'smooth' });
            }
        }

        setTimeout(() => {
            if (!isPaused) resume();
        }, 1000);
    };

    scroller.addEventListener('pointerup', endDrag);
    scroller.addEventListener('pointercancel', endDrag);
    scroller.addEventListener('pointerleave', endDrag);

    scroller.addEventListener(
        'click',
        (e) => {
            if (!preventClick) return;
            e.preventDefault();
            e.stopPropagation();
        },
        true
    );

    startAutoplay();
}

// =============================================
// SCROLL ANIMATIONS
// =============================================
function initScrollAnimations() {
    // Reveal elements on scroll
    const revealElements = document.querySelectorAll('.product-card, .section-header, .filters-bar');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('reveal', 'active');
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });
}

// Parallax effect on hero
function initParallax() {
    const hero = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero-bg');
    
    if (hero && heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.5;
            heroBg.style.transform = `scale(${1 + scrolled * 0.0005}) translateY(${rate}px)`;
        });
    }
}

// Smooth cursor follower (desktop only)
function initCursorFollower() {
    if (window.innerWidth < 1024) return;
    
    const cursor = document.createElement('div');
    cursor.className = 'cursor-follower';
    document.body.appendChild(cursor);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Hover effect on interactive elements
    const hoverElements = document.querySelectorAll('a, button, .product-card');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

// Magnetic button effect
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.hero-cta, .btn-add-to-cart');
    
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

// =============================================
// INITIALIZATION
// =============================================
async function loadSettings() {
    try {
        if (supabase) {
            const { data, error } = await supabase
                .from('settings')
                .select('*')
                .eq('id', 'general')
                .single();
            
            if (error) throw error;
            
            if (data) {
                state.settings = {
                    storeName: data.store_name,
                    slogan: data.slogan,
                    currency: data.currency,
                    shippingFee: data.shipping_fee,
                    freeShippingThreshold: data.free_shipping_threshold,
                    logoUrl: data.logo_url
                };
                console.log('Paramètres chargés depuis Supabase');
                
                // Mettre à jour le slogan dans le header si nécessaire
                const sloganEl = document.querySelector('.header-top .slogan');
                if (sloganEl && data.slogan) {
                    sloganEl.textContent = data.slogan;
                }
            }
        }
    } catch (error) {
        console.warn('Erreur chargement paramètres Supabase:', error);
    }
}

async function init() {
    initElements();
    await loadSettings();
    updateTranslations();
    initEventListeners();

    if (elements.productsGrid) {
        await loadProducts();
    }
    updateCart();
    initBackToTop();
    
    // Initialize animations and carousel
    setTimeout(() => {
        initHeroCarousel();
        initBestsellersScroll();
        initScrollAnimations();
        initParallax();
        initCursorFollower();
        initMagneticButtons();
    }, 500);
    
    // Check for saved language preference
    const savedLang = localStorage.getItem('preferred-lang');
    if (savedLang && savedLang !== state.currentLang) {
        toggleLanguage();
    }
    
    // Add loaded class to body for initial animations
    document.body.classList.add('loaded');
    
    // Check URL for product parameter (for Facebook/social media links)
    checkUrlForProduct();
}

// Start the app
document.addEventListener('DOMContentLoaded', init);

// Save language preference on change
window.addEventListener('beforeunload', () => {
    localStorage.setItem('preferred-lang', state.currentLang);
});

// Re-init animations on resize
window.addEventListener('resize', debounce(() => {
    initScrollAnimations();
}, 250));

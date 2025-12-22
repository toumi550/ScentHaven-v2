/**
 * SCENTHAVEN - Script d'upload des médias vers Firebase
 * "Votre identité, en parfum"
 * 
 * INSTRUCTIONS:
 * 1. Configurez Firebase dans ce fichier
 * 2. Ouvrez index.html dans votre navigateur
 * 3. Ouvrez la console (F12)
 * 4. Copiez-collez ce script et exécutez-le
 * 
 * Ou utilisez ce script avec Node.js et Firebase Admin SDK
 */

// =============================================
// CONFIGURATION - À MODIFIER
// =============================================
const FIREBASE_CONFIG = {
    apiKey: "VOTRE_API_KEY",
    authDomain: "VOTRE_PROJECT.firebaseapp.com",
    projectId: "VOTRE_PROJECT_ID",
    storageBucket: "VOTRE_PROJECT.appspot.com",
    messagingSenderId: "VOTRE_SENDER_ID",
    appId: "VOTRE_APP_ID"
};

// =============================================
// DONNÉES DES PRODUITS AVEC CHEMINS LOCAUX
// =============================================
const productsData = [
    {
        id: "spicebomb-vr",
        sku: "MA-SPICE-001",
        nameFr: "Spicebomb V&R",
        nameAr: "سبايسبومب فيكتور آند رولف",
        descriptionFr: "Une explosion épicée et intense. Notes de cannelle, safran, cuir et tabac pour un homme audacieux et charismatique.",
        descriptionAr: "انفجار حار ومكثف. نفحات من القرفة والزعفران والجلد والتبغ لرجل جريء وذو كاريزما.",
        price: 15000,
        stock: 10,
        brand: "Viktor & Rolf",
        localImages: ["Spicebomb v&r.jpg", "Spicebomb v&r2.jpg"],
        localVideos: []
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
        brand: "Emporio Armani",
        localImages: ["Stronger with you intensely.jpeg", "Stronger with you intensely2.jpg"],
        localVideos: ["Stronger with you intensely.mp4"]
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
        brand: "Emporio Armani",
        localImages: ["Stronger with you absolutely.jpg", "Stronger with you absolutely2.jpg"],
        localVideos: []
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
        brand: "Dior",
        localImages: ["Dior Homme intense.jpg", "Dior Homme intense2.jpg"],
        localVideos: []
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
        brand: "Giorgio Armani",
        localImages: ["Armani code.jpg", "Armani code2.jpg"],
        localVideos: []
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
        brand: "Jean Paul Gaultier",
        localImages: ["Scandal absoulu.jpg", "Scandal absoulu2.jpg"],
        localVideos: ["Scandal absoulu.mp4"]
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
        brand: "Jean Paul Gaultier",
        localImages: ["Scandal intense.jpg", "Scandal intense2.jpg"],
        localVideos: []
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
        brand: "Yves Saint Laurent",
        localImages: ["YSL Myself absoulu.jpg", "YSL Myself absoulu2.jpg"],
        localVideos: []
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
        brand: "Yves Saint Laurent",
        localImages: ["YSL Myself le parfum.jpg", "YSL Myself le parfum2.jpg"],
        localVideos: []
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
        brand: "Nishane",
        localImages: ["Nishan ani.jpg", "Nishan ani2.jpg"],
        localVideos: []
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
        brand: "Xerjoff",
        localImages: ["Xerjoff Alexandria 2.jpg", "Xerjoff Alexandria 2.2.jpg"],
        localVideos: ["Xerjoff Alexandria 2.mp4"]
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
        brand: "Versace",
        localImages: ["Versace Eros.jpg", "Versace Eros2.jpg"],
        localVideos: ["Versace Eros.mp4"]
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
        brand: "Dior",
        localImages: ["Dior Homme parfum.jpg", "Dior Homme parfum2.jpg"],
        localVideos: []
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
        brand: "Paco Rabanne",
        localImages: ["1 millions gold.jpg", "1 millions gold2.jpg"],
        localVideos: ["1 millions gold.mp4"]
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
        brand: "Yves Saint Laurent",
        localImages: ["YSL Y.jpg", "YSL Y2.jpg"],
        localVideos: []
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
        brand: "Hermès",
        localImages: ["Terre d'Hermés le parfum.jpg", "Terre d'Hermés le parfum2.jpg"],
        localVideos: []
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
        brand: "Essential Parfums",
        localImages: ["Bois impérial.jpg", "Bois impérial2.jpg"],
        localVideos: ["Bois impérial.mp4"]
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
        brand: "Mancera",
        localImages: ["Mancera cedrat boise.jpg", "Mancera cedrat boise2.jpg"],
        localVideos: ["Mancera cedrat boise.mp4"]
    }
];

// =============================================
// SCRIPT D'UPLOAD POUR NODE.JS
// =============================================
/*
// Installez: npm install firebase-admin

const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// Initialisez avec votre clé de service
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: 'VOTRE_PROJECT.appspot.com'
});

const db = admin.firestore();
const bucket = admin.storage().bucket();

async function uploadMedia(localPath, storagePath) {
    const fullPath = path.join(__dirname, 'assets/images', localPath);
    
    if (!fs.existsSync(fullPath)) {
        console.log(`Fichier non trouvé: ${fullPath}`);
        return null;
    }
    
    await bucket.upload(fullPath, {
        destination: storagePath,
        public: true
    });
    
    const file = bucket.file(storagePath);
    const [url] = await file.getSignedUrl({
        action: 'read',
        expires: '03-01-2500'
    });
    
    return url;
}

async function uploadAllProducts() {
    for (const product of productsData) {
        console.log(`Traitement de ${product.nameFr}...`);
        
        // Upload images
        const imageUrls = [];
        for (const img of product.localImages) {
            const url = await uploadMedia(img, `products/${product.id}/${img}`);
            if (url) imageUrls.push(url);
        }
        
        // Upload videos
        const videoUrls = [];
        for (const vid of product.localVideos) {
            const url = await uploadMedia(vid, `products/${product.id}/${vid}`);
            if (url) videoUrls.push(url);
        }
        
        // Créer le document Firestore
        const productDoc = {
            id: product.id,
            sku: product.sku,
            nameFr: product.nameFr,
            nameAr: product.nameAr,
            descriptionFr: product.descriptionFr,
            descriptionAr: product.descriptionAr,
            price: product.price,
            stock: product.stock,
            brand: product.brand,
            images: imageUrls,
            videos: videoUrls,
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        };
        
        await db.collection('products').doc(product.id).set(productDoc);
        console.log(`✓ ${product.nameFr} ajouté`);
    }
    
    console.log('\\n✅ Tous les produits ont été uploadés!');
}

// Upload du logo
async function uploadLogo() {
    const logoUrl = await uploadMedia('logo.png', 'branding/logo.png');
    await db.collection('settings').doc('general').set({
        storeName: 'ScentHaven',
        slogan: 'Votre identité, en parfum',
        currency: 'DZD',
        shippingFee: 500,
        freeShippingThreshold: 15000,
        logoUrl: logoUrl
    });
    console.log('✓ Logo et paramètres uploadés');
}

// Exécution
(async () => {
    await uploadLogo();
    await uploadAllProducts();
    process.exit(0);
})();
*/

// =============================================
// INSTRUCTIONS MANUELLES (Sans Node.js)
// =============================================
console.log(`
╔══════════════════════════════════════════════════════════════════╗
║        SCENTHAVEN - Instructions d'upload des médias             ║
║              « Votre identité, en parfum »                       ║
╚══════════════════════════════════════════════════════════════════╝

MÉTHODE 1: Upload manuel via Firebase Console
─────────────────────────────────────────────

1. Ouvrez Firebase Console > Storage

2. Créez la structure de dossiers:
   /products/
   /branding/

3. Pour chaque produit, uploadez:
   - Image 1: products/[id-produit]/image1.jpg
   - Image 2: products/[id-produit]/image2.jpg
   - Vidéo: products/[id-produit]/video.mp4 (si disponible)

4. Uploadez le logo:
   - branding/logo.png

5. Allez dans Firestore > products
   - Créez un document par produit avec les URLs

MÉTHODE 2: Utilisation avec Node.js
───────────────────────────────────

1. Installez Node.js (https://nodejs.org/)

2. Dans le dossier du projet, exécutez:
   npm init -y
   npm install firebase-admin

3. Téléchargez la clé de service:
   - Firebase Console > Paramètres > Comptes de service
   - Générer nouvelle clé privée
   - Sauvegardez comme serviceAccountKey.json

4. Décommentez le script Node.js ci-dessus

5. Exécutez: node upload-script.js

LISTE DES FICHIERS À UPLOADER
─────────────────────────────
`);

productsData.forEach(p => {
    console.log(`\n📦 ${p.nameFr}`);
    console.log(`   Images: ${p.localImages.join(', ')}`);
    if (p.localVideos.length > 0) {
        console.log(`   Vidéos: ${p.localVideos.join(', ')}`);
    }
});

console.log(`
\n🖼️  Logo: logo.png

═══════════════════════════════════════════════════════════════════
Pour toute assistance: contact@maisonarome.dz
« Votre identité, en parfum »
═══════════════════════════════════════════════════════════════════
`);

# 🌸 ScentHaven - Site E-commerce de Parfums

> **« Votre identité, en parfum »**

Site e-commerce moderne et élégant pour une boutique de parfums de luxe, développé en HTML5, CSS3 et JavaScript vanilla avec Firebase comme backend.

![ScentHaven](./assets/images/logo.png)

---

## 📋 Table des matières

1. [Fonctionnalités](#-fonctionnalités)
2. [Technologies utilisées](#-technologies-utilisées)
3. [Structure du projet](#-structure-du-projet)
4. [Configuration Firebase](#-configuration-firebase)
5. [Installation et déploiement](#-installation-et-déploiement)
6. [Gestion des produits](#-gestion-des-produits)
7. [Panel administrateur](#-panel-administrateur)
8. [Personnalisation](#-personnalisation)
9. [Support multilingue](#-support-multilingue)

---

## ✨ Fonctionnalités

### Site public (index.html)
- ✅ Hero section avec slogan « Votre identité, en parfum »
- ✅ Catalogue de produits avec grille responsive
- ✅ Recherche et filtres (prix, disponibilité)
- ✅ Tri des produits (prix, nom)
- ✅ Modal produit avec galerie d'images et vidéos
- ✅ Panier drawer avec modification des quantités
- ✅ Checkout complet avec formulaire
- ✅ Paiement à la livraison (COD)
- ✅ Support bilingue FR/AR avec RTL
- ✅ Design responsive mobile-first
- ✅ Animations et micro-interactions
- ✅ SEO optimisé avec JSON-LD

### Panel admin (admin.html)
- ✅ Authentification Firebase (email/password)
- ✅ Dashboard avec statistiques
- ✅ CRUD complet des produits
- ✅ Upload d'images et vidéos
- ✅ Gestion des commandes
- ✅ Export CSV/JSON des commandes
- ✅ Paramètres de la boutique
- ✅ Support FR/AR pour les produits

---

## 🛠 Technologies utilisées

- **Frontend**: HTML5, CSS3 (Grid, Flexbox, Variables), JavaScript ES6+
- **Backend**: Firebase (Firestore, Storage, Authentication)
- **Fonts**: Google Fonts (Cormorant Garamond, Montserrat)
- **Design**: Mobile-first, responsive, moderne 2025

---

## 📁 Structure du projet

```
parfum/
├── index.html          # Site public
├── admin.html          # Panel administrateur
├── styles.css          # Styles CSS complets
├── app.js              # JavaScript site public
├── admin.js            # JavaScript admin
├── firebase.rules      # Règles de sécurité Firebase
├── README_FR.md        # Cette documentation
└── assets/
    └── images/
        ├── logo.png    # Logo ScentHaven
        ├── [produit].jpg      # Image 1 de chaque parfum
        ├── [produit]2.jpg     # Image 2 de chaque parfum
        └── [produit].mp4      # Vidéos (si disponibles)
```

---

## 🔥 Configuration Firebase

### Étape 1: Créer un projet Firebase

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Cliquez sur "Créer un projet"
3. Nommez-le (ex: "maison-arome")
4. Désactivez Google Analytics (optionnel)
5. Cliquez sur "Créer le projet"

### Étape 2: Activer les services

#### Firestore Database
1. Console Firebase → Firestore Database → Créer une base de données
2. Choisissez le mode "Production"
3. Sélectionnez une région (europe-west1 recommandé)

#### Storage
1. Console Firebase → Storage → Commencer
2. Choisissez le mode "Production"

#### Authentication
1. Console Firebase → Authentication → Commencer
2. Méthode de connexion → Email/Mot de passe → Activer

### Étape 3: Obtenir la configuration

1. Console Firebase → Paramètres du projet (⚙️) → Général
2. Faites défiler jusqu'à "Vos applications"
3. Cliquez sur l'icône Web (</>) pour ajouter une app
4. Nommez l'app et cliquez sur "Enregistrer l'application"
5. Copiez l'objet `firebaseConfig`

### Étape 4: Configurer le projet

Modifiez `app.js` et `admin.js` avec votre configuration :

```javascript
const firebaseConfig = {
    apiKey: "AIzaSy...",
    authDomain: "votre-projet.firebaseapp.com",
    projectId: "votre-projet",
    storageBucket: "votre-projet.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123"
};
```

### Étape 5: Configurer les règles de sécurité

1. **Firestore Rules**: Console → Firestore → Rules
   - Copiez les règles depuis `firebase.rules`
   
2. **Storage Rules**: Console → Storage → Rules
   - Copiez les règles depuis `firebase.rules`

### Étape 6: Créer un compte administrateur

1. Console Firebase → Authentication → Users → Add user
2. Email: `admin@maisonarome.dz`
3. Mot de passe: (choisissez un mot de passe sécurisé)

---

## 🚀 Installation et déploiement

### Développement local

1. Ouvrez le dossier du projet
2. Lancez un serveur local:

```bash
# Avec Python 3
python -m http.server 8000

# Avec Node.js (npx)
npx serve

# Avec VS Code
# Installez l'extension "Live Server" et cliquez "Go Live"
```

3. Ouvrez `http://localhost:8000` dans votre navigateur

### Déploiement Firebase Hosting

```bash
# Installer Firebase CLI
npm install -g firebase-tools

# Se connecter
firebase login

# Initialiser le projet
firebase init hosting

# Déployer
firebase deploy --only hosting
```

### Déploiement alternatif

Le site peut être hébergé sur:
- **Netlify**: Glissez-déposez le dossier
- **Vercel**: Importez depuis Git
- **GitHub Pages**: Activez dans les paramètres du repo

---

## 🧴 Gestion des produits

### Liste des produits initiaux

| Produit | SKU | Prix (DZD) | Vidéo |
|---------|-----|------------|-------|
| Spicebomb V&R | MA-SPICE-001 | 15 000 | ❌ |
| Stronger With You Intensely | MA-SWYI-002 | 14 500 | ✅ |
| Stronger With You Absolutely | MA-SWYA-003 | 16 000 | ❌ |
| Dior Homme Intense | MA-DHI-004 | 18 000 | ❌ |
| Armani Code | MA-AC-005 | 13 500 | ❌ |
| Scandal Absolu | MA-SCAB-006 | 17 000 | ✅ |
| Scandal Intense | MA-SCI-007 | 16 500 | ❌ |
| YSL Myself Absolu | MA-YMA-008 | 19 000 | ❌ |
| YSL Myself Le Parfum | MA-YMLP-009 | 21 000 | ❌ |
| Nishane Ani | MA-NANI-010 | 28 000 | ❌ |
| Xerjoff Alexandria 2 | MA-XA2-011 | 35 000 | ✅ |
| Versace Eros | MA-VE-012 | 12 000 | ✅ |
| Dior Homme Parfum | MA-DHP-013 | 22 000 | ❌ |
| 1 Million Gold | MA-1MG-014 | 14 000 | ✅ |
| YSL Y | MA-YSLY-015 | 15 500 | ❌ |
| Terre d'Hermès Le Parfum | MA-TDHLP-016 | 20 000 | ❌ |
| Bois Impérial | MA-BI-017 | 32 000 | ✅ |
| Mancera Cedrat Boisé | MA-MCB-018 | 18 000 | ✅ |

### Ajouter des produits à Firestore

Via le panel admin ou manuellement dans Firestore:

```javascript
// Structure d'un document produit
{
  "id": "mon-parfum",
  "sku": "MA-XXX-001",
  "nameFr": "Nom en français",
  "nameAr": "الاسم بالعربية",
  "descriptionFr": "Description en français...",
  "descriptionAr": "الوصف بالعربية...",
  "brand": "Nom de la marque",
  "price": 15000,
  "stock": 10,
  "images": [
    "https://storage.../image1.jpg",
    "https://storage.../image2.jpg"
  ],
  "videos": [
    "https://storage.../video.mp4"
  ],
  "createdAt": Timestamp
}
```

### Upload des médias vers Storage

1. Console Firebase → Storage
2. Créez un dossier `products/`
3. Uploadez les images et vidéos
4. Copiez les URLs et mettez à jour Firestore

---

## 👨‍💼 Panel administrateur

### Accès
- URL: `votre-site.com/admin.html`
- Mode démo: `admin@maisonarome.dz` / `admin123`

### Fonctionnalités

#### Dashboard
- Chiffre d'affaires total
- Nombre de commandes
- Panier moyen
- Nombre de produits
- Commandes récentes
- Produits populaires

#### Gestion des produits
- Ajouter/Modifier/Supprimer
- Upload d'images (2 requises)
- Upload de vidéos (optionnel)
- Descriptions FR/AR
- Gestion du stock

#### Gestion des commandes
- Liste des commandes
- Modification du statut
- Notes internes
- Export CSV/JSON

#### Paramètres
- Nom de la boutique
- Slogan
- Devise
- Frais de livraison
- Codes promo

---

## 🎨 Personnalisation

### Couleurs (styles.css)

```css
:root {
    --color-black: #0a0a0a;
    --color-white: #ffffff;
    --color-beige: #f5f1eb;
    --color-grey: #9a9a9a;
    --color-dark-blue: #1a2744;
    --color-burgundy: #722f37;
    /* ⚠️ PAS DE DORÉ - interdit par le design */
}
```

### Logo
Remplacez `assets/images/logo.png` par votre logo.

### Slogan
Le slogan « Votre identité, en parfum » apparaît dans:
- Header
- Hero section
- Footer
- Page admin

---

## 🌍 Support multilingue

### Langues supportées
- 🇫🇷 Français (FR) - par défaut
- 🇸🇦 Arabe (AR) - avec support RTL

### Changer de langue
Cliquez sur le bouton langue dans le header (FR/AR)

### Ajouter des traductions
Modifiez l'objet `translations` dans `app.js`:

```javascript
const translations = {
    fr: {
        "nav.home": "Accueil",
        // ...
    },
    ar: {
        "nav.home": "الرئيسية",
        // ...
    }
};
```

---

## 📞 Support

Pour toute question ou assistance:
- Email: contact@maisonarome.dz
- Téléphone: +213 XX XX XX XX

---

## 📄 Licence

© 2025 ScentHaven. Tous droits réservés.

**« Votre identité, en parfum »**

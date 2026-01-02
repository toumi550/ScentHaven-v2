# 🌸 ScentHaven - Site E-commerce de Parfums

> **« Votre identité, en parfum »**

Site e-commerce moderne et élégant pour une boutique de parfums de luxe, développé en HTML5, CSS3 et JavaScript vanilla avec **Supabase** comme backend.

![ScentHaven](./assets/images/logo.png)

---

## 📋 Table des matières

1. [Fonctionnalités](#-fonctionnalités)
2. [Technologies utilisées](#-technologies-utilisées)
3. [Structure du projet](#-structure-du-projet)
4. [Configuration Supabase](#-configuration-supabase)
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
- ✅ Authentification Supabase (email/password)
- ✅ Dashboard avec statistiques
- ✅ CRUD complet des produits
- ✅ Upload d'images et vidéos vers Supabase Storage
- ✅ Gestion des commandes
- ✅ Export CSV/JSON des commandes
- ✅ Paramètres de la boutique
- ✅ Support FR/AR pour les produits

---

## 🛠 Technologies utilisées

- **Frontend**: HTML5, CSS3 (Grid, Flexbox, Variables), JavaScript ES6+
- **Backend**: Supabase (PostgreSQL, Storage, Authentication)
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
├── supabase_setup_and_seed.sql # Script de configuration Supabase
├── README_FR.md        # Cette documentation
└── assets/
    └── images/
        ├── logo.png    # Logo ScentHaven
        ├── [produit].jpg      # Image 1 de chaque parfum
        ├── [produit]2.jpg     # Image 2 de chaque parfum
        └── [produit].mp4      # Vidéos (si disponibles)
```

---

## ⚡ Configuration Supabase

### Étape 1: Créer un projet Supabase

1. Allez sur [Supabase Dashboard](https://supabase.com/dashboard)
2. Cliquez on "New Project"
3. Nommez-le (ex: "ScentHaven")
4. Définissez un mot de passe pour la base de données
5. Attendez la fin du provisionnement

### Étape 2: Configurer la base de données

1. Allez dans **SQL Editor**
2. Copiez et exécutez le contenu de `supabase_setup_and_seed.sql`
3. Cela créera les tables `products`, `orders`, `settings` et insérera les données initiales.

### Étape 3: Configurer le Storage

1. Allez dans **Storage**
2. Créez un nouveau bucket nommé `public-assets`
3. Assurez-vous qu'il est défini comme **Public**
4. Ajoutez des politiques d'accès (Policies) pour permettre l'upload (INSERT) et la suppression (DELETE) aux utilisateurs authentifiés.

### Étape 4: Obtenir les clés API

1. Allez dans **Project Settings** > **API**
2. Copiez votre **Project URL** et votre **anon public key**
3. Mettez à jour les variables `SUPABASE_URL` et `SUPABASE_ANON_KEY` au début de `app.js` et `admin.js`.

### Étape 5: Créer un compte administrateur

1. Allez dans **Authentication** > **Users**
2. Cliquez sur "Add User" > "Create new user"
3. Email: `votre-email@exemple.com`
4. Mot de passe: (choisissez un mot de passe sécurisé)
5. Désactivez "Confirm Email" si vous voulez une connexion immédiate.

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

---

## 🧴 Gestion des produits

### Liste des produits initiaux

| Produit | SKU | Prix (DZD) | Vidéo |
|---------|-----|------------|-------|
| Spicebomb V&R | MA-SPICE-001 | 15 000 | ❌ |
| Stronger With You Intensely | MA-SWYI-002 | 14 500 | ✅ |
| ... | ... | ... | ... |

### Structure des données

Les produits sont stockés dans la table `products` avec les champs `name_fr`, `name_ar`, `description_fr`, `description_ar`, `price`, `stock`, `brand`, `images` (jsonb), `videos` (jsonb).

---

## 👨‍💼 Panel administrateur

### Accès
- URL: `votre-site.com/admin.html`
- Authentification via les identifiants créés dans Supabase Auth.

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
}
```

---

## 🌍 Support multilingue

### Langues supportées
- 🇫🇷 Français (FR) - par défaut
- 🇸🇦 Arabe (AR) - avec support RTL

---

## 📄 Licence

© 2025 ScentHaven. Tous droits réservés.

**« Votre identité, en parfum »**

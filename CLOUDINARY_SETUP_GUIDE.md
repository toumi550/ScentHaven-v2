# 🔧 Configuration Cloudinary - Upload Preset

## ⚠️ Action Requise : Créer un Upload Preset

Pour que l'admin puisse uploader des images vers Cloudinary, tu dois créer un **Upload Preset** dans ton compte Cloudinary.

---

## 📋 Étapes (2 minutes) - Interface 2025/2026

### 1. Se connecter à Cloudinary

- Aller sur [cloudinary.com/console](https://cloudinary.com/console)
- Se connecter avec ton compte

### 2. Accéder à Upload Presets

**Option A : Via le menu principal**
- Cliquer sur **⚙️ Settings** (icône engrenage en haut à droite)
- Dans la page Settings, chercher la section **"Upload"**
- Cliquer sur **"Upload Presets"** (ou aller directement sur [console.cloudinary.com/app/settings/upload/presets](https://console.cloudinary.com/app/settings/upload/presets))

**Option B : Lien direct**
- Aller directement sur [console.cloudinary.com/app/settings/upload/presets](https://console.cloudinary.com/app/settings/upload/presets)

### 3. Créer un Upload Preset

**3.1** Sur la page Upload Presets, cliquer sur le bouton **"Add Upload Preset"** (en haut à droite)

**3.2** Une nouvelle page s'ouvre avec plusieurs onglets. Configurer l'onglet **"General"** :

| Champ | Valeur | Emplacement |
|-------|--------|-------------|
| **Preset name** | `parfums_preset` | En haut de la page |
| **Signing mode** | **Unsigned** ⚠️ IMPORTANT | Section "Signing mode" |
| **Asset folder location** | Laisser vide | Section "Naming and storing incoming assets" |
| **Use filename as public ID** | ✅ Activer | Section "Naming and storing incoming assets" |
| **Unique filename** | ✅ Activer | Section "Naming and storing incoming assets" |
| **Overwrite assets** | ❌ Désactiver | Section "Overwrite behavior" |

**3.3** Cliquer sur **"Save"** (en bas à droite de la page)

---

## ✅ Vérification

Après avoir créé le preset, tu devrais voir :

```
Preset name: parfums_preset
Signing mode: Unsigned
Status: Active ✅
```

---

## 🎯 Résultat

Maintenant, quand tu ajoutes un produit depuis l'admin :
1. ✅ Les images sont uploadées vers **Cloudinary** (pas Supabase Storage)
2. ✅ Les URLs générées sont optimisées (`f_auto,q_auto,w_800`)
3. ✅ Ton quota Supabase reste à **10%** (pas de dépassement)
4. ✅ Tout fonctionne comme avant, mais avec Cloudinary

---

## 🔍 Tester l'Upload

**1. Aller dans Admin Panel**
- Ouvrir `admin.html`
- Se connecter

**2. Ajouter un produit**
- Cliquer "Ajouter un produit"
- Remplir le formulaire
- **Uploader une image** (cliquer sur "Choisir des images")
- Cliquer "Enregistrer"

**3. Vérifier dans Cloudinary**
- Aller sur Cloudinary → Media Library
- Tu devrais voir l'image dans le dossier `products/[product-id]/`

**4. Vérifier dans la base Supabase**
- Aller sur Supabase → Table Editor → `products`
- Le nouveau produit doit avoir une URL qui commence par `https://res.cloudinary.com/dmqv5o8hu/...`

---

## ⚠️ Troubleshooting

### Erreur : "Upload preset not found"

**Cause :** Le preset `parfums_preset` n'existe pas ou n'est pas "Unsigned"

**Solution :**
1. Aller sur [console.cloudinary.com/app/settings/upload/presets](https://console.cloudinary.com/app/settings/upload/presets)
2. Vérifier que le preset `parfums_preset` existe dans la liste
3. Cliquer sur les **3 points (⋮)** à droite du preset → **"Edit"**
4. Vérifier que **Signing mode = Unsigned**
5. Vérifier que le nom est exactement `parfums_preset` (sensible à la casse)

### Erreur : "Upload failed: 401 Unauthorized"

**Cause :** Le Cloud Name est incorrect dans `admin.js`

**Solution :**
1. Vérifier que `CLOUDINARY_CLOUD_NAME = 'dmqv5o8hu'` dans `admin.js` ligne 1469
2. Comparer avec ton Cloud Name réel sur Cloudinary Dashboard

---

## 📊 Récapitulatif de la Migration

### Avant (Supabase Storage)
- ❌ Quota : 140% (DÉPASSÉ)
- ❌ Risque de blocage du site
- ❌ Pas d'optimisation automatique des images

### Après (Cloudinary)
- ✅ Quota Supabase : ~10% (libéré)
- ✅ Images optimisées automatiquement (WebP, compression)
- ✅ CDN ultra-rapide (Akamai/Fastly)
- ✅ 10 GB de stockage + 20 GB de bande passante/mois
- ✅ **100% gratuit à vie**

---

## 🚀 C'est Prêt !

Une fois le preset créé, ton admin fonctionne exactement comme avant, mais avec Cloudinary ! 🎉

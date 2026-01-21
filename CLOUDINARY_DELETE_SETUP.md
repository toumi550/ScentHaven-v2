# 🗑️ Configuration Cloudinary - Suppression des Médias

## ⚠️ Action Requise : Activer la Suppression dans le Preset

Pour que l'admin puisse supprimer les images de Cloudinary lors de la suppression d'un produit, tu dois activer l'option **"Allow destroy"** dans ton Upload Preset.

---

## 📋 Étapes (1 minute) - Interface 2025/2026

### 1. Se connecter à Cloudinary

- Aller sur [cloudinary.com/console](https://cloudinary.com/console)
- Se connecter avec ton compte

### 2. Accéder à Upload Presets

**Option A : Via le menu**
- Cliquer sur **⚙️ Settings** (icône engrenage en haut à droite)
- Dans la page Settings, chercher **"Upload"**
- Cliquer sur **"Upload Presets"**

**Option B : Lien direct**
- Aller sur [console.cloudinary.com/app/settings/upload/presets](https://console.cloudinary.com/app/settings/upload/presets)

### 3. Modifier le Preset Existant

**3.1** Sur la page Upload Presets, trouver le preset **`parfums_preset`** dans la liste

**3.2** Cliquer sur les **3 points (⋮)** à droite du preset

**3.3** Sélectionner **"Edit"** dans le menu déroulant

**3.4** Une page s'ouvre avec plusieurs onglets. Aller dans l'onglet **"Advanced"**

**3.5** Dans l'onglet Advanced, chercher la section **"Upload behavior"** ou **"Security"**

**3.6** Activer l'option :
- ✅ **"Allow destroy"** (ou "Enable deletion" ou "Allow asset deletion")

**3.7** Cliquer sur **"Save"** (en bas à droite de la page)

---

## ✅ Vérification

Après avoir activé l'option, tu devrais voir :

```
Preset name: parfums_preset
Signing mode: Unsigned
Allow destroy: ✅ Enabled
Status: Active ✅
```

---

## 🎯 Résultat

Maintenant, quand tu supprimes un produit depuis l'admin :
1. ✅ Le produit est supprimé de la **base de données Supabase**
2. ✅ Les images sont supprimées de **Cloudinary**
3. ✅ Le produit disparaît de ton site
4. ✅ Aucun fichier orphelin ne reste dans Cloudinary

---

## 🔍 Tester la Suppression Complète

**1. Ajouter un produit test**
- Aller dans Admin Panel → Produits
- Cliquer "Ajouter un produit"
- Remplir le formulaire + uploader une image
- Cliquer "Enregistrer"

**2. Vérifier dans Cloudinary**
- Aller sur Cloudinary → Media Library
- L'image doit être dans `products/[product-id]/`
- Noter le nom du fichier

**3. Supprimer le produit**
- Dans Admin Panel → Produits
- Cliquer sur l'icône poubelle du produit test
- Confirmer la suppression

**4. Vérifier la suppression complète**
- ✅ Produit disparu de la liste admin
- ✅ Produit disparu du site public
- ✅ Image supprimée de Cloudinary Media Library

**5. Vérifier la console (F12)**
Tu devrais voir :
```
Tentative de suppression de 1 médias Cloudinary...
Cloudinary deletion result for products/xxx/123_image.jpg: ok
1/1 médias supprimés de Cloudinary
Produit supprimé de Supabase
```

---

## ⚠️ Troubleshooting

### Problème : Images restent dans Cloudinary après suppression

**Cause 1 :** L'option "Allow destroy" n'est pas activée

**Solution :**
1. Aller sur [console.cloudinary.com/app/settings/upload/presets](https://console.cloudinary.com/app/settings/upload/presets)
2. Cliquer sur **3 points (⋮)** à droite de `parfums_preset` → **"Edit"**
3. Aller dans l'onglet **"Advanced"**
4. Activer **"Allow destroy"**
5. Cliquer **"Save"**

**Cause 2 :** Le preset n'est pas "Unsigned"

**Solution :**
1. Dans l'onglet **"General"** du preset
2. Vérifier que **Signing mode = Unsigned**
3. Si "Signed", changer en "Unsigned"
4. Cliquer **"Save"**

### Problème : Erreur dans la console "Cloudinary deletion failed"

**Cause :** Le public_id n'a pas pu être extrait de l'URL

**Solution :**
1. Ouvrir la console (F12)
2. Vérifier le format de l'URL de l'image
3. Elle doit être : `https://res.cloudinary.com/dmqv5o8hu/image/upload/.../products/xxx/123_image.jpg`

---

## 📊 Comparaison Avant/Après

### Avant (Sans suppression Cloudinary)
- ❌ Produit supprimé de la base de données
- ❌ Produit disparu du site
- ⚠️ **Images restent dans Cloudinary** (fichiers orphelins)
- ⚠️ Quota Cloudinary augmente inutilement

### Après (Avec suppression Cloudinary)
- ✅ Produit supprimé de la base de données
- ✅ Produit disparu du site
- ✅ **Images supprimées de Cloudinary**
- ✅ Quota Cloudinary optimisé (pas de fichiers orphelins)

---

## 🚀 C'est Prêt !

Une fois l'option "Allow destroy" activée, la suppression complète fonctionne automatiquement ! 🎉

**Résumé des modifications :**
- ✅ `admin.js` : Fonction `deleteProductMedia()` modifiée pour Cloudinary
- ✅ `admin.js` : Fonction `extractCloudinaryPublicId()` ajoutée
- ✅ `admin.js` : Fonction `deleteFromCloudinary()` ajoutée
- ⚠️ **Cloudinary Preset** : Activer "Allow destroy" (1 min)

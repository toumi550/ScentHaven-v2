# 🔧 Configuration Backend pour Suppression Cloudinary

## ⚠️ Pourquoi cette Solution ?

**Problème découvert :** Les presets "Unsigned" de Cloudinary **ne peuvent PAS supprimer directement** via l'API destroy depuis le frontend. Cette opération nécessite `api_key` + `api_secret`, qui ne doivent **jamais** être exposés côté client.

**Solution :** Créer une fonction backend (Vercel Serverless) qui gère la suppression de manière sécurisée.

---

## 📋 Étapes de Configuration (5 minutes)

### 1. Récupérer tes Credentials Cloudinary

**1.1** Aller sur [cloudinary.com/console](https://cloudinary.com/console)

**1.2** Sur le Dashboard, tu verras :
```
Cloud name: dmqv5o8hu
API Key: 651435318467924
API Secret: [Cliquer "Reveal" pour voir]
```

**1.3** Noter ces 3 valeurs (tu en auras besoin pour Vercel)

---

### 2. Configurer les Variables d'Environnement sur Vercel

**2.1** Aller sur [vercel.com/dashboard](https://vercel.com/dashboard)

**2.2** Sélectionner ton projet (ScentHaven)

**2.3** Aller dans **Settings** → **Environment Variables**

**2.4** Ajouter les 3 variables suivantes :

| Name | Value | Environment |
|------|-------|-------------|
| `CLOUDINARY_CLOUD_NAME` | `dmqv5o8hu` | Production, Preview, Development |
| `CLOUDINARY_API_KEY` | `651435318467924` | Production, Preview, Development |
| `CLOUDINARY_API_SECRET` | `[Ton API Secret]` | Production, Preview, Development |

**Important :** Cocher les 3 environnements (Production, Preview, Development) pour chaque variable.

**2.5** Cliquer **"Save"** pour chaque variable

---

### 3. Déployer sur Vercel

**3.1** Commit et push les nouveaux fichiers :

```bash
git add .
git commit -m "Add Cloudinary backend deletion API"
git push origin main
```

**3.2** Vercel va automatiquement déployer

**3.3** Attendre que le déploiement soit terminé (1-2 minutes)

---

## ✅ Vérification

### Tester l'API Backend

**1. Ouvrir la console du navigateur (F12)**

**2. Tester l'endpoint manuellement :**

```javascript
fetch('/api/delete-cloudinary-asset', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    public_id: 'products/test/123_image',
    resource_type: 'image'
  })
})
.then(r => r.json())
.then(data => console.log('Result:', data));
```

**3. Résultat attendu :**

```json
{
  "success": true,
  "result": "ok",
  "message": "Asset deleted successfully"
}
```

---

## 🧪 Tester la Suppression Complète

**1. Ajouter un produit test**
```
Admin Panel → Produits → Ajouter un produit
Remplir + uploader image → Enregistrer
```

**2. Vérifier dans Cloudinary**
```
Cloudinary → Media Library
Image doit être dans products/[id]/
```

**3. Supprimer le produit**
```
Admin Panel → Produits → Cliquer poubelle
Confirmer
```

**4. Vérifier la console (F12)**
Tu devrais voir :
```
Tentative de suppression de 1 médias Cloudinary...
Cloudinary deletion result for products/xxx/123_image.jpg: ok
1/1 médias supprimés de Cloudinary
Produit supprimé de Supabase
```

**5. Vérifier Cloudinary Media Library**
- ✅ L'image doit avoir disparu

---

## 📁 Fichiers Créés/Modifiés

### Nouveaux Fichiers

1. **`api/delete-cloudinary-asset.js`**
   - Fonction Vercel Serverless
   - Gère la suppression via Cloudinary Admin API
   - Utilise les variables d'environnement sécurisées

2. **`.env.example`**
   - Template pour les variables d'environnement locales
   - À copier en `.env` pour le développement local

### Fichiers Modifiés

1. **`admin.js`**
   - Fonction `deleteFromCloudinary()` modifiée
   - Appelle maintenant `/api/delete-cloudinary-asset` au lieu de l'API directe

---

## 🔒 Sécurité

### ✅ Avantages de cette Approche

- ✅ **API Secret jamais exposé** côté client
- ✅ **Variables d'environnement** sécurisées sur Vercel
- ✅ **Authentification** gérée côté serveur
- ✅ **Pas de limite de temps** (contrairement aux delete tokens qui expirent après 10 min)

### ⚠️ Important

**Ne JAMAIS commit le fichier `.env` dans Git !**

Le fichier `.gitignore` doit contenir :
```
.env
.env.local
```

---

## ⚠️ Troubleshooting

### Erreur : "404 Not Found" sur `/api/delete-cloudinary-asset`

**Cause :** L'API route n'est pas déployée

**Solution :**
1. Vérifier que le fichier `api/delete-cloudinary-asset.js` existe
2. Redéployer sur Vercel : `git push origin main`
3. Attendre la fin du déploiement

### Erreur : "500 Internal Server Error"

**Cause :** Variables d'environnement manquantes ou incorrectes

**Solution :**
1. Aller sur Vercel → Settings → Environment Variables
2. Vérifier que les 3 variables existent :
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
3. Vérifier que les valeurs sont correctes
4. Redéployer : Settings → Deployments → Redeploy

### Erreur : "Cloudinary deletion failed"

**Cause :** Le `public_id` est incorrect

**Solution :**
1. Ouvrir la console (F12)
2. Vérifier le `public_id` extrait de l'URL
3. Il doit être au format : `products/xxx/123_image` (sans extension)

---

## 📊 Récapitulatif

| Élément | Statut |
|---------|--------|
| **API Backend créée** | ✅ `api/delete-cloudinary-asset.js` |
| **Admin modifié** | ✅ Appelle l'API backend |
| **Variables d'environnement** | ⚠️ À configurer sur Vercel |
| **Déploiement** | ⚠️ À faire (`git push`) |
| **Test suppression** | ⚠️ À tester après déploiement |

---

## 🚀 Prochaines Étapes

1. ✅ **Récupérer API Secret** depuis Cloudinary Dashboard
2. ✅ **Configurer variables** sur Vercel (Settings → Environment Variables)
3. ✅ **Déployer** : `git push origin main`
4. ✅ **Tester** la suppression d'un produit depuis l'admin

**Une fois configuré, la suppression fonctionnera automatiquement ! 🎉**

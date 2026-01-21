#!/usr/bin/env node

/**
 * Script de Mise à Jour des Images dans Supabase Database
 * 
 * Ce script va :
 * 1. Se connecter à votre base Supabase
 * 2. Récupérer tous les produits
 * 3. Remplacer les URLs Supabase Storage par les URLs Cloudinary
 * 4. Mettre à jour la base de données
 */

const { createClient } = require('@supabase/supabase-js');

// ============================================
// CONFIGURATION - À MODIFIER
// ============================================

const CONFIG = {
  // Vos identifiants Supabase
  supabase: {
    url: 'https://ndzgzrfqncehswafwtmb.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5kemd6cmZxbmNlaHN3YWZ3dG1iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY5MzE5NzAsImV4cCI6MjA4MjUwNzk3MH0.nhf3iynVsvKQ7TACjc5dYPb6EbJgg0iucQbwKvR9ZE8'
  },
  
  // Votre Cloud Name Cloudinary
  cloudinaryCloudName: 'dmqv5o8hu',
  
  // Mapping des images (nom fichier → public_id Cloudinary)
  imageMapping: {
    // Produits
    'Spicebomb-vr.jpg': 'parfums/products/spicebomb-vr',
    'Spicebomb-vr2.jpg': 'parfums/products/spicebomb-vr2',
    'Stronger with you intensely.jpeg': 'parfums/products/stronger-with-you-intensely',
    'Stronger with you intensely2.jpg': 'parfums/products/stronger-with-you-intensely2',
    'Stronger with you absolutely.jpg': 'parfums/products/stronger-with-you-absolutely',
    'Stronger with you absolutely2.jpg': 'parfums/products/stronger-with-you-absolutely2',
    'Dior Homme intense.jpg': 'parfums/products/dior-homme-intense',
    'Dior Homme intense2.jpg': 'parfums/products/dior-homme-intense2',
    'Armani code.jpg': 'parfums/products/armani-code',
    'Armani code2.jpg': 'parfums/products/armani-code2',
    'Scandal absoulu.jpg': 'parfums/products/scandal-absolu',
    'Scandal absoulu2.jpg': 'parfums/products/scandal-absolu2',
    'Scandal intense.jpg': 'parfums/products/scandal-intense',
    'Scandal intense2.jpg': 'parfums/products/scandal-intense2',
    'YSL Myself le parfum.jpg': 'parfums/products/ysl-myself-le-parfum',
    'YSL Myself le parfum2.jpg': 'parfums/products/ysl-myself-le-parfum2',
    'Versace Eros.jpg': 'parfums/products/versace-eros',
    'Versace Eros2.jpg': 'parfums/products/versace-eros2',
    'Acqua di Gio Profumo.jpg': 'parfums/products/acqua-di-gio-profumo',
    'Acqua di Gio Profumo2.jpg': 'parfums/products/acqua-di-gio-profumo2',
    'Alexandria 2.jpg': 'parfums/products/alexandria-2',
    'Alexandria 2 2.jpg': 'parfums/products/alexandria-2-2',
    'Xerjoff Naxos.jpg': 'parfums/products/xerjoff-naxos',
    'Xerjoff Naxos2.jpg': 'parfums/products/xerjoff-naxos2',
    'Creed Aventus.jpg': 'parfums/products/creed-aventus',
    'Creed Aventus2.jpg': 'parfums/products/creed-aventus2',
    'Tom Ford Oud Wood.jpg': 'parfums/products/tom-ford-oud-wood',
    'Tom Ford Oud Wood2.jpg': 'parfums/products/tom-ford-oud-wood2',
    'Bleu de Chanel.jpg': 'parfums/products/bleu-de-chanel',
    'Bleu de Chanel2.jpg': 'parfums/products/bleu-de-chanel2',
    'Sauvage Elixir.jpg': 'parfums/products/sauvage-elixir',
    'Sauvage Elixir2.jpg': 'parfums/products/sauvage-elixir2'
  }
};

// Couleurs pour le terminal
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

// ============================================
// FONCTION DE CONVERSION URL
// ============================================

function convertSupabaseToCloudinary(supabaseUrl) {
  if (!supabaseUrl || !supabaseUrl.includes('supabase.co/storage')) {
    return supabaseUrl; // Pas une URL Supabase Storage
  }
  
  // Extraire le nom de fichier
  const urlParts = supabaseUrl.split('/');
  const fileName = decodeURIComponent(urlParts[urlParts.length - 1]);
  
  // Chercher dans le mapping
  const publicId = CONFIG.imageMapping[fileName];
  
  if (!publicId) {
    log(`⚠️  Mapping not found for: ${fileName}`, 'yellow');
    return supabaseUrl; // Garder l'URL originale si pas de mapping
  }
  
  // Générer l'URL Cloudinary optimisée
  return `https://res.cloudinary.com/${CONFIG.cloudinaryCloudName}/image/upload/f_auto,q_auto,w_800/${publicId}.jpg`;
}

// ============================================
// FONCTION PRINCIPALE
// ============================================

async function updateSupabaseImages() {
  console.log('\n' + '='.repeat(60));
  log('🔄 MISE À JOUR DES IMAGES DANS SUPABASE DATABASE', 'cyan');
  console.log('='.repeat(60));
  
  // Initialiser Supabase client
  const supabase = createClient(CONFIG.supabase.url, CONFIG.supabase.anonKey);
  
  try {
    // Étape 1 : Récupérer tous les produits
    log('\n📥 Récupération des produits depuis Supabase...', 'cyan');
    
    const { data: products, error: fetchError } = await supabase
      .from('products')
      .select('*');
    
    if (fetchError) {
      throw new Error(`Erreur récupération produits: ${fetchError.message}`);
    }
    
    if (!products || products.length === 0) {
      log('⚠️  Aucun produit trouvé dans la base de données', 'yellow');
      return;
    }
    
    log(`✅ ${products.length} produits trouvés`, 'green');
    
    // Étape 2 : Mettre à jour chaque produit
    log('\n🔄 Mise à jour des URLs images...', 'cyan');
    
    let updatedCount = 0;
    let skippedCount = 0;
    
    for (const product of products) {
      const productId = product.id;
      const productName = product.name_fr || product.name || 'Sans nom';
      
      // Vérifier si le produit a des images
      if (!product.images || product.images.length === 0) {
        log(`⚠️  [${productName}] Pas d'images, ignoré`, 'yellow');
        skippedCount++;
        continue;
      }
      
      // Convertir les URLs
      const oldImages = product.images;
      const newImages = oldImages.map(url => convertSupabaseToCloudinary(url));
      
      // Vérifier si au moins une URL a changé
      const hasChanges = oldImages.some((url, index) => url !== newImages[index]);
      
      if (!hasChanges) {
        log(`⏭️  [${productName}] Déjà à jour, ignoré`, 'blue');
        skippedCount++;
        continue;
      }
      
      // Mettre à jour dans Supabase
      const { error: updateError } = await supabase
        .from('products')
        .update({ images: newImages })
        .eq('id', productId);
      
      if (updateError) {
        log(`❌ [${productName}] Erreur: ${updateError.message}`, 'red');
        continue;
      }
      
      log(`✅ [${productName}] ${newImages.length} images mises à jour`, 'green');
      updatedCount++;
    }
    
    // Résumé
    console.log('\n' + '='.repeat(60));
    log('✅ MISE À JOUR TERMINÉE!', 'green');
    console.log('='.repeat(60));
    log(`\n📊 Résumé:`, 'cyan');
    log(`   - Total produits: ${products.length}`, 'blue');
    log(`   - Mis à jour: ${updatedCount}`, 'green');
    log(`   - Ignorés: ${skippedCount}`, 'yellow');
    
    log('\n🚀 Prochaines étapes:', 'cyan');
    log('   1. Rafraîchir votre site (Ctrl+F5)', 'yellow');
    log('   2. Vérifier que les images se chargent depuis Cloudinary', 'yellow');
    log('   3. Vérifier la console (F12) : pas d\'erreurs Supabase Storage', 'yellow');
    
  } catch (error) {
    log(`\n❌ ERREUR FATALE: ${error.message}`, 'red');
    console.error(error);
    process.exit(1);
  }
}

// Lancer le script
updateSupabaseImages();

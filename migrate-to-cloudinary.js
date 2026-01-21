#!/usr/bin/env node

/**
 * Script de Migration Automatique vers Cloudinary
 * 
 * Ce script va :
 * 1. Scanner tous les fichiers HTML et JS
 * 2. Extraire les URLs Supabase Storage
 * 3. Télécharger les images depuis Supabase
 * 4. Uploader vers Cloudinary
 * 5. Remplacer automatiquement les URLs dans tous les fichiers
 * 6. Créer un backup avant modification
 */

const cloudinary = require('cloudinary').v2;
const axios = require('axios');
const fs = require('fs').promises;
const path = require('path');
const { createWriteStream, existsSync, mkdirSync } = require('fs');

// ============================================
// CONFIGURATION - À MODIFIER
// ============================================

const CONFIG = {
  // Vos identifiants Cloudinary (à récupérer sur cloudinary.com/console)
  cloudinary: {
    cloud_name: 'dmqv5o8hu',  // Ex: 'dxyz123abc'
    api_key: '651435318467924',        // Ex: '123456789012345'
    api_secret: 'idI1oH-n9_Znutr090YXJgzRCPo'   // Ex: 'AbCdEfGhIjKlMnOpQrStUvWxYz'
  },
  
  // Dossier de base dans Cloudinary
  cloudinaryFolder: 'parfums',
  
  // Fichiers à scanner
  filesToScan: [
    'index.html',
    'collection.html',
    'livraison.html',
    'a-propos.html',
    'contact.html',
    'conditions.html',
    'confidentialite.html',
    'retours.html',
    'admin.html',
    'app.js'
  ],
  
  // Dossier de backup
  backupFolder: 'backup-before-migration'
};

// ============================================
// INITIALISATION
// ============================================

// Configurer Cloudinary
cloudinary.config({
  cloud_name: CONFIG.cloudinary.cloud_name,
  api_key: CONFIG.cloudinary.api_key,
  api_secret: CONFIG.cloudinary.api_secret
});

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
// ÉTAPE 1 : SCANNER LES FICHIERS
// ============================================

async function scanFiles() {
  log('\n🔍 Scanning files for Supabase Storage URLs...', 'cyan');
  
  const urlMap = new Map(); // URL Supabase → Infos
  const supabaseRegex = /https:\/\/[a-z]+\.supabase\.co\/storage\/v1\/object\/public\/[^\s"'<>)]+/g;
  
  for (const fileName of CONFIG.filesToScan) {
    const filePath = path.join(__dirname, fileName);
    
    if (!existsSync(filePath)) {
      log(`⚠️  ${fileName} not found, skipping...`, 'yellow');
      continue;
    }
    
    const content = await fs.readFile(filePath, 'utf-8');
    const matches = content.match(supabaseRegex);
    
    if (matches) {
      matches.forEach(url => {
        if (!urlMap.has(url)) {
          // Extraire le nom de fichier et le chemin
          const urlObj = new URL(url);
          const pathParts = urlObj.pathname.split('/');
          const fileName = decodeURIComponent(pathParts[pathParts.length - 1]);
          
          // Déterminer le type (branding ou product)
          let cloudinaryPath;
          if (url.includes('branding')) {
            cloudinaryPath = `${CONFIG.cloudinaryFolder}/branding/${fileName.toLowerCase().replace(/\s+/g, '-')}`;
          } else {
            cloudinaryPath = `${CONFIG.cloudinaryFolder}/products/${fileName.toLowerCase().replace(/\s+/g, '-')}`;
          }
          
          urlMap.set(url, {
            originalUrl: url,
            fileName: fileName,
            cloudinaryPath: cloudinaryPath,
            cloudinaryUrl: null // Sera rempli après upload
          });
        }
      });
      
      log(`✅ ${fileName}: ${matches.length} URLs found`, 'green');
    }
  }
  
  log(`\n📊 Total: ${urlMap.size} unique Supabase Storage URLs found`, 'blue');
  return urlMap;
}

// ============================================
// ÉTAPE 2 : TÉLÉCHARGER ET UPLOADER
// ============================================

async function downloadAndUpload(url, cloudinaryPath) {
  try {
    // Télécharger depuis Supabase
    const response = await axios({
      method: 'GET',
      url: url,
      responseType: 'stream'
    });
    
    // Créer un fichier temporaire
    const tempDir = path.join(__dirname, 'temp-downloads');
    if (!existsSync(tempDir)) {
      mkdirSync(tempDir, { recursive: true });
    }
    
    const tempFile = path.join(tempDir, path.basename(cloudinaryPath));
    const writer = createWriteStream(tempFile);
    
    response.data.pipe(writer);
    
    await new Promise((resolve, reject) => {
      writer.on('finish', resolve);
      writer.on('error', reject);
    });
    
    // Uploader vers Cloudinary
    const result = await cloudinary.uploader.upload(tempFile, {
      public_id: cloudinaryPath.replace(/\.[^/.]+$/, ''), // Enlever l'extension
      folder: path.dirname(cloudinaryPath),
      overwrite: true,
      resource_type: 'image'
    });
    
    // Supprimer le fichier temporaire
    await fs.unlink(tempFile);
    
    // Générer l'URL optimisée
    const optimizedUrl = cloudinary.url(result.public_id, {
      fetch_format: 'auto',
      quality: 'auto',
      width: 800,
      crop: 'limit'
    });
    
    return optimizedUrl;
    
  } catch (error) {
    throw new Error(`Failed to process ${url}: ${error.message}`);
  }
}

async function uploadAllImages(urlMap) {
  log('\n📤 Uploading images to Cloudinary...', 'cyan');
  
  let count = 0;
  const total = urlMap.size;
  
  for (const [url, info] of urlMap.entries()) {
    count++;
    
    try {
      log(`[${count}/${total}] Uploading ${info.fileName}...`, 'yellow');
      
      const cloudinaryUrl = await downloadAndUpload(url, info.cloudinaryPath);
      info.cloudinaryUrl = cloudinaryUrl;
      
      log(`✅ [${count}/${total}] ${info.fileName} uploaded successfully`, 'green');
      
    } catch (error) {
      log(`❌ [${count}/${total}] Error: ${error.message}`, 'red');
      info.error = error.message;
    }
  }
  
  // Nettoyer le dossier temporaire
  const tempDir = path.join(__dirname, 'temp-downloads');
  if (existsSync(tempDir)) {
    await fs.rm(tempDir, { recursive: true });
  }
  
  const successCount = Array.from(urlMap.values()).filter(info => info.cloudinaryUrl).length;
  log(`\n✅ Upload complete: ${successCount}/${total} images uploaded successfully`, 'green');
  
  return urlMap;
}

// ============================================
// ÉTAPE 3 : CRÉER BACKUP
// ============================================

async function createBackup() {
  log('\n💾 Creating backup...', 'cyan');
  
  const backupPath = path.join(__dirname, CONFIG.backupFolder);
  
  if (!existsSync(backupPath)) {
    mkdirSync(backupPath, { recursive: true });
  }
  
  for (const fileName of CONFIG.filesToScan) {
    const filePath = path.join(__dirname, fileName);
    
    if (existsSync(filePath)) {
      const backupFilePath = path.join(backupPath, fileName);
      await fs.copyFile(filePath, backupFilePath);
      log(`✅ ${fileName} backed up`, 'green');
    }
  }
  
  log(`\n✅ Backup created in /${CONFIG.backupFolder}/`, 'green');
}

// ============================================
// ÉTAPE 4 : REMPLACER LES URLs
// ============================================

async function replaceUrls(urlMap) {
  log('\n🔄 Replacing URLs in files...', 'cyan');
  
  let totalReplacements = 0;
  
  for (const fileName of CONFIG.filesToScan) {
    const filePath = path.join(__dirname, fileName);
    
    if (!existsSync(filePath)) {
      continue;
    }
    
    let content = await fs.readFile(filePath, 'utf-8');
    let fileReplacements = 0;
    
    for (const [oldUrl, info] of urlMap.entries()) {
      if (info.cloudinaryUrl) {
        const regex = new RegExp(oldUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
        const matches = (content.match(regex) || []).length;
        
        if (matches > 0) {
          content = content.replace(regex, info.cloudinaryUrl);
          fileReplacements += matches;
        }
      }
    }
    
    if (fileReplacements > 0) {
      await fs.writeFile(filePath, content, 'utf-8');
      log(`✅ ${fileName}: ${fileReplacements} URLs replaced`, 'green');
      totalReplacements += fileReplacements;
    }
  }
  
  log(`\n✅ Total: ${totalReplacements} URLs replaced across all files`, 'green');
}

// ============================================
// ÉTAPE 5 : GÉNÉRER RAPPORT
// ============================================

async function generateReport(urlMap) {
  log('\n📊 Generating migration report...', 'cyan');
  
  let report = '# Migration Report - Supabase to Cloudinary\n\n';
  report += `Date: ${new Date().toISOString()}\n\n`;
  report += `## Summary\n\n`;
  
  const successful = Array.from(urlMap.values()).filter(info => info.cloudinaryUrl).length;
  const failed = urlMap.size - successful;
  
  report += `- Total images: ${urlMap.size}\n`;
  report += `- Successfully migrated: ${successful}\n`;
  report += `- Failed: ${failed}\n\n`;
  
  report += `## URL Mapping\n\n`;
  report += `| Original URL | New Cloudinary URL | Status |\n`;
  report += `|--------------|-------------------|--------|\n`;
  
  for (const [oldUrl, info] of urlMap.entries()) {
    const status = info.cloudinaryUrl ? '✅' : '❌';
    const newUrl = info.cloudinaryUrl || info.error || 'Failed';
    report += `| ${oldUrl.substring(0, 50)}... | ${newUrl.substring(0, 50)}... | ${status} |\n`;
  }
  
  const reportPath = path.join(__dirname, 'migration-report.md');
  await fs.writeFile(reportPath, report, 'utf-8');
  
  log(`✅ Report saved to migration-report.md`, 'green');
}

// ============================================
// FONCTION PRINCIPALE
// ============================================

async function main() {
  console.log('\n' + '='.repeat(60));
  log('🚀 CLOUDINARY MIGRATION SCRIPT', 'cyan');
  console.log('='.repeat(60));
  
  // Vérifier la configuration
  if (CONFIG.cloudinary.cloud_name === 'VOTRE_CLOUD_NAME') {
    log('\n❌ ERROR: Please configure your Cloudinary credentials in the script!', 'red');
    log('Edit migrate-to-cloudinary.js and replace:', 'yellow');
    log('  - VOTRE_CLOUD_NAME', 'yellow');
    log('  - VOTRE_API_KEY', 'yellow');
    log('  - VOTRE_API_SECRET', 'yellow');
    process.exit(1);
  }
  
  try {
    // Étape 1 : Scanner les fichiers
    const urlMap = await scanFiles();
    
    if (urlMap.size === 0) {
      log('\n⚠️  No Supabase Storage URLs found. Nothing to migrate.', 'yellow');
      return;
    }
    
    // Étape 2 : Créer backup
    await createBackup();
    
    // Étape 3 : Uploader vers Cloudinary
    await uploadAllImages(urlMap);
    
    // Étape 4 : Remplacer les URLs
    await replaceUrls(urlMap);
    
    // Étape 5 : Générer rapport
    await generateReport(urlMap);
    
    // Résumé final
    console.log('\n' + '='.repeat(60));
    log('✅ MIGRATION COMPLETE!', 'green');
    console.log('='.repeat(60));
    log('\n📊 Summary:', 'cyan');
    log(`   - ${urlMap.size} images processed`, 'blue');
    log(`   - ${CONFIG.filesToScan.length} files updated`, 'blue');
    log(`   - Backup created in /${CONFIG.backupFolder}/`, 'blue');
    log(`   - Report saved to migration-report.md`, 'blue');
    
    log('\n🚀 Next steps:', 'cyan');
    log('   1. Test your site locally (open index.html in browser)', 'yellow');
    log('   2. Verify all images display correctly', 'yellow');
    log('   3. Commit and push to GitHub:', 'yellow');
    log('      git add .', 'blue');
    log('      git commit -m "Migrate images to Cloudinary"', 'blue');
    log('      git push origin main', 'blue');
    log('   4. Vercel will auto-deploy your site', 'yellow');
    log('   5. Check Supabase quota (should drop to ~10%)', 'yellow');
    
  } catch (error) {
    log(`\n❌ FATAL ERROR: ${error.message}`, 'red');
    console.error(error);
    process.exit(1);
  }
}

// Lancer le script
main();

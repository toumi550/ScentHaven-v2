// Vercel Serverless Function pour supprimer des assets Cloudinary
// Fichier: api/delete-cloudinary-asset.js

const cloudinary = require('cloudinary').v2;

// Configuration Cloudinary (utilise les variables d'environnement)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

export default async function handler(req, res) {
  // Autoriser uniquement POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { public_id, resource_type = 'image' } = req.body;

    if (!public_id) {
      return res.status(400).json({ error: 'public_id is required' });
    }

    // Supprimer l'asset de Cloudinary
    const result = await cloudinary.uploader.destroy(public_id, {
      resource_type: resource_type,
      invalidate: true // Invalider le cache CDN
    });

    console.log('Cloudinary deletion result:', result);

    if (result.result === 'ok' || result.result === 'not found') {
      return res.status(200).json({ 
        success: true, 
        result: result.result,
        message: 'Asset deleted successfully'
      });
    } else {
      return res.status(400).json({ 
        success: false, 
        result: result.result,
        message: 'Failed to delete asset'
      });
    }

  } catch (error) {
    console.error('Error deleting from Cloudinary:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
}

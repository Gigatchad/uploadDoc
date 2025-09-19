// /controllers/documentController.js
const path = require('path');
const { saveDocumentMeta } = require('../models/documentModel');

// POST /documents/upload (multer a déjà mis le fichier dans req.file)
async function uploadDocumentController(req, res) {
  try {
    const { userId, documentType, year } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ error: 'Fichier manquant (champ "file")' });
    if (!userId || !documentType || !year) {
      return res.status(400).json({ error: 'Champs requis: userId, documentType, year' });
    }

    // Construire une URL publique vers le fichier (servi en statique par Express)
    const publicBase = `${req.protocol}://${req.get('host')}`;
    const fileURL = `${publicBase}/uploads/${file.filename}`;

    const meta = await saveDocumentMeta({
      userId,
      documentType,
      year,
      originalName: file.originalname,
      storedName: file.filename,
      mimeType: file.mimetype,
      size: file.size,
      filePath: path.join('uploads', file.filename),
      fileURL,
    });

    return res.status(201).json({
      message: 'Document uploadé avec succès',
      document: meta,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Erreur serveur lors de l’upload' });
  }
}

module.exports = { uploadDocumentController };

// /models/documentModel.js
const admin = require('firebase-admin');
const { db } = require('../firebase'); // votre fichier de connexion existant

// Enregistre les métadonnées d’un document dans Firestore
async function saveDocumentMeta(meta) {
  const doc = {
    userId: meta.userId,
    documentType: meta.documentType,   // ex: 'attestation', 'bulletin'
    year: meta.year,                   // ex: '2025'
    originalName: meta.originalName,   // nom d’origine
    storedName: meta.storedName,       // nom sur disque
    mimeType: meta.mimeType,
    size: meta.size,                   // en octets
    filePath: meta.filePath,           // chemin relatif (serveur)
    fileURL: meta.fileURL,             // URL publique (via static)
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  };

  const ref = await db.collection('documents').add(doc);
  return { id: ref.id, ...doc };
}

module.exports = { saveDocumentMeta };

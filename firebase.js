const firebaseAdmin = require('firebase-admin'); // Utilisation de require au lieu de import

// Initialisation de Firebase Admin SDK avec la clé de service téléchargée
const serviceAccount = require('./serviceAccountKey.json');  // Remplacez par le chemin réel vers votre fichier JSON de clé de service

// Initialiser Firebase Admin SDK
firebaseAdmin.initializeApp({
  credential: firebaseAdmin.credential.cert(serviceAccount),  // Authentification avec la clé de service
});

// Connexion réussie - Message de confirmation
console.log('Connexion à Firebase et Firestore réussie.');

// Exporter Firestore pour l'utiliser dans d'autres fichiers si nécessaire
const db = firebaseAdmin.firestore();
const auth = firebaseAdmin.auth();
module.exports = { db, auth };

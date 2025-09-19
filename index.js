require('dotenv').config(); // Charger les variables d'environnement depuis .env
const express = require('express');
require('./firebase.js');  // Importer la connexion Firebase et Firestore (cela appelle la connexion à Firebase)
const authRoutes = require('./routes/authRoutes');
const path = require('path');
const app = express();
const documentRoutes = require('./routes/documentRoutes');
// Middleware pour analyser les données JSON
app.use(express.json());

// Utilisation des routes d'authentification
app.use('/auth', authRoutes);
// Servir les fichiers uploadés (URL publique: /uploads/xxxx)
const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads';
app.use('/uploads', express.static(path.join(__dirname, UPLOAD_DIR)));

// Routes
app.use('/documents', documentRoutes);
// Utilisation du port depuis la variable d'environnement ou 3000 par défaut
const PORT = process.env.PORT || 3000;

// Démarrer le serveur sur le port spécifié dans le fichier .env
app.listen(PORT, () => {
  console.log(`Le serveur fonctionne sur le port ${PORT}`);
});

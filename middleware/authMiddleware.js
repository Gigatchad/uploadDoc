// middleware/authMiddleware.js
const { auth, db } = require('../firebase');  // Connexion Firebase

// Middleware pour vérifier si l'utilisateur est un admin
const verifyAdminRole = async (req, res, next) => {
  const idToken = req.headers.authorization?.split('Bearer ')[1];  // Récupérer le token d'authentification depuis l'en-tête

  if (!idToken) {
    return res.status(401).send({ error: 'Token manquant' });
  }

  try {
    const decodedToken = await auth.verifyIdToken(idToken);  // Vérifier le token d'authentification
    const uid = decodedToken.uid;

    // Vérifier si l'utilisateur a le rôle 'admin' dans Firestore
    const userRef = db.collection('users').doc(uid);
    const userDoc = await userRef.get();

    if (userDoc.exists && userDoc.data().role === 'admin') {
      return next();  // L'utilisateur est un admin, on continue vers la route suivante
    } else {
      return res.status(403).send({ error: 'Accès interdit. L\'utilisateur n\'est pas un admin.' });
    }
  } catch (error) {
    return res.status(401).send({ error: 'Token invalide' });
  }
};
const verifyToken = async (req, res, next) => {
  const idToken = req.headers.authorization?.split('Bearer ')[1];  // Extraire le token d'authentification

  if (!idToken) {
    return res.status(401).send({ error: 'Token manquant' });
  }

  try {
    const decodedToken = await auth.verifyIdToken(idToken);  // Vérifier le token
    req.user = decodedToken;  // Ajouter l'utilisateur au `req.user`
    next();  // L'utilisateur est authentifié, on passe à la suite
  } catch (error) {
    return res.status(401).send({ error: 'Token invalide' });
  }
};

module.exports = { verifyAdminRole ,verifyToken};

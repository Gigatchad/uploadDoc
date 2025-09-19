// models/authModel.js
const { auth, db } = require('../firebase');  // Connexion à Firebase

// Fonction pour connecter un utilisateur et vérifier son rôle
const loginAdmin = async (email, password) => {
  try {
    // Vérifier si l'email existe dans Firebase Authentication
    const userRecord = await auth.getUserByEmail(email);
    
    // Vérifier si l'utilisateur existe et est un admin
    const userRef = db.collection('users').doc(userRecord.uid);
    const userDoc = await userRef.get();

    if (userDoc.exists && userDoc.data().role === 'admin') {
      return { message: 'Connexion réussie', user: userRecord };
    } else {
      throw new Error('Accès refusé. L\'utilisateur n\'est pas un admin.');
    }
  } catch (error) {
    throw new Error('Erreur de connexion : ' + error.message);
  }
};
// Fonction pour créer un utilisateur et l'ajouter à Firestore
const createUser = async (firstName, lastName, email, password, role) => {
  try {
    // Créer un utilisateur dans Firebase Authentication
    const userRecord = await auth.createUser({
      email,
      password,
    });

    // Ajouter l'utilisateur dans Firestore avec son prénom, nom, et rôle
    const userRef = db.collection('users').doc(userRecord.uid);  // Utiliser l'UID de l'utilisateur créé
    await userRef.set({
      firstName,
      lastName,
      email,
      role,  // Assigner un rôle (admin, parent, étudiant, personnel, etc.)
      createdAt: firebaseAdmin.firestore.FieldValue.serverTimestamp(),
    });

    return { user: userRecord, message: 'Utilisateur créé avec succès' };
  } catch (error) {
    throw new Error(error.message);  // Retourne l'erreur en cas d'échec
  }
};
const loginUser = async (email, password) => {
  try {
    // Connexion avec Firebase Authentication
    const userCredential = await auth.signInWithEmailAndPassword(email, password);

    // Récupérer l'ID Token
    const idToken = await userCredential.user.getIdToken();
    
    return { user: userCredential.user, idToken };
  } catch (error) {
    throw new Error('Erreur de connexion : ' + error.message);
  }
};
module.exports = { loginAdmin , createUser , loginUser};

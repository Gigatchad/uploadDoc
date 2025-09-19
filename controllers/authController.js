// controllers/authController.js
const { loginAdmin } = require('../models/authModel');  // Import du modèle
const { createUser } = require('../models/authModel');
const { sendWelcomeEmail } = require('../utils/emailService');
// Route pour la connexion de l'admin
const loginAdminController = async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await loginAdmin(email, password);
    res.status(200).send(result);  // Répondre avec le message de connexion réussie
  } catch (error) {
    res.status(401).send({ error: error.message });  // Gérer les erreurs de connexion
  }
};
// Fonction pour créer un utilisateur
const registerUser = async (req, res) => {
  const { firstName, lastName, email, password, role } = req.body;  // Récupérer les données envoyées dans la requête

  try {
    // Créer l'utilisateur et ajouter ses infos dans Firestore
    const result = await createUser(firstName, lastName, email, password, role);
    
    // Envoi de l'email avec les informations de connexion (email et mot de passe)
    sendWelcomeEmail(email, password);

    res.status(201).send(result);  // Renvoie un message de succès
  } catch (error) {
    res.status(500).send({ error: error.message });  // Gestion des erreurs
  }
};
// Fonction pour gérer la connexion d'un utilisateur
const loginUserController = async (req, res) => {
  const { email, password } = req.body;  // Récupérer l'email et le mot de passe depuis le corps de la requête

  try {
    // Appeler la fonction pour se connecter
    const { user, idToken } = await loginUser(email, password);

    // Retourner l'ID Token et l'utilisateur dans la réponse
    return res.status(200).json({
      message: 'Connexion réussie',
      user: {
        email: user.email,
        uid: user.uid,
      },
      idToken: idToken,  // L'ID Token généré pour l'utilisateur
    });
  } catch (error) {
    console.error('Erreur de connexion :', error.message);
    return res.status(400).json({ message: 'Erreur de connexion', error: error.message });
  }
};


module.exports = { loginAdminController,registerUser ,loginUserController};

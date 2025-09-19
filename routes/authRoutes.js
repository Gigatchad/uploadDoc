// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { loginAdminController } = require('../controllers/authController');  // Import du contrôleur
const { registerUser } = require('../controllers/authController');
const { verifyAdminRole } = require('../middleware/authMiddleware'); 
const { loginUserController } = require('../controllers/authController'); 
// Route pour la connexion de l'admin
router.post('/login', loginAdminController);
router.post('/create-user',verifyAdminRole , registerUser);
router.post('/login', loginUserController);
module.exports = router;

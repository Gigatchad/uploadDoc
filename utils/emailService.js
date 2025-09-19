// /utils/emailService.js
const nodemailer = require('nodemailer');

// Configuration du transporteur pour Gmail (ou autre service de votre choix)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,  // Votre email
    pass: process.env.EMAIL_PASS,  // Votre mot de passe d'email (ou mot de passe spécifique à l'application)
  },
});

// Fonction pour envoyer l'email de bienvenue
const sendWelcomeEmail = (email, password) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,  // Votre email
    to: email,  // L'email de l'utilisateur
    subject: 'Bienvenue sur notre plateforme',
    text: `Bonjour,

Votre compte a été créé avec succès.

Voici vos informations de connexion :
- Email: ${email}
- Mot de passe: ${password}

Merci de vous connecter et d'utiliser nos services.`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log('Erreur lors de l\'envoi de l\'email :', error);
    } else {
      console.log('Email envoyé :', info.response);
    }
  });
};

module.exports = { sendWelcomeEmail };

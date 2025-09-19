// /routes/documentRoutes.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { uploadDocumentController } = require('../controllers/documentController');
// const { verifyToken } = require('../middleware/authMiddleware'); // si vous voulez protéger la route

const router = express.Router();

// Dossier uploads (configurable via .env)
const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads';
fs.mkdirSync(path.join(process.cwd(), UPLOAD_DIR), { recursive: true });

// Configuration Multer (stockage disque)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ts = Date.now();
    const ext = path.extname(file.originalname); // .pdf, .doc, .docx
    const base = path.basename(file.originalname, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, '_');
    cb(null, `${ts}_${base}${ext}`);
  },
});

// Filtre types autorisés (PDF / Word)
function fileFilter(req, file, cb) {
  const allowed = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error('Type de fichier non autorisé (PDF, DOC, DOCX uniquement)'));
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 Mo
});

// Route d’upload
// router.post('/upload', verifyToken, upload.single('file'), uploadDocumentController); // protégée
router.post('/upload', upload.single('file'), uploadDocumentController); // non protégée (pour tester)

module.exports = router;

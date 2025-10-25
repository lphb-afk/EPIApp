// index.js
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

// ✅ Connexion à la base SQLite (dans backend/database.js)
require('./backend/database');
console.log("🧠 database.js a bien été importé !");


// Port du serveur
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Servir les fichiers frontend (interfaces employé et gestionnaire)
app.use(express.static('frontend'));

// Import des routes
const demandeRoutes = require('./routes/demandeRoutes');
const epiRoutes = require('./routes/epiRoutes');

// Utilisation des routes
app.use('/api/demandes', demandeRoutes);
app.use('/api/epis', epiRoutes);

// Route test pour vérifier le serveur
app.get('/', (req, res) => {
  res.send('✅ Serveur EPI connecté à SQLite et opérationnel !');
});

// Lancement du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});




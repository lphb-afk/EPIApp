// routes/epiRoutes.js
const express = require('express');
const router = express.Router();

let epis = [
  { id: 1, nom: "Casque de sécurité", stock: 5 },
  { id: 2, nom: "Gants anti-coupure", stock: 10 },
  { id: 3, nom: "Chaussures de sécurité", stock: 8 },
];

// Obtenir tous les EPI
router.get('/', (req, res) => {
  res.json(epis);
});

// Mettre à jour le stock d'un EPI
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { stock } = req.body;

  const epi = epis.find(e => e.id === id);
  if (!epi) return res.status(404).json({ message: "EPI non trouvé" });

  epi.stock = stock;
  res.json(epi);
});


module.exports = router;

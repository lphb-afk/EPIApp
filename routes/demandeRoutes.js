const express = require('express');
const router = express.Router();

let demandes = []; // liste des demandes

// Récupérer toutes les demandes
router.get('/', (req, res) => {
  res.json(demandes);
});

// Créer une nouvelle demande
router.post('/', (req, res) => {
  const { employeId, epiId } = req.body;
  const nouvelleDemande = {
    id: demandes.length + 1,
    employeId,
    epiId,
    status: "en attente"
  };
  demandes.push(nouvelleDemande);
  res.json(nouvelleDemande);
});

module.exports = router;

const express = require('express');
const Module = require('../models/Module');
const Seance = require('../models/Seance');
const auth = require('../middleware/auth');

const router = express.Router();

function calculerHeures(heureDebut, heureFin) {
  const [debutHeure, debutMinute] = heureDebut.split(':').map(Number);
  const [finHeure, finMinute] = heureFin.split(':').map(Number);

  const debut = debutHeure * 60 + debutMinute;
  const fin = finHeure * 60 + finMinute;

  if (fin <= debut) {
    return null;
  }

  return Number(((fin - debut) / 60).toFixed(2));
}

router.post('/', auth('formateur'), async (req, res) => {
  try {
    const {
      date,
      heureDebut,
      heureFin,
      moduleId,
      objectif,
      deroulement,
      observations,
      suite,
      heures
    } = req.body;

    if (!date || !heureDebut || !heureFin || !moduleId || !objectif || !deroulement || !observations || !suite) {
      return res.status(400).json({ message: 'Tous les champs sont obligatoires.' });
    }

    const moduleDocument = await Module.findOne({
      _id: moduleId,
      actif: true,
      formateurId: req.user.id
    });

    if (!moduleDocument) {
      return res.status(404).json({ message: 'Module introuvable pour ce formateur.' });
    }

    // Le calcul est refait cote serveur pour fiabiliser les donnees en base.
    const heuresCalculees = calculerHeures(heureDebut, heureFin);

    if (heuresCalculees === null) {
      return res.status(400).json({ message: "L'heure de fin doit etre superieure a l'heure de debut." });
    }

    if (Number(heures) !== heuresCalculees) {
      return res.status(400).json({ message: 'Le total des heures est invalide.' });
    }

    const seance = await Seance.create({
      date,
      heureDebut,
      heureFin,
      moduleId: moduleDocument._id,
      moduleNom: moduleDocument.nom,
      formateurId: req.user.id,
      formateurNom: req.user.nom,
      objectif,
      deroulement,
      observations,
      suite,
      heures: heuresCalculees
    });

    return res.status(201).json(seance);
  } catch (error) {
    return res.status(500).json({ message: 'Erreur lors de la creation de la seance.' });
  }
});

router.get('/', auth('directeur'), async (req, res) => {
  try {
    const seances = await Seance.find().sort({ date: -1, heureDebut: -1, createdAt: -1 });
    return res.json(seances);
  } catch (error) {
    return res.status(500).json({ message: 'Erreur lors du chargement des seances.' });
  }
});

router.patch('/:id/valider', auth('directeur'), async (req, res) => {
  try {
    // La date de validation permet de tracer l'action du directeur.
    const seance = await Seance.findByIdAndUpdate(
      req.params.id,
      {
        valideParDirecteur: true,
        dateValidation: new Date()
      },
      { new: true }
    );

    if (!seance) {
      return res.status(404).json({ message: 'Seance introuvable.' });
    }

    return res.json(seance);
  } catch (error) {
    return res.status(500).json({ message: 'Erreur lors de la validation de la seance.' });
  }
});

module.exports = router;

const express = require('express');
const Module = require('../models/Module');
const Seance = require('../models/Seance');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/modules', auth('directeur'), async (req, res) => {
  try {
    const modules = await Module.find({ actif: true }).sort({ ordre: 1, nom: 1 }).lean();

    // L'aggregation calcule les heures deja realisees pour chaque module.
    const heuresParModule = await Seance.aggregate([
      {
        $group: {
          _id: '$moduleId',
          heuresRealisees: { $sum: '$heures' }
        }
      }
    ]);

    const mapHeures = new Map(
      heuresParModule.map((item) => [item._id.toString(), item.heuresRealisees])
    );

    const resultat = modules.map((item) => ({
      moduleId: item._id,
      nom: item.nom,
      volumeHoraire: item.volumeHoraire,
      heuresRealisees: Number((mapHeures.get(item._id.toString()) || 0).toFixed(2))
    }));

    return res.json(resultat);
  } catch (error) {
    return res.status(500).json({ message: 'Erreur lors du chargement des statistiques modules.' });
  }
});

router.get('/formateurs', auth('directeur'), async (req, res) => {
  try {
    // Les heures sont consolidees par formateur depuis les seances saisies.
    const stats = await Seance.aggregate([
      {
        $group: {
          _id: '$formateurId',
          formateurNom: { $first: '$formateurNom' },
          heuresTotales: { $sum: '$heures' }
        }
      },
      {
        $sort: { formateurNom: 1 }
      }
    ]);

    return res.json(
      stats.map((item) => ({
        formateurId: item._id,
        formateurNom: item.formateurNom,
        heuresTotales: Number(item.heuresTotales.toFixed(2))
      }))
    );
  } catch (error) {
    return res.status(500).json({ message: 'Erreur lors du chargement des statistiques formateurs.' });
  }
});

module.exports = router;

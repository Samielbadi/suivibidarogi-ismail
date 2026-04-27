const express = require('express');
const mongoose = require('mongoose');
const Module = require('../models/Module');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth(), async (req, res) => {
  try {
    const filter = { actif: true };

    // Un formateur ne consulte que ses modules, le directeur voit tous les modules actifs.
    if (req.user.role === 'formateur') {
      filter.formateurId = new mongoose.Types.ObjectId(req.user.id);
    }

    const modules = await Module.find(filter).sort({ ordre: 1, nom: 1 });
    return res.json(modules);
  } catch (error) {
    return res.status(500).json({ message: 'Erreur lors du chargement des modules.' });
  }
});

router.get('/miens', auth('formateur'), async (req, res) => {
  try {
    const modules = await Module.find({
      actif: true,
      formateurId: req.user.id
    }).sort({ ordre: 1, nom: 1 });

    return res.json(modules);
  } catch (error) {
    return res.status(500).json({ message: 'Erreur lors du chargement des modules du formateur.' });
  }
});

module.exports = router;

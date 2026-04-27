const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe requis.' });
    }

    const user = await User.findOne({ email: email.toLowerCase(), actif: true });

    if (!user) {
      return res.status(401).json({ message: 'Identifiants invalides.' });
    }

    const passwordOk = await bcrypt.compare(password, user.password);

    if (!passwordOk) {
      return res.status(401).json({ message: 'Identifiants invalides.' });
    }

    // Le JWT transporte les informations minimales necessaires au frontend.
    const token = jwt.sign(
      { id: user._id.toString(), nom: user.nom, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '12h' }
    );

    return res.json({
      token,
      user: {
        nom: user.nom,
        role: user.role
      }
    });
  } catch (error) {
    return res.status(500).json({ message: 'Erreur serveur lors de la connexion.' });
  }
});

module.exports = router;

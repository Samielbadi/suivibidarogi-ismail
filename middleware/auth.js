const jwt = require('jsonwebtoken');

function auth(requiredRole) {
  return (req, res, next) => {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Token manquant.' });
    }

    const token = header.split(' ')[1];

    try {
      // Le token contient l'identite utile pour les routes protegees.
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = {
        id: decoded.id,
        nom: decoded.nom,
        role: decoded.role
      };

      if (requiredRole && req.user.role !== requiredRole) {
        return res.status(403).json({ message: 'Acces refuse.' });
      }

      next();
    } catch (error) {
      return res.status(401).json({ message: 'Token invalide.' });
    }
  };
}

module.exports = auth;

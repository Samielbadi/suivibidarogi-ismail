const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

const authRoutes = require('./routes/auth');
const moduleRoutes = require('./routes/modules');
const seanceRoutes = require('./routes/seances');
const statsRoutes = require('./routes/stats');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Configuration generale de l'API et du dossier statique.
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth', authRoutes);
app.use('/api/modules', moduleRoutes);
app.use('/api/seances', seanceRoutes);
app.use('/api/stats', statsRoutes);

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

async function startServer() {
  try {
    // La connexion MongoDB est etablie avant d'exposer le serveur HTTP.
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connexion MongoDB reussie');

    app.listen(port, () => {
      console.log(`Serveur demarre sur http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Erreur de demarrage :', error.message);
    process.exit(1);
  }
}

startServer();

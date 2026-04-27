const mongoose = require('mongoose');

const seanceSchema = new mongoose.Schema(
  {
    date: {
      type: String,
      required: true
    },
    heureDebut: {
      type: String,
      required: true
    },
    heureFin: {
      type: String,
      required: true
    },
    moduleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Module',
      required: true
    },
    moduleNom: {
      type: String,
      required: true,
      trim: true
    },
    formateurId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    formateurNom: {
      type: String,
      required: true,
      trim: true
    },
    objectif: {
      type: String,
      required: true,
      trim: true
    },
    deroulement: {
      type: String,
      required: true,
      trim: true
    },
    observations: {
      type: String,
      required: true,
      trim: true
    },
    suite: {
      type: String,
      required: true,
      trim: true
    },
    heures: {
      type: Number,
      required: true
    },
    valideParDirecteur: {
      type: Boolean,
      default: false
    },
    dateValidation: {
      type: Date,
      default: null
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    versionKey: false,
    collection: 'seances'
  }
);

module.exports = mongoose.model('Seance', seanceSchema);

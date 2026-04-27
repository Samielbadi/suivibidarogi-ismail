const mongoose = require('mongoose');

const moduleSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: true,
      trim: true
    },
    volumeHoraire: {
      type: Number,
      required: true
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
    ordre: {
      type: Number,
      required: true
    },
    actif: {
      type: Boolean,
      default: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    versionKey: false,
    collection: 'modules'
  }
);

module.exports = mongoose.model('Module', moduleSchema);

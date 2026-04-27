const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const User = require('./models/User');
const Module = require('./models/Module');
const Seance = require('./models/Seance');

dotenv.config();

function calculerHeures(heureDebut, heureFin) {
  const [debutHeure, debutMinute] = heureDebut.split(':').map(Number);
  const [finHeure, finMinute] = heureFin.split(':').map(Number);
  const debut = debutHeure * 60 + debutMinute;
  const fin = finHeure * 60 + finMinute;
  return Number(((fin - debut) / 60).toFixed(2));
}

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connexion MongoDB reussie pour le seed');

    // On repart d'une base propre pour obtenir un jeu de donnees deterministe.
    await Promise.all([
      User.deleteMany({}),
      Module.deleteMany({}),
      Seance.deleteMany({})
    ]);

    const hashedDir = await bcrypt.hash('dir123', 10);
    const hashedTrainer = await bcrypt.hash('1234', 10);

    const users = await User.insertMany([
      {
        nom: 'Directeur Principal',
        email: 'directeur@test.com',
        password: hashedDir,
        role: 'directeur'
      },
      {
        nom: 'El Khomsi Tarik',
        email: 'tarik@test.com',
        password: hashedTrainer,
        role: 'formateur'
      },
      {
        nom: 'Alaoui Ismaili Soumaya',
        email: 'soumaya@test.com',
        password: hashedTrainer,
        role: 'formateur'
      }
    ]);

    const tarik = users.find((item) => item.email === 'tarik@test.com');
    const soumaya = users.find((item) => item.email === 'soumaya@test.com');

    const modules = await Module.insertMany([
      {
        nom: 'Production orale',
        volumeHoraire: 50,
        formateurId: tarik._id,
        formateurNom: 'El Khomsi Tarik',
        ordre: 1
      },
      {
        nom: 'Compréhension écrite',
        volumeHoraire: 30,
        formateurId: tarik._id,
        formateurNom: 'El Khomsi Tarik',
        ordre: 2
      },
      {
        nom: 'Grammaire appliquée',
        volumeHoraire: 40,
        formateurId: soumaya._id,
        formateurNom: 'Alaoui Ismaili Soumaya',
        ordre: 3
      }
    ]);

    const productionOrale = modules.find((item) => item.nom === 'Production orale');
    const comprehensionEcrite = modules.find((item) => item.nom === 'Compréhension écrite');
    const grammaireAppliquee = modules.find((item) => item.nom === 'Grammaire appliquée');

    await Seance.insertMany([
      {
        date: '2026-04-10',
        heureDebut: '09:00',
        heureFin: '11:00',
        moduleId: productionOrale._id,
        moduleNom: productionOrale.nom,
        formateurId: tarik._id,
        formateurNom: tarik.nom,
        objectif: "Travailler la prise de parole en continu.",
        deroulement: "Jeux de role, lecture expressive et mise en situation.",
        observations: "Groupe engage avec besoin de reformulation sur certaines consignes.",
        suite: "Prevoir une simulation d'entretien la semaine suivante.",
        heures: calculerHeures('09:00', '11:00'),
        valideParDirecteur: true,
        dateValidation: new Date('2026-04-11T09:00:00Z')
      },
      {
        date: '2026-04-12',
        heureDebut: '14:00',
        heureFin: '16:30',
        moduleId: productionOrale._id,
        moduleNom: productionOrale.nom,
        formateurId: tarik._id,
        formateurNom: tarik.nom,
        objectif: "Developper l'aisance dans les presentations orales.",
        deroulement: 'Travail en binomes puis passage individuel.',
        observations: 'Progression visible sur la structuration des idees.',
        suite: 'Consolider la gestion du temps de parole.',
        heures: calculerHeures('14:00', '16:30')
      },
      {
        date: '2026-04-15',
        heureDebut: '08:30',
        heureFin: '10:30',
        moduleId: comprehensionEcrite._id,
        moduleNom: comprehensionEcrite.nom,
        formateurId: tarik._id,
        formateurNom: tarik.nom,
        objectif: 'Identifier les idees principales dans un texte argumentatif.',
        deroulement: 'Lecture guidee, reperage lexical puis mise en commun.',
        observations: 'Des difficultes subsistent sur le vocabulaire abstrait.',
        suite: 'Ajouter un travail de lexique en debut de prochaine seance.',
        heures: calculerHeures('08:30', '10:30')
      },
      {
        date: '2026-04-16',
        heureDebut: '13:00',
        heureFin: '15:00',
        moduleId: grammaireAppliquee._id,
        moduleNom: grammaireAppliquee.nom,
        formateurId: soumaya._id,
        formateurNom: soumaya.nom,
        objectif: "Renforcer l'accord sujet verbe dans des productions ecrites.",
        deroulement: 'Rappel de regles, exercices progressifs et correction collective.',
        observations: 'Les apprenants reussissent mieux avec exemples contextualises.',
        suite: 'Prevoir une dictee corrigee en autonomie.',
        heures: calculerHeures('13:00', '15:00'),
        valideParDirecteur: true,
        dateValidation: new Date('2026-04-17T08:00:00Z')
      },
      {
        date: '2026-04-18',
        heureDebut: '10:00',
        heureFin: '12:30',
        moduleId: grammaireAppliquee._id,
        moduleNom: grammaireAppliquee.nom,
        formateurId: soumaya._id,
        formateurNom: soumaya.nom,
        objectif: 'Appliquer correctement les temps du recit.',
        deroulement: 'Analyse de textes puis transformation de phrases.',
        observations: 'Bon niveau de participation, besoin de repetition sur imparfait et passe simple.',
        suite: 'Poursuivre avec une production ecrite guidee.',
        heures: calculerHeures('10:00', '12:30')
      },
      {
        date: '2026-04-21',
        heureDebut: '15:00',
        heureFin: '17:00',
        moduleId: grammaireAppliquee._id,
        moduleNom: grammaireAppliquee.nom,
        formateurId: soumaya._id,
        formateurNom: soumaya.nom,
        objectif: 'Fixer les automatismes sur les expansions du nom.',
        deroulement: 'Exercices d identification et redaction de courtes descriptions.',
        observations: 'Les acquis sont stables sur les adjectifs qualificatifs.',
        suite: 'Introduire les relatives dans la prochaine progression.',
        heures: calculerHeures('15:00', '17:00')
      }
    ]);

    console.log('Jeu de donnees insere avec succes');
  } catch (error) {
    console.error('Erreur pendant le seed :', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seed();

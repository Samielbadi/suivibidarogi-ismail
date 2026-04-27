# Suivi pédagogique

Application web simple de suivi pédagogique pour un centre de formation, avec un espace formateur et un tableau de bord directeur.

## Stack

- Node.js
- Express
- MongoDB
- Mongoose
- HTML / CSS / JavaScript vanilla
- Chart.js via CDN

## Installation

1. Installer les dependances :

```bash
npm install
```

2. Creer un fichier `.env` a partir de `.env.example` et renseigner vos variables :

```env
MONGODB_URI=mongodb://127.0.0.1:27017/suivi-pedagogique
JWT_SECRET=changez_ce_secret
PORT=3000
```

3. Inserer les donnees de test :

```bash
node seed.js
```

4. Lancer le serveur :

```bash
node server.js
```

5. Ouvrir l'application dans le navigateur :

```text
http://localhost:3000
```

## Comptes de test

- Directeur : `directeur@test.com` / `dir123`
- Formateur : `tarik@test.com` / `1234`
- Formateur : `soumaya@test.com` / `1234`

## Fonctionnalites

- Connexion avec JWT
- Redirection automatique selon le role
- Saisie de seance par le formateur
- Chargement des modules du formateur connecte
- Validation des seances par le directeur
- Statistiques globales par module et par formateur

## Structure

- [server.js](/c:/Users/Sukehiro/Desktop/demosuivi/server.js)
- [models/User.js](/c:/Users/Sukehiro/Desktop/demosuivi/models/User.js)
- [models/Module.js](/c:/Users/Sukehiro/Desktop/demosuivi/models/Module.js)
- [models/Seance.js](/c:/Users/Sukehiro/Desktop/demosuivi/models/Seance.js)
- [routes/auth.js](/c:/Users/Sukehiro/Desktop/demosuivi/routes/auth.js)
- [routes/modules.js](/c:/Users/Sukehiro/Desktop/demosuivi/routes/modules.js)
- [routes/seances.js](/c:/Users/Sukehiro/Desktop/demosuivi/routes/seances.js)
- [routes/stats.js](/c:/Users/Sukehiro/Desktop/demosuivi/routes/stats.js)
- [middleware/auth.js](/c:/Users/Sukehiro/Desktop/demosuivi/middleware/auth.js)
- [public/index.html](/c:/Users/Sukehiro/Desktop/demosuivi/public/index.html)
- [seed.js](/c:/Users/Sukehiro/Desktop/demosuivi/seed.js)

## Notes

- Toutes les routes sauf `/api/auth/login` sont protegees par JWT.
- Les heures de seance sont calculees cote client puis verifiees cote serveur.
- Les champs denormalises `moduleNom` et `formateurNom` sont enregistres dans les seances pour simplifier l'affichage.

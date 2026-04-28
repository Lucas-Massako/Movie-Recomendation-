<p align="center">
  <a href="[http://nestjs.com/](http://nestjs.com/)" target="blank"><img src="[https://nestjs.com/img/logo-small.svg](https://nestjs.com/img/logo-small.svg)" width="120" alt="Nest Logo" /></a>
</p>

# 🎬 Movie Recommendation API — NestJS

Ce projet est une API Backend développée avec **NestJS** dans le cadre du module **E3 DAD**. Elle propose un système de recommandation de films intelligent en croisant les préférences des utilisateurs, leurs notes personnelles et les données mondiales de l'API **The Movie Database (TMDB)**.

---

## 🛠️ Stack Technique

- **Framework** : [NestJS](https://nestjs.com/) (Architecture modulaire)
- **ORM** : [Prisma](https://www.prisma.io/)
- **Base de données** : SQLite (Léger et portable)
- **Client HTTP** : Axios (pour les appels TMDB)
- **Tests** : Jest (Unitaires et Intégration)

---

## 🚀 Fonctionnalités principales

1.  **Gestion des Utilisateurs** : Création de profils cinéphiles avec stockage des genres préférés (Action, Sci-Fi, etc.).
2.  **Recherche TMDB** : Interface avec l'API externe pour rechercher des films et consulter les synopsis/affiches en français.
3.  **Système de Notation** : Possibilité de noter des films (1 à 5 étoiles) avec gestion intelligente des doublons (Upsert).
4.  **Moteur de Recommandation** : Algorithme personnalisé qui filtre les films déjà vus et suggère des titres basés sur les goûts de l'utilisateur.

---

## ⚙️ Installation et Configuration

### 1. Installer les dépendances
À la racine du projet, lancez :
```bash
npm install
``` 

2. Configurer les variables d'environnement
Créez un fichier .env à la racine du projet.
> ⚠️ **Note pour le correcteur :** J'ai bien conscience qu'on ne donne jamais de clé API en public, mais je me permets de vous la mettre ci-dessous pour des facilités de correction.

Copiez ce contenu dans votre fichier .env :
```
DATABASE_URL="file:./dev.db"
TMDB_API_KEY="7e9b77e971ec42c40b1ce8d010503a8f"
``` 
3. Initialiser la base de données
Appliquez le schéma Prisma à la base SQLite locale :
```bash
npx prisma migrate dev --name init
```
🏃 Lancement de l'application
Démarrez le serveur en mode développement :
```bash 
npm run start:dev
```
L'API sera accessible sur : http://localhost:3000

🧪 Tests
Pour lancer la suite de tests automatisés (Unitaires / Mocks) et vérifier la stabilité de l'architecture :
```Bash 
npm run test 
npm run test:e2e
``` 
📖 Guide des Endpoints (API REST)
Module : Users
POST /users : Créer un utilisateur (Corps JSON : email, password, preferredGenres)

GET /users : Liste complète des utilisateurs

GET /users/:id : Détails d'un utilisateur et historique de ses notes

Module : Movies (Passerelle TMDB)
GET /movies/search?query=nomdufilm : Chercher une liste de films correspondants

GET /movies/:id : Obtenir la fiche détaillée technique d'un film précis

Module : Recommendations
POST /recommendations/rate : Enregistrer la note d'un utilisateur pour un film (Corps JSON : userId, movieId, rating)

GET /recommendations/user/:userId : Obtenir 5 recommandations personnalisées basées sur l'algorithme de croisement.

🖥️ Auteur
Lucas Massako — E3 DAD ESTIAM PARIS

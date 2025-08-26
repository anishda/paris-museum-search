# 🎨 Paris Musées Artworks Search

## 🇬🇧 English

### 📖 Description

This project is a simple web application that allows you to search for artworks (paintings, sculptures, etc.) using the **Paris Musées GraphQL API**.
It provides a search interface where users can type keywords (e.g., "Picasso", "cat") and retrieve artworks from the Paris Musées collections.

### 🚀 Features

* Search artworks by title or keyword.
* Display artwork information (title, reference, etc.).
* Lightweight Node.js backend to handle API requests securely.

### ⚙️ Installation & Usage

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/paris-musees-search.git
   cd paris-musees-search
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Create a `.env` file with your **API token**:

   ```
   PARISMUSEES_API_KEY=your_token_here
   ```
4. Start the Node.js server:

   ```bash
   node server.ts
   ```
5. Open `test.html` in your browser to use the search interface.

### 🛡️ Security Recommendation

⚠️ **Do not push your API token to GitHub.** Always store it in `.env` and add `.env` to `.gitignore`.

---

## 🇫🇷 Français

### 📖 Description

Ce projet est une application web simple qui permet de rechercher des œuvres d’art (peintures, sculptures, etc.) grâce à l’**API GraphQL de Paris Musées**.
Il fournit une interface de recherche où l’utilisateur peut saisir des mots-clés (ex: "Picasso", "chat") et obtenir des œuvres issues des collections des musées de Paris.

### 🚀 Fonctionnalités

* Recherche d’œuvres par titre ou mot-clé.
* Affichage des informations principales (titre, référence, etc.).
* Backend Node.js léger pour sécuriser les requêtes à l’API.

### ⚙️ Installation & Utilisation

1. Cloner le dépôt :

   ```bash
   git clone https://github.com/your-username/paris-musees-search.git
   cd paris-musees-search
   ```
2. Installer les dépendances :

   ```bash
   npm install
   ```
3. Créer un fichier `.env` avec votre **token API** :

   ```
   PARISMUSEES_API_KEY=votre_token_ici
   ```
4. Lancer le serveur Node.js :

   ```bash
   node server.ts
   ```
5. Ouvrir `test.html` dans votre navigateur pour utiliser l’interface de recherche.

### 🛡️ Recommandation Sécurité

⚠️ **Ne poussez jamais votre token API sur GitHub.** Conservez-le dans `.env` et ajoutez `.env` à `.gitignore`.
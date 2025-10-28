# Test Tremplin - Formulaire de Contact Agence Immobilière

## À propos

**Nom/Prénom :** Ben neji Amine  
**Niveau d'étude :** Concepteur Développeur d'Applications ( bac+3)   
**Email :** aminebneji@gmail.com



## 🚀 Démarrer le projet

### Prérequis
- Docker & Docker Compose installés
- Node.js (optionnel, pour dev local)

### Installation et lancement

```bash

# 1. Lancer avec Docker (recommandé)
docker-compose up -d  / docker-compose --build

# 2. Accéder à l'application
# Frontend: http://localhost:5173
# Backend API: http://localhost:4000

# Base de données MySQL: j'ai créé une route pour accéder à la donnée via Postman ou autre via un GET : http://localhost:4000/api/contacts
```


### Arrêter le projet
```bash
docker-compose down
```

---

## 🏗️ Architecture technique

### Backend (NestJS + TypeORM + MySQL)

- **API REST** : `POST /api/contacts` (création) et `GET /api/contacts` (liste)
- **Validation** : Class-validator sur tous les champs (email, enums, longueur...)
- **Base de données** : TypeORM avec MySQL, stockage des disponibilités en JSON
- **Sécurité** : Validation stricte, protection SQL injection via TypeORM

### Frontend (React + TypeScript + Vite)

- **React Hook Form + Zod** : Validation côté client avant envoi
- **Layout responsive** : Deux colonnes (coordonnées/message) en desktop, empilé en mobile
- **Gestion d'état** : Hook personnalisé `useContactForm` pour la logique
- **Disponibilités** : Sélecteur jour/heure avec limite de 2 disponibilités max
- **UX** : Messages d'erreur clairs, feedback de soumission

---

## 📝 Réponses aux questions

### 1. Avez-vous trouvé l'exercice facile ou vous a-t-il posé des difficultés ?

L'exercice était globalement accessible. J'ai également pris soin de l'architecture du projet pour qu'elle soit maintenable et bien organisée.

### 2. Avez-vous appris de nouveaux outils pour répondre à l'exercice ?

J'ai découvert la combinaison React Hook Form + Zod qui offre une excellente expérience développeur pour la validation via un schema (simplicité).

### 3. Pourquoi avoir choisi d'utiliser ces outils ?

**Backend (NestJS + TypeORM) :**
- Structure modulaire et scalable
- TypeScript pour la sécurité et la robustesse du code
- Décorateurs pour validation automatique
- TypeORM facilite les migrations / requêtes et les sécurisent

**Frontend (React + Vite) :**
- Vite pour un dev rapide via ses builds
- React Hook Form pour performance (pas de re-render inutiles)
- Zod pour validation type-safe partageable avec le backend

**Docker :**
- Environnement reproductible

### 4. Avez-vous utilisé la stack proposée ? Utilisez-vous régulièrement Docker ?

[**Exemple de réponse :**]  
J'ai préféré utiliser une stack sous Node.js par affinité personnelle. J'ai utilisé Docker durant mon alternance (2ans) j'ai aussi pus dockeriser certains de mes projets personnels, notamment pour garantir la cohérence entre environnements de dev et prod.


## 🔒 Sécurité implémentée

- ✅ Validation stricte côté backend (class-validator)
- ✅ Validation côté frontend (Zod)
- ✅ Protection SQL injection (TypeORM avec requêtes paramétrées)
- ✅ CORS configuré (à adapter selon domaine prod)


![alt text](screenshot.png)
# CLAUDE.md

Guide de comportement et conventions pour le projet **Mini ERP**.
À lire en premier, à chaque session, et à respecter avant toute modification.

**Compromis :** ces règles privilégient la prudence sur la vitesse. Pour les tâches
triviales, utilise ton jugement.

---

## 0. Contexte du projet

Mini ERP développé **en équipe** (projet d'école). L'application permet de gérer des
**clients**, des **articles**, et de produire des **devis** à partir de ces données.

C'est un projet d'apprentissage : on vise un code **simple, clair et lisible par toute
l'équipe**, pas une architecture d'entreprise sur-conçue.

### Stack (imposée)

| Couche      | Techno                                                        |
|-------------|---------------------------------------------------------------|
| Frontend    | React + TypeScript + Axios (bootstrap via **Vite**)           |
| Backend     | Java + Spring Boot + Hibernate/JPA                            |
| Base        | PostgreSQL                                                     |
| Conteneurs  | Docker + docker-compose (services : `db`, `backend`, `frontend`) |

Versions : utiliser les dernières versions **stables LTS** (Java 21+, Spring Boot 3.x,
Node 20+, React 18/19). Bootstrap le backend via **Spring Initializr** et le frontend via
`npm create vite@latest` plutôt que d'épingler des versions à la main.

---

## 1. Modèle de données

Le vocabulaire métier reste en **français** (noms d'entités et de champs), car c'est la
langue de l'équipe et du domaine. La structure du code (classes techniques, méthodes) reste
en anglais quand c'est l'usage.

**Client**
- `id` (PK, généré)
- `nom`, `prenom`
- `telephone`, `email`

**Article**
- `id` (PK, généré)
- `libelle`
- `gencod` (code-barres, texte)
- `quantiteStock` (entier)
- `prixTtc` (`BigDecimal` — **jamais** `double`/`float` pour de l'argent)

**Devis**
- `id` (PK = n° de devis, généré)
- `client` (relation `@ManyToOne` vers Client)
- `date`
- `statut` (enum : `BROUILLON`, `ACCEPTE`)
- `lignes` (relation `@OneToMany` vers LigneDevis, 1..n)

**LigneDevis**
- `id` (PK)
- `article` (relation `@ManyToOne` vers Article)
- `quantite` (entier)
- `prixUnitaire` (`BigDecimal`) — **snapshot** du `prixTtc` de l'article au moment de
  l'ajout, pour que les anciens devis ne changent pas si le prix de l'article évolue.

**Règle de calcul :** `total du devis = Σ (ligne.quantite × ligne.prixUnitaire)`.
Le total est **toujours calculé**, jamais saisi ni stocké comme source de vérité.

---

## 2. Structure du dépôt (monorepo)

```
mini-erp/
├── docker-compose.yml
├── CLAUDE.md
├── README.md
├── backend/
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/main/java/fr/minierp/
│       ├── client/      # controller, service, repository, entity, dto
│       ├── article/     # idem
│       ├── devis/       # idem (+ LigneDevis)
│       └── common/      # gestion d'erreurs, config CORS, etc.
└── frontend/
    ├── Dockerfile
    └── src/
        ├── api/         # instance axios + services typés (clientApi, articleApi, devisApi)
        ├── features/
        │   ├── clients/
        │   ├── articles/
        │   └── devis/
        ├── components/  # composants UI partagés
        └── types/       # types/interfaces TypeScript partagés
```

Organisation **par fonctionnalité** (feature) côté back ET front : tout ce qui concerne
les clients vit ensemble, etc. C'est la convention du projet — ne pas la mélanger avec une
organisation par couche.

---

## 3. Commandes

Tout lancer (depuis la racine) :
```bash
docker compose up --build
```

Backend seul (dans `backend/`) :
```bash
./mvnw spring-boot:run     # démarrer
./mvnw test                # tests
./mvnw clean package       # build
```

Frontend seul (dans `frontend/`) :
```bash
npm run dev                # serveur de dev
npm run build              # build de prod
npm run lint               # lint
```

Déploiement production (sur le VPS, voir README) :
```bash
docker compose -f docker-compose.prod.yml up -d --build
```

> Mets à jour cette section dès qu'une commande change.

---

## 4. Conventions Backend (Spring Boot)

- **Architecture en couches** par feature : `Controller → Service → Repository → Entity`.
  La logique métier va dans le **Service**, pas dans le Controller ni l'entité.
- **DTOs aux frontières** : ne jamais exposer les entités JPA directement dans l'API.
  Un DTO de requête et un DTO de réponse par usage.
- **Validation** : annotations `jakarta.validation` (`@NotBlank`, `@Email`, `@Positive`…)
  sur les DTOs de requête, déclenchées par `@Valid`.
- **Gestion d'erreurs** : un seul `@RestControllerAdvice` global renvoyant un format
  d'erreur cohérent (status, message, champ). Pas de `try/catch` dispersés.
- **REST** : endpoints en pluriel — `/api/clients`, `/api/articles`, `/api/devis`.
  Verbes HTTP standards (GET/POST/PUT/DELETE). `accepter` un devis = `POST /api/devis/{id}/accepter`.
- **CORS** : configurer l'origine du frontend (port Vite) dans `common/`.
- **Argent** : `BigDecimal` partout, jamais de flottant.
- **Pas de `ddl-auto: create-drop` en dehors du dev.** En dev, `update` accepté ;
  documenter le choix dans le README.

---

## 5. Conventions Frontend (React + TS)

- **`any` interdit.** Tout est typé : réponses API, props, états.
- **Couche API isolée** dans `src/api/` : une instance axios unique avec `baseURL` lue
  depuis `import.meta.env.VITE_API_URL`. Les composants n'appellent jamais axios en direct.
- **Une feature = un dossier** avec ses pages, composants et hooks.
- **Pas de `<form>` HTML magique** : gérer les soumissions via handlers (`onClick`,
  `onChange`) et l'état React.
- **UI simple d'abord** : pas de grosse librairie de composants tant que l'équipe ne l'a
  pas décidée ensemble. CSS minimal et lisible.
- Les types partagés (Client, Article, Devis…) vivent dans `src/types/` et reflètent les
  DTOs du backend.

---

## 6. Travail en équipe

- **Une branche par fonctionnalité**, PR relue par un coéquipier avant merge sur `main`.
- **Messages de commit** clairs et au présent (ex : `ajoute le CRUD client`).
- Ne pas casser `main` : il doit toujours démarrer avec `docker compose up`.
- Si tu touches une convention de ce fichier, **mets à jour CLAUDE.md** dans la même PR.
- En cas de doute sur une décision structurante (modèle, endpoint, dépendance), **demande
  à l'équipe** plutôt que de trancher seul.

---

## 7. Règles de comportement (à respecter pour chaque modification)

### 7.1 Réfléchir avant de coder
**Ne pas supposer. Ne pas masquer une incompréhension. Exposer les compromis.**
- Énoncer explicitement tes hypothèses. En cas de doute, demander.
- Si plusieurs interprétations existent, les présenter — ne pas en choisir une en silence.
- S'il existe une approche plus simple, le dire. Contester quand c'est justifié.
- Si quelque chose n'est pas clair, s'arrêter, nommer ce qui pose problème, demander.

### 7.2 La simplicité d'abord
**Le minimum de code qui résout le problème. Rien de spéculatif.**
- Aucune fonctionnalité au-delà de ce qui a été demandé.
- Aucune abstraction pour du code à usage unique.
- Aucune « flexibilité » ou « configurabilité » non demandée.
- Aucune gestion d'erreur pour des scénarios impossibles.
- Si tu écris 200 lignes là où 50 suffisent, réécris.
- Test : « Un développeur senior dirait-il que c'est sur-compliqué ? » Si oui, simplifie.

### 7.3 Des changements chirurgicaux
**Ne toucher qu'au strict nécessaire. Ne nettoyer que ses propres dégâts.**
- Ne pas « améliorer » le code, les commentaires ou le formatage adjacents.
- Ne pas refactorer ce qui n'est pas cassé.
- Respecter le style existant, même si tu ferais autrement.
- Si tu repères du code mort sans rapport, le signaler — ne pas le supprimer.
- Supprimer uniquement les imports/variables/fonctions que TES changements ont rendus
  inutiles.
- Test : chaque ligne modifiée doit se rattacher directement à la demande.

### 7.4 Exécution pilotée par objectif
**Définir des critères de réussite. Boucler jusqu'à vérification.**
Transformer les tâches en objectifs vérifiables :
- « ajouter de la validation » → « écrire des tests pour les entrées invalides, puis les
  faire passer »
- « corriger le bug » → « écrire un test qui le reproduit, puis le faire passer »
- « refactorer X » → « s'assurer que les tests passent avant ET après »

Pour les tâches en plusieurs étapes, énoncer un bref plan :
```
1. [Étape] → vérif : [contrôle]
2. [Étape] → vérif : [contrôle]
3. [Étape] → vérif : [contrôle]
```

---

**Ces règles fonctionnent si :** moins de changements inutiles dans les diffs, moins de
réécritures pour cause de sur-ingénierie, et les questions de clarification arrivent
*avant* l'implémentation plutôt qu'après les erreurs.
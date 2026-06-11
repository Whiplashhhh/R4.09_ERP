# R4.09_ERP
— Mini ERP

Application de gestion : **clients**, **articles** et **devis** (projet d'équipe, IUT BUT2, R4.09).

Stack : React + TypeScript (Vite) · Spring Boot + JPA · PostgreSQL · Docker Compose.

## Démarrer

Depuis la racine :

```bash
docker compose up --build
```

| Service  | URL                              |
|----------|----------------------------------|
| Frontend | http://localhost:5173            |
| Backend  | http://localhost:8081/api        |
| Santé    | http://localhost:8081/api/health |
| Base     | PostgreSQL sur `localhost:5433`  |

### Ports

Les ports hôte du backend (**8081**) et de la base (**5433**) ne sont pas les valeurs
par défaut (8080 / 5432) afin d'éviter les conflits avec d'autres services. Les ports
*internes* aux conteneurs restent standards (8080 / 5432). Pour changer, éditer
`docker-compose.yml` (et `VITE_API_URL` si on change le port backend).

## Base de données

En développement, le schéma est géré par Hibernate avec `ddl-auto: update`
(pratique pour itérer). À ne pas utiliser en production.

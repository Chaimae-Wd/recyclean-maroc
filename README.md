# RecyClean Maroc ♻️

RecyClean Maroc est un **prototype académique front-end** d'une plateforme numérique dédiée au recyclage au Maroc. Le concept combine localisation des points de collecte, suivi de l'impact environnemental et système de récompenses appelé **RecyCoins**.

> Les adresses, statistiques, récompenses et activités affichées sont des données de démonstration. Le projet ne représente pas encore une entreprise ni un service commercial opérationnel.

## Aperçu

Ajoutez une capture de la page d'accueil dans `assets/screenshots/homepage.png`, puis remplacez cette ligne par :


![Aperçu de RecyClean Maroc](assets/screenshots/homepage.png)


## Fonctionnalités

- interface moderne et responsive ;
- navigation mobile accessible ;
- carte interactive avec Leaflet et OpenStreetMap ;
- points de collecte fictifs dans quatre villes marocaines ;
- présentation du programme RecyCoins ;
- tableau de bord utilisateur de démonstration ;
- compteur animé d'indicateurs ;
- formulaire avec validation côté navigateur ;
- optimisation SEO de base et métadonnées Open Graph ;
- respect de plusieurs bonnes pratiques d'accessibilité.

## Technologies

- HTML5 ;
- CSS3 ;
- JavaScript ES6 ;
- Leaflet 1.9.4 ;
- OpenStreetMap ;
- GitHub Pages pour le déploiement statique.

## Structure

```text
recyclean-maroc/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── icons/
│   ├── images/
│   └── screenshots/
├── docs/
├── README.md
├── LICENSE
└── .gitignore
```

## Lancer le projet localement

### Option 1 — VS Code Live Server

1. Ouvrir le dossier dans VS Code.
2. Installer l'extension **Live Server**.
3. Faire un clic droit sur `index.html`.
4. Cliquer sur **Open with Live Server**.

### Option 2 — Python

```bash
python -m http.server 5500
```

Puis ouvrir `http://localhost:5500`.

## Limites actuelles

- aucune base de données ;
- aucune authentification ;
- aucune transmission réelle du formulaire ;
- données et statistiques simulées ;
- points de collecte fictifs.

## Feuille de route

- [ ] ajouter une API et une base de données PostgreSQL ;
- [ ] créer l'inscription et l'authentification ;
- [ ] intégrer un vrai annuaire de points de collecte ;
- [ ] créer un espace administrateur ;
- [ ] ajouter des statistiques issues de données réelles ;
- [ ] transformer le prototype en application React ou Next.js ;
- [ ] mettre en place des tests automatisés.

## Contexte académique

Projet développé à l'École Nationale des Sciences Appliquées de Khouribga.

### Équipe

- **Aya El Ghait** — Stratégie et développement durable
- **Chaimae El Widadi** — Conception et développement web
- **Imane Sbai** — Organisation et gestion opérationnelle

## Développement web

**Chaimae El Widadi**  
Engineering Student — Data Engineering, Cloud, AI & Information Systems

## Licence

Ce projet est distribué sous licence MIT. Consultez le fichier `LICENSE`.

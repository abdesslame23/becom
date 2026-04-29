# BECOM Groupe – Site Vitrine React

Site vitrine officiel de BECOM Groupe, agence de communication 360° basée à Casablanca.

## Structure du projet

```
becom/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              ← Point d'entrée
    ├── App.jsx               ← Composant racine
    ├── index.css             ← Reset CSS global
    ├── constants/
    │   └── colors.js         ← Palette de couleurs BECOM
    ├── data/
    │   └── events.js         ← Données des 10 événements
    ├── hooks/
    │   └── useScrollSpy.js   ← Hook pour la navbar active
    ├── utils/
    │   └── scrollTo.js       ← Utilitaire scroll smooth
    └── components/
        ├── Navbar.jsx        ← Barre de navigation fixe
        ├── Hero.jsx          ← Section d'accueil
        ├── About.jsx         ← Section "Qui sommes-nous"
        ├── Events.jsx        ← Grille des événements
        ├── EventCard.jsx     ← Carte individuelle d'événement
        ├── Contact.jsx       ← Section contact
        ├── SectionHeader.jsx ← En-tête de section réutilisable
        └── Footer.jsx        ← Pied de page
```

## Installation & lancement

```bash
# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build pour la production
npm run build
```

Le site sera accessible sur http://localhost:3000

## Intégration avec Laravel

Pour connecter ce frontend React à une API Laravel :

1. Configurer CORS dans Laravel (`config/cors.php`)
2. Créer les routes API dans `routes/api.php`
3. Remplacer les données statiques dans `src/data/events.js` par des appels `fetch` ou `axios`

Exemple de remplacement dans `Events.jsx` :
```js
const [events, setEvents] = useState([]);

useEffect(() => {
  fetch("http://localhost:8000/api/events")
    .then(res => res.json())
    .then(data => setEvents(data));
}, []);
```

## Couleurs de la charte BECOM

| Variable   | Hex       | Usage                    |
|------------|-----------|--------------------------|
| yellow     | `#D4E329` | Titres, accents, CTA     |
| teal       | `#2ABFAA` | Liens, bordures, icônes  |
| dark       | `#0f1a1a` | Fond principal           |
| darkCard   | `#152020` | Fond des cartes          |
| grayText   | `#a0b0b0` | Texte secondaire         |

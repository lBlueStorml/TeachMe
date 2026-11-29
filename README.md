# TeachMe

Appli personnelle pour apprendre l'**espagnol** et l'**anglais** quand on est francophone, pensée pour les personnes dyslexiques : tout passe par l'écrit, rien par l'oreille.

**Ouvrir l'appli :** https://lbluestorml.github.io/teachme/

## Installer sur iPhone

1. Ouvrir le lien ci-dessus dans **Safari**.
2. Toucher le bouton **Partager** (le carré avec une flèche).
3. Choisir **Sur l'écran d'accueil**, puis **Ajouter**.

Une fois ouverte une première fois, l'appli marche **sans réseau**. Les progrès restent sur le téléphone (une sauvegarde en fichier est possible dans les réglages).

## Ce qu'il y a dedans

- Séances quotidiennes avec répétition espacée : 6 types d'exercices écrits.
- 26 thèmes de voyage par langue, environ 1 250 cartes chacun.
- Règles de grammaire courtes avec quiz : 46 en espagnol, 42 en anglais.
- Conjugaison : 97 verbes espagnols, 134 verbes anglais.
- Guide de survie avec mode « Montrer » (la personne peut écrire sa réponse au doigt).
- Dictionnaire français, espagnol, anglais : 2 800 mots et expressions, avec la prononciation.
- Faux amis, cartes personnelles, statistiques, réglages de lecture (police, taille, espacement, couleur de fond).

## Pour modifier

Pas d'outil à installer : c'est du HTML, CSS et JavaScript. Après chaque modification, lancer

```
python3 tools/build-sw.py
```

pour mettre à jour la liste des fichiers gardés hors ligne, puis publier sur la branche `main`.

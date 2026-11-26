# Selah Infinity Challenge

Tracker de défi personnel : objectifs quotidiens et hebdomadaires notés (fait / moyennement / pas fait), score du jour, séries, calendrier, récompenses et bilan à partager sur WhatsApp.

**Application en ligne :** https://mireillembonda-coder.github.io/selah-infinity-challenge/

## Fonctionnement

- Une seule page, `index.html` (React chargé depuis cdnjs, aucune compilation).
- Les données de chaque personne restent dans **son** navigateur (`localStorage`), rien n'est envoyé à un serveur.
- Lien pré-rempli possible : `?preset=<configuration JSON encodée en base64>`.

## Mise en ligne

Chaque modification poussée sur `main` est publiée automatiquement par GitHub Actions (`.github/workflows/pages.yml`).

Réglage à faire une seule fois : **Settings → Pages → Source : GitHub Actions**.

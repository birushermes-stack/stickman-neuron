---
name: stickman-neuron
description: >
  Crée des vidéos verticales 9:16 (1080x1920) style @neuronvisuals :
  stickmen blancs lumineux et métaphores animales sur fond noir, script
  en 5 actes (métaphore → concept → équation → application → morale),
  sous-titres majuscules avec mots rouges, rendu MP4 final avec
  musique et bruitages. À utiliser quand l'utilisateur demande une
  vidéo courte de psychologie, habitude ou comportement humain racontée
  par une métaphore visuelle (serpent/scie, cheval/chauve-souris...).
---

# Stickman Neuron — Vidéos de métaphores psychologiques

Tu produis la vidéo TOI-MÊME avec le dossier `studio/` (rendu canvas
+ ffmpeg). N'utilise JAMAIS un générateur de vidéos IA externe.
Ne modifie pas le moteur `studio.html` sauf si une scène manque.

## ÉTAPE 0 — Préparation
1. Lis ce fichier en entier.
2. Dans `studio/` : `npm install` puis
   `npx playwright-core install chromium-headless-shell`.
3. Vérifie qu'ffmpeg est disponible (`ffmpeg -version`).
4. Test rapide : `node render.js plan-exemple.json` → doit produire
   `out.mp4`. Si ça échoue, corrige l'environnement avant de continuer.

## ÉTAPE 1 — Questions (une seule fois, puis attends)
Pose ces questions et attends la réponse :
- **Thème** (ex : rancune, comparaison, perfectionnisme, rumination)
- **Durée** cible (45s / 60s / 90s)
- **Langue** des sous-titres (FR ou EN)
- **Voix off** : fichier audio fourni, texte à synthétiser, ou aucun ?


## ÉTAPE 2 — 10 titres + métaphores
1. Propose **10 titres** accrocheurs (format "THE X EFFECT" ou question).
2. Pour le thème choisi, propose **5 métaphores possibles** (animaux/objets/situations) qui illustrent le comportement nuisible.
3. L'utilisateur choisit **1 titre + 2 métaphores** (ou en demande d'autres).
4. Les métaphores doivent respecter :
   - Montrer "petit problème + grosse réaction = vrai dégât"
   - Être visuelles et simples (pas de dialogue)
   - Permettre une progression émotionnelle (calme → rouge → mort/effondrement)
   - Rester dans le style stickman (glow blanc, fond noir, rouge = danger)

## ÉTAPE 3 — Script
Écris le script en respectant `references/script-rules.md` :
- 5 actes : métaphore animale/objet (2 scènes différentes minimum),
  révélation du concept, équation visuelle, application humaine
  (stickman + téléphone/conflit), morale + CTA "SEND THIS TO SOMEONE
  WHO NEEDS IT".
- Phrases de 3 à 5 mots, MAJUSCULES, marque les mots forts ainsi :
  `{{ROUGE|MOT}}`.
- Présente le script scène par scène, puis demande validation.

## ÉTAPE 3.5 — Création des scènes custom

Si une métaphore n'existe pas dans les types prédéfinis, crée un type `custom` :

```json
{
  "type": "custom",
  "description": "Description visuelle de la métaphore",
  "beats": ["beat1", "beat2", "beat3"],
  "emotion_progression": ["calm", "annoyed", "angry", "rage", "dead"],
  "red_progression": "comment le rouge apparaît (ex: d'abord les yeux, puis le corps, puis le fond)"
}

## ÉTAPE 4 — Storyboard (plan.json)
Après validation, écris `studio/plan.json` selon ce schéma :

```json
{
  "meta": { "title": "...", "fps": 30, "duration": 60 },
  "audio": { "voice": "vo.mp3", "music": "music.mp3" },
  "scenes": [
    { "start": 0, "duration": 3, "type": "snake_saw", "beat": "slide",
      "text": ["A SNAKE", "SLID ACROSS A {{ROUGE|SAW}}"],
      "ui": { "heartbeat": true } }
  ]
}
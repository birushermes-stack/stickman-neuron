**# Banque de métaphores — Patterns \& Génération**



**## 🧠 LOGIQUE DES MÉTAPHORES NEURONVISUALS**



**Une métaphore doit montrer : \*\*petit problème + grosse réaction = vrai dégât\*\***



**### Patterns de base (à combiner)**



**| Pattern | Structure | Exemple |**

**|---------|-----------|---------|**

**| \*\*Auto-destruction\*\* | L'objet se blesse en attaquant ce qui l'a blessé | Serpent mord la scie |**

**| \*\*Escalade\*\* | La réaction aggrave le problème initial | Cheval panique, s'épuise |**

**| \*\*Poids invisible\*\* | Porter quelque chose qui draine l'énergie | Sac de pierres, charbon ardent |**

**| \*\*Miroir\*\* | Ce qu'on fait aux autres nous revient | Boire du poison |**

**| \*\*Temps perdu\*\* | Ruminer vole du temps | Horloge qui accélère |**



**### Règles de création**



**Pour un thème donné, l'IA doit :**

**1. Identifier le \*\*comportement nuisible\*\* (ex : rumination, perfectionnisme)**

**2. Trouver un \*\*objet/animal\*\* qui illustre ce comportement**

**3. Montrer comment la \*\*réaction\*\* (pas le problème) cause le dégât**

**4. Rester \*\*visuel et simple\*\* (pas de dialogue, juste l'action)**



**### Exemples par thème**



**\*\*Rumination / Rancune\*\***

**- 🐍 Serpent qui mord la scie qui l'a coupé**

**- 🦂 Scorpion qui se pique lui-même de rage**

**- 🔥 Personne qui tient un charbon ardent pour le lancer**

**- 🍷 Personne qui boit du poison en attendant que l'autre meure**



**\*\*Perfectionnisme\*\***

**- 🎨 Sculpteur qui détruit sa statue à chaque tiny flaw**

**- 📝 Écrivain qui déchire chaque page, finit avec rien**

**- 🏗️ Architecte qui recommence les plans 100 fois**



**\*\*Comparaison sociale\*\***

**- 🏃 Coureur qui regarde les autres au lieu de la ligne d'arrivée**

**- 📏 Personne qui se mesure avec une règle qui rétrécit**

**- 🪞 Miroir qui montre toujours quelqu'un de mieux**



**\*\*Procrastination\*\***

**- ⏰ Horloge qui accélère pendant que la personne dort**

**- 🎮 Personne qui joue pendant que sa maison brûle**

**- 📚 Livres qui s'empilent et deviennent un mur**



**\*\*Colère / Réaction disproportionnée\*\***

**- 💣 Bombe qu'on fait exploser pour une égratignure**

**- 🌊 Tsunami pour une goutte de pluie**

**- 🐴 Cheval qui s'effondre pour une piqûre de moustique**



**\*\*Anxiété\*\***

**- 🕷️ Toile d'araignée qui grandit autour de la personne**

**- 🌫️ Brouillard qui s'épaissit à chaque pensée**

**- ⚖️ Balance qui penche toujours vers le pire**



**### Génération dynamique**



**Quand l'utilisateur donne un thème, l'IA doit :**

**1. \*\*Lister 3-5 métaphores possibles\*\* (animaux, objets, situations)**

**2. \*\*Choisir les 2 plus fortes\*\* (visuelles + émotionnelles)**

**3. \*\*Les adapter\*\* au style stickman (simple, glow, noir/rouge)**

**4. \*\*Vérifier\*\* : est-ce que la métaphore montre "réaction > problème" ?**



**### Types de scènes disponibles (à étendre)**



**| Type | Usage | Paramètres |**

**|------|-------|------------|**

**| `snake\_saw` | Auto-destruction | beat: slide/cut/angry/bite/wrap/dead |**

**| `horse\_bat` | Escalade | beat: bite/panic/run/collapse |**

**| `stickman` | Application humaine | emotion, props |**

**| `duel` | Conflit | escalation |**

**| `equation` | Formule visuelle | — |**

**| `battery` | Drain d'énergie | labels |**

**| `comment` | Agression verbale | text |**

**| `timer` | Temps perdu | duration |**

**| `title` | Révélation concept | title |**

**| `cta` | Partage | — |**

**| `black` | Transition | — |**

**| `custom` | \*\*Nouvelle métaphore\*\* | description, beats |**



**Pour une \*\*nouvelle métaphore\*\*, l'IA décrit :**

**- L'objet/animal principal**

**- L'action de base (slide, bite, run, carry, hold...)**

**- Les beats (étapes de l'histoire)**

**- Comment le rouge apparaît (progression émotionnelle)**



**Exemple de custom :**

**```json**

**{**

&#x20; **"type": "custom",**

&#x20; **"description": "Un scorpion qui se pique lui-même",**

&#x20; **"beats": \["stand", "angry", "sting\_self", "collapse"],**

&#x20; **"emotion\_progression": \["calm", "annoyed", "rage", "dead"]**

**}**


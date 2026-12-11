# Ma Cave : installation sur l'iPhone

## 1. Mettre l'app en ligne (une seule fois, 5 min)
1. Sur GitHub, crée un dépôt public, par exemple `ma-cave`.
2. « Add file › Upload files » : glisse **tout le contenu de ce dossier**, y compris les dossiers `bgr` et `bouteilles`.
3. Settings › Pages › Source : « Deploy from a branch », branche `main`, dossier `/ (root)` › Save.
4. Une minute plus tard, l'app est à l'adresse `https://TON-PSEUDO.github.io/ma-cave/`.

## 2. L'installer sur son iPhone
- **Safari** : ouvrir l'adresse › bouton Partager › « Sur l'écran d'accueil » › Ajouter.
- **Chrome** (iOS 16.4 ou plus récent) : ouvrir l'adresse › bouton Partager (en haut à droite) › « Ajouter à l'écran d'accueil ».
L'icône « Ma Cave » apparaît comme une vraie app : plein écran, sans barre d'adresse.
Fais toutes les étapes suivantes **dans l'app installée** (elle a sa propre mémoire, séparée du navigateur).

## 3. L'IA (gratuite) : reconnaissance des bouteilles
L'app utilise **Gemini de Google**, qui a une offre gratuite largement suffisante pour une cave.
1. Va sur **aistudio.google.com** avec ton compte Google › « Get API key » › « Create API key ».
   Aucune carte bancaire n'est demandée. La clé commence par `AIza…`.
2. Envoie-la à ton père par SMS ou WhatsApp, dans un message à part.
3. Lui : appui long sur le message › Copier › il ouvre l'app **depuis l'icône** › roue dentée › **« Coller la clé »**.
- Bon à savoir : avec l'offre gratuite, Google peut utiliser les photos envoyées pour améliorer ses services (ici, des étiquettes de vin).
- Le détourage des bouteilles se fait sur le téléphone, gratuitement : le tout premier télécharge environ 55 Mo (en Wi-Fi de préférence).
- Sans clé, l'app marche quand même : il tape le nom, et l'onglet « Le repas » utilise vos accords de l'Excel.
- Ne mets jamais la clé dans les fichiers GitHub : elle serait publique. Si elle circule, supprime-la sur aistudio.google.com et crées-en une autre.
- (Une clé Claude `sk-ant-…` marche aussi, mais elle est payante.)

## 4. Sa cave
Sa cave (72 vins, environ 400 bouteilles d'après l'Excel) est déjà dans l'app, avec une bouteille dessinée pour chaque vin
et les accords de l'onglet « Accords par plat ». Les lignes marquées « ? » dans l'Excel s'affichent avec un encadré « À vérifier ».
Les 5 effervescents sans quantité sont mis à 1 bouteille : à corriger avec + / − dans l'app.
Quand il photographie une bouteille et que l'app reconnaît un vin déjà en cave (même nom, domaine et année), elle ajoute les bouteilles à ce vin et sa vraie photo détourée remplace le dessin.

## 5. Sauvegarde
Réglages › « Sauvegarder ma cave » de temps en temps (AirDrop, mail ou Fichiers) : la cave n'existe que sur son téléphone.

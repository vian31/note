# Note

Bloc-notes synchronisé entre appareils (façon Framapad), en PWA, pensé pour préparer des prompts
sur un PC et les coller dans Claude sur le téléphone (ou l'inverse) : texte, listes, code et
captures d'écran. Aucune authentification : un lien secret donne accès au bloc-notes.

<https://vian31.github.io/note/> — « Ajouter à l'écran d'accueil » pour l'installer.

**Version actuelle : v1.5.8** (dans le titre de la page et en tête de ⚙ Réglages). L'appli se met à jour
d'elle-même : quand une version plus récente est publiée, elle se recharge en arrière-plan ou au
retour sur l'appli (si rien n'attend d'être envoyé), sinon un message propose « Recharger ».
⚙ Réglages › **Charger la dernière version** force la mise à jour (caches de l'appli et des pièces
jointes vidés ; les notes non envoyées sont gardées).

GitHub Pages ne sert que des fichiers statiques : la synchronisation passe par une
**Firebase Realtime Database** (gratuite), interrogée directement en REST, sans SDK.

## Utilisation

- **Notes**, jusqu'à 10, dans la barre latérale **☰** (à gauche, rangée à côté de la note sur PC) :
  **+ Nouvelle note**, **×** pour fermer (Annuler pendant 5 s), poignée ⋮⋮ pour réordonner, rangées
  en **groupes** de couleur si on le souhaite (voir « Nouveautés v1.5.7 » plus bas). Ordre et groupes
  synchronisés entre appareils.
- **Champ Titre** en haut de la note (voir plus bas) ; sans titre, c'est la 1re ligne de la note.
- **Barre du bas** : `Aa` (mise en forme, repliable) `•` `1.` `</>` `📎` `<> Insérer` (balise ou modèle),
  puis actions Effacer Copier Coller (deux rangées sur téléphone, une seule à gauche/droite sur PC) ;
  en haut : 📎 panneau des pièces jointes, ⚙ réglages et point d'état. Sur PC, colonne centrée.
- **Listes** : `- ` et `1. ` (texte brut Markdown, que Claude comprend). Deux niveaux au plus :
  1er appui sur `1.` → `1.`, 2e → `a)`, 3e → plus de liste (idem `•` → `-`, `•`, rien).
  Entrée continue la liste (numéro suivant) ; Entrée sur un élément vide en sort ; Tab / Maj+Tab
  décalent ; Retour arrière juste après la puce remonte d'un niveau. Insérer ou décaler un élément
  renumérote les suivants. Les lignes commençant par `* `, `+ `, `• `, `– `, `1) `, `a) ` sont
  aussi reconnues.
- **Correcteur orthographique** du navigateur (français), sauf dans les blocs de code.
- **Code** : bouton `</>` (balises ``` autour de la sélection ou de la ligne ; dans un bloc, les
  retire) et détection automatique au collage. Affiché plus petit, en police à chasse fixe et en
  couleur ; pas de listes automatiques dans le code ; Tab insère 2 espaces, Entrée garde le retrait.
- **Balise** (bouton `<> Insérer`) : entoure la sélection (ou la ligne) de `<nom>…</nom>` : un nom à taper ou une
  suggestion (document, exemple, contexte, log, email). Sert à délimiter un texte collé (document,
  log, e-mail…) pour qu'il ne soit pas confondu avec vos consignes. Une ligne vide est ajoutée après
  la balise fermante pour enchaîner. Dans une balise, le bouton propose aussi de la retirer.
  Les balises s'affichent en violet.
- **Modèle** (bouton `<> Insérer`) : insère un squelette de prompt avec des titres `##` (Prompt complet : Contexte, Tâche,
  Contraintes, Format de réponse attendu ; Texte à traiter ; Avec exemple). Les titres et balises
  **laissés vides ne sont pas copiés** (Copier indique « n parties vides ignorées »).
- **Blocs longs repliés** : un bloc `<nom>…</nom>` ou ``` … ``` d'au moins **30 lignes ou
  3000 caractères** s'affiche en vignette (`📄 log · 342 lignes · 22 Ko`, avec un aperçu), comme
  les longs collages dans Claude ; toucher pour déplier, « ▴ replier » pour refermer. Le texte reste
  entier dans la note (synchro, Copier). Coller dans une balise existante replie cette balise ;
  un long collage hors balise demande un nom (`log` ou `document` proposé selon le contenu ;
  « Sans balise » colle tel quel) ; un long code est entouré de ``` et replié. Un bloc qui
  dépasse le seuil pendant qu'on tape dedans reste déplié.
- **Pièces jointes 📎** : un seul bouton pour les images (galerie, appareil photo), les fichiers
  texte et les archives ; aussi par glisser-déposer, ou Ctrl+V d'une capture (Win+Maj+S) ou d'un
  fichier copié dans l'explorateur. Synchronisées sur tous les appareils, 10 images et 10 fichiers
  au plus par onglet.
  - **Images** : vignettes dans le panneau 📎 ; toucher une vignette : agrandir, copier, télécharger, supprimer.
  - **Fichiers texte** (code, `.txt`, `.json`, `.html`, `.js`, `.md`, `.csv`, `.svg`…, 25 Mo au plus) :
    carte 📄 (partagés en `nom.txt` quand le téléphone refuse leur type, ex. `.json` sur Android) ; s'ils font moins de 10 000 caractères, leur contenu est **inclus dans Copier**, après la
    note, dans `<document nom="…">…</document>` ; au-delà, ils voyagent en fichier (Partager, Partager
    tout, ou Télécharger puis le joindre dans Claude), car le champ de message de Claude coupe les
    collages vers 20 000 caractères. Compressés (gzip) dans Firebase.
  - **Long texte collé** (10 000 caractères ou plus) : devient un fichier `code.txt`, `log.txt` ou
    `texte.txt` au lieu d'entrer dans la note ; « Dans la note » (6 s) le remet dans la note. Toucher la carte : Télécharger, Partager (téléphone), Copier le
    contenu, Insérer dans la note (si la note reste sous 1 million de caractères), Supprimer.
  - **Tout autre fichier** (PDF, archives, documents, tableurs, audio, vidéo…, 25 Mo au plus) :
    icône selon le type (📕 🗜 📝 📊 📽 🎵 🎬 📦), progression de l'envoi ; téléchargés seulement quand
    on les ouvre sur les autres appareils (sauf les PDF). Toucher la carte : **Ouvrir** (PDF, audio,
    vidéo), Télécharger, Partager (si le téléphone l'accepte : sur Android, pas les zip ni les
    documents Office), Supprimer. Non inclus dans Copier (le message le signale) ; sur téléphone,
    **Partager tout** envoie aussi les PDF. Pour un gros fichier, Partager ou Télécharger évite les
    collages coupés par le presse-papiers.
- **Copier** : indique les lignes et la taille copiées ; texte nettoyé (sans éléments de liste vides ni espaces en fin de ligne ; le code est
  laissé tel quel). Avec des images, en plusieurs fois, car Claude ne prend qu'un contenu à la fois
  dans le presse-papiers : le texte, puis le bouton devient `🖼 1/2`, `🖼 2/2`… et chaque appui
  copie l'image suivante. Sur téléphone, **Partager tout** envoie texte et images d'un coup vers
  l'appli Claude (Claude Code n'apparaît pas dans le partage : utiliser Une par une).
- **Coller** : texte au curseur, images ajoutées à l'onglet.
- **Effacer** : texte, images et fichiers de l'onglet, sur tous les appareils. Un appui demande confirmation,
  un **double appui** efface tout de suite ; dans les deux cas, **Annuler** (5 s) rend tout.
- **Croix** sur chaque vignette ou carte : supprime l'image ou le fichier tout de suite (Annuler pendant 5 s).
- **Fenêtres** : Annuler en rouge juste avant OK (bleu).
- **Chiffrement, toujours actif** (AES-GCM 256 bits) : notes, noms d'onglets et pièces jointes (contenu,
  nom, vignette) sont chiffrés avec une clé tirée du lien secret ; seul l'ordre des onglets reste en
  clair. Rien à activer : tout appareil qui a le lien lit tout.
- **Nouveau lien secret** (⚙ Réglages) : tout est déplacé vers un nouveau lien, rechiffré et vérifié ;
  l'ancien lien ne mène plus qu'à un message « ce bloc-notes a déménagé ». À ouvrir ensuite sur
  chacun de ses appareils.
- **Réglages ⚙** : version, place occupée (estimation), thème (auto, clair, sombre), lien secret, nouveau lien secret, **Exporter tout (.zip)** (copie de sécurité : un dossier par note, `01 - Titre/`, avec la note en `.md` et ses pièces jointes ; ne modifie rien), charger la dernière version, **Supprimer images et fichiers**
  (tous, texte conservé), **Tout effacer** (notes, noms, images et fichiers du bloc-notes).

Un texte collé n'est jamais interprété (les lignes `* `, `- `, `1.` d'un code collé restent
intactes), y compris avec les claviers qui envoient un collage ligne par ligne.

## Mise en route (une seule fois)

1. Sur <https://console.firebase.google.com>, créer un projet (Analytics inutile).
2. Menu **Build › Realtime Database › Créer une base de données** (région Europe, mode verrouillé).
3. Onglet **Règles** : coller le contenu de `database.rules.json`, puis **Publier**.
4. Copier l'URL de la base (ex. `https://mon-projet-default-rtdb.europe-west1.firebasedatabase.app`)
   dans `config.js`.
5. Sur GitHub : **Settings › Pages › Deploy from a branch** → branche `main`, dossier `/ (root)`.

## Lien secret

Au premier lancement, l'appli propose de créer un bloc-notes : une clé aléatoire est générée
et placée dans l'adresse (`…/note/#clé`). ⚙ Réglages affiche ce lien, à ouvrir sur les autres
appareils (ou à coller dans la fenêtre d'accueil).

La clé ne quitte jamais l'appareil (la partie d'une adresse après `#` n'est pas envoyée au serveur).
Firebase ne voit que deux empreintes SHA-256 de la clé, différentes : l'une sert d'emplacement des
données (`notes/<empreinte>/…`), l'autre de clé de chiffrement. Sans le lien, impossible de trouver
les notes (les règles Firebase interdisent de lister la base) ni de les lire.

**Migration v1.4** : au premier lancement de la v1.4, les données de l'ancienne adresse (la clé en
clair) sont copiées à la nouvelle, chiffrées, relues et vérifiées, puis effacées de l'ancienne
(seulement si elles n'ont pas changé entre-temps). En cas de doute, rien n'est effacé et l'appli
réessaie au lancement suivant ; une note écrite pendant ce temps par un appareil pas encore à jour
est reprise dans un onglet « (récup.) ».

⚠️ Toute personne qui possède le lien peut lire et modifier les notes : ne le partagez pas.

## Synchronisation

- Flux en direct Firebase pour l'onglet affiché, plus une lecture toutes les 2 s (certains proxys
  d'entreprise retiennent le flux). Les événements du flux ne servent que de signal : le contenu
  est toujours relu auprès du serveur. Les relectures utilisent `If-None-Match` (« 304 inchangé »).
- Envois conditionnels (ETag) : un appareil ne peut pas écraser une version qu'il n'a pas vue.
  En cas d'écritures simultanées, les modifications sont fusionnées si elles touchent des
  endroits différents ; sinon la version locale l'emporte.
- Le texte non envoyé est conservé sur l'appareil (hors ligne, fermeture) et envoyé dès que possible.
- Pièces jointes : découpées en morceaux de texte dans Firebase (même domaine et même format que
  les notes : passe les proxys) ; après un échec, morceaux deux fois plus petits. Images réduites à
  1568 px en WebP (~50–120 Ko) ; fichiers texte tels quels ; archives en base64. Un petit index par
  onglet (vignettes, noms, tailles) est synchronisé ; les contenus sont téléchargés une fois puis
  gardés sur l'appareil (les archives seulement à l'ouverture).

## Technique

- **Éditeur** : [CodeMirror 6](https://codemirror.net) (licence MIT, voir
  `lib/LICENSE-codemirror.txt`), empaqueté dans `lib/codemirror-2.js` et servi par le même site
  (rien à autoriser sur un proxy). Ctrl+Z ne défait jamais une modification venue d'un autre
  appareil ; historique par onglet.
- **Règles Firebase** (`database.rules.json`) : notes `notes/<clé>/{1…10}`, noms `n1…`, index
  des pièces jointes `i1…`, ordre des onglets `ordre`, groupes d'onglets `groupes` (chiffrés) ; contenus des pièces jointes
  `images/<clé>/<id>/<morceau>`. Sur un bloc-notes entier, seule la
  suppression est autorisée.
- **Page de test** : <https://vian31.github.io/note/test.html>, même code avec ses données rangées
  à part (`t1…`, `tn1…`, `ti1…`), pour essayer une nouveauté sans toucher aux vraies notes.

## Nouveautés v1.5.7 : notes à gauche sur PC, groupes de notes

- **Sur PC, les notes sont dans la barre latérale de gauche**, comme sur téléphone ; la barre d'onglets
  du haut est supprimée, il ne reste que **☰** à gauche du titre de la note : rangée à côté de la note, sans voile, ouverte par défaut ; **☰** ou **×** la masque ou la
  rouvre (choix mémorisé sur l'appareil). Choisir ou créer une note ne la ferme pas. Sur un très grand
  écran, le panneau 📎 peut rester ouvert à droite en même temps.

**Groupes de notes**, comme les groupes d'onglets d'un navigateur (règles Firebase à jour nécessaires :
clés `groupes` et `tgroupes` de `database.rules.json` ; sinon les groupes restent sur l'appareil et un
message le signale) :

- **Créer** : bouton **⋯** d'une note de la barre latérale (v1.5.8), ou clic droit (PC) / appui long (téléphone) sur la note → **＋ Nouveau groupe** (nom facultatif, couleur choisie automatiquement).
  Le même menu ajoute la note à un groupe existant, la déplace vers un autre, ou la retire du groupe.
- Dans la barre latérale, un **en-tête de couleur** et un trait de couleur devant ses notes. Toucher l'en-tête **replie** le groupe (ses notes cachées, leur nombre affiché ;
  la note affichée reste visible) ou le déplie. Replié ou non : propre à chaque appareil.
- **Menu du groupe** (⋯ de l'en-tête, clic droit ou appui long) : nom,
  9 couleurs, replier, **＋ Nouvelle note dans le groupe**, **Dissocier** (les notes restent),
  **Fermer le groupe** (ferme ses notes ; Annuler pendant 5 s rend notes et groupe).
- **Glisser** une note (poignée ⋮⋮) entre deux notes d'un groupe, ou juste sous son en-tête, l'y fait entrer ;
  la glisser hors du groupe l'en fait sortir. Les notes d'un groupe restent côte à côte.
- Synchronisés (envois conditionnels, rejoués en cas de conflit) et **chiffrés** comme les noms ;
  suivent un « Nouveau lien secret ». Fermer une note la retire de son groupe (Annuler l'y remet).

## Nouveautés v1.5 (jusqu'à v1.5.6)

- **Nouveau look** : couleurs plus franches (bleu vif, rouge, vert), coins arrondis, ombres légères ;
  thèmes clair et sombre.
- **Champ Titre** en haut de la note : son contenu est le nom de la note (synchronisé, chiffré) ; vide,
  la première ligne sert de titre (affichée en pâle). Entrée passe au texte. Une nouvelle note commence
  par son titre.
- **Barre latérale des notes** (téléphone, bouton ☰ en haut à gauche, avec le nombre de notes) : titres
  en entier sur deux lignes, début de la note et nombre de pièces jointes, **+ Nouvelle note**, × pour
  fermer (Annuler pendant 5 s), poignée ⋮⋮ pour déplacer (sans appui long), ⬇ pour exporter la note
  (en `.md`, ou en `.zip` avec ses pièces jointes ; sur PC : 🗜 Archive .zip du panneau 📎). Sur PC aussi depuis la v1.5.7.
- **Panneau des pièces jointes** (bouton 📎 en haut à droite, avec leur nombre ; gris animé pendant un
  envoi, rouge en cas d'échec) : remplace la bande de vignettes sous la note. Chaque pièce : aperçu,
  nom, taille, ⬇ Télécharger, × Supprimer ; toucher pour l'ouvrir (comme avant). Sur un très grand
  écran (≥ 1280 px), le panneau se range à droite de la note.
  - **⬇ Un par un** : chaque pièce est téléchargée l'une après l'autre (le navigateur peut demander
    d'autoriser plusieurs téléchargements).
  - **🗜 Archive .zip** : une seule archive avec la note (`<titre>.md`) et toutes ses pièces jointes
    (images en `image-1.webp`…). Les fichiers déjà compressés (images, PDF, archives, Office) sont
    rangés tels quels, le texte est compressé.
  - **Renommer** : toucher le nom d'une pièce (une fois envoyée) le rend modifiable ; enregistré tout
    seul (1 s après la dernière frappe, Entrée, ou en quittant le champ ; Échap annule), sur tous les
    appareils. Le nom sans l'extension est sélectionné ; un PDF, une archive… gardent leur extension ;
    une image prend son nom au téléchargement (`Capture écran.webp`). Toucher la vignette ou la taille
    ouvre la pièce.
  - La visionneuse d'image a aussi un bouton **Télécharger**.
- **v1.5.6, images à copier** : Copier attend (10 s au plus) les images pas encore téléchargées ; un
  téléchargement raté est retenté (3 essais par morceau, puis toutes les 20 s). Corrige un blocage :
  après « Charger la dernière version », si l'appli était aussi ouverte ailleurs sur l'appareil, le
  cache des pièces jointes restait bloqué et les images ne se téléchargeaient plus.
- **Mise en forme** (bouton **Aa**, menu repliable, état mémorisé) : **G** gras `**…**`, *I* italique
  `*…*`, ~~S~~ barré `~~…~~`, code dans la ligne `` `…` `` autour de la sélection, ou du mot au curseur
  (un second appui retire les signes) ; **H** titre `## ` (encore : `### `, puis rien) ; **❝** citation
  `> `. Raccourcis Ctrl+B et Ctrl+I. Au clavier, les titres se règlent comme les listes : **Tab** passe
  au niveau suivant (`##` → `###` → `####`), **Maj+Tab** remonte (pas au-dessus de `##`) ; sur une
  ligne vide juste sous un titre, Tab crée un sous-titre (`## Contexte`, Entrée, Tab → `### `) ;
  Entrée sur un titre vide le retire ; Retour arrière juste après `### ` remonte d'un niveau. Comme dans WhatsApp, le texte est mis en forme et les signes
  restent visibles en pâle ; c'est du Markdown, que Claude comprend tel quel (copié sans changement).
- **Couleurs des titres** : titre (`#`, `##`) en bleu, sous-titre (`###`) en orange, niveaux suivants en gris.
- **Majuscule automatique** : partout après le `## ` d'un titre ; sur PC (où le navigateur n'en met
  pas), aussi en début de ligne (après une puce, un numéro ou `> `), après `. ! ?` suivis d'une espace
  (sauf abréviations : etc., ex., cf., M.…) et à la première lettre du champ Titre. Jamais dans le
  code ni dans un texte collé. Ctrl+Z juste après la majuscule la retire.
- **Insérer** (`<> Insérer`) : réunit les anciens boutons Balise et Modèle dans une seule fenêtre
  (balise suggérée ou tapée, retirer la balise, ou modèle de prompt).


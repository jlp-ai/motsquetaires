# Relecture orthographique : marine, mythologie grecque, La Fontaine, et points douteux du groupe D

Branche `relecture-themes` (issue de `integration-themes`). Date : 28/11/2026.

## Limites

- Pas de réseau : le dictionnaire de l'Académie et Lexique 3.83 n'ont pas pu être consultés. Les jugements sont faits de mémoire, avec prudence : au moindre doute (variante admise, mot absent des dictionnaires usuels, accord toléré), la phrase a été remplacée plutôt que gardée.
- `node tools/rarete-erreurs.mjs` n'a pas tourné (fichier Lexique absent). Les nouvelles phrases `lexique` n'ont donc pas de contrôle de rareté.
- Contrôles passés : `node tools/erreurs.mjs` (0 échec), `node tools/noms.mjs` (code 0), aucun tiret cadratin ni demi-cadratin, UTF-8 sans BOM, LF. Les types des phrases remplacées sont conservés : les répartitions ne bougent pas.

## Phrases remplacées

### marine

| Niveau, type | Avant | Après | Raison |
| --- | --- | --- | --- |
| compagnon, invariable | toutes > tout (« les équipières, toutes émues ») | leurs > leur (« et leurs explique comment border le foc ») | « toutes émues » se défend comme pronom apposé (« toutes sont émues ») : faute discutable. |
| compagnon, temps | courons > courrons (« Si le vent reste établi, nous courons ») | courerons > courrons | Le présent à valeur de futur (« nous courons ») est correct après « si » : la faute n'était pas certaine. |
| maitre, lexique | grément > gréement | misène > misaine | Le Robert donne « grément » en variante. |
| grand-scribe, lexique | patara > pataras | beaupret > beaupré | « Pataras » est absent des dictionnaires usuels. |

### mythologie-grecque

| Niveau, type | Avant | Après | Raison |
| --- | --- | --- | --- |
| compagnon, lexique | chimaire > chimère (« La chimère était un monstre ») | chimaires > chimères (pluriel générique, vases grecs) | Le monstre précis s'écrit souvent « la Chimère » : il y avait un doute sur la majuscule. |
| maitre, invariable | Toutes > Tout (« Toutes émues par la voix d'Orphée ») | demie-heure > demi-heure | Même ambiguïté que pour marine (« toutes » pronom). |
| grand-scribe, participe | vaincus > vaincu (« en a tant vaincus ») | cru > crues (« Les créatures que les Grecs avaient crues invincibles ») | Avec « en » précédé d'un adverbe de quantité (tant, combien), l'accord est toléré. |

### lafontaine

| Niveau, type | Avant | Après | Raison |
| --- | --- | --- | --- |
| maitre, homophone | plutôt > plus tôt (« se mettre à l'ouvrage plutôt ») | plutôt > plus tôt dans « au plus tôt » | « plutôt » (au sens de « à la place ») restait possible : faute ambiguë. |
| grand-scribe, compose | cent > cents (« deux cents œufs » de la laitière) | cent > cents (« plus de deux cents » fables, en douze livres) | Erreur de fait : dans la fable, la laitière compte cent œufs. |
| grand-scribe, quantite | est > sont (« l'un et l'autre est fort surpris ») | suffit > suffirent (« Moins de deux semaines de froid suffirent ») | Après « l'un et l'autre », l'Académie et Littré admettent le singulier. |
| grand-scribe, pronominal | phrase des deux pigeons, même faute (lassé > lassés) | réécrite : « ne s'étaient jamais lassés..., jusqu'au jour où l'un d'eux se prit à rêver » | Le sens était contradictoire (« ne se sont jamais lassés... avant que ») et les temps ne concordaient pas. |

### Groupe D (phrases signalées dans `docs/rapports/groupe-d.md`)

| Thème, niveau, type | Avant | Après | Raison |
| --- | --- | --- | --- |
| psg, apprenti, lexique | butteur > buteur | pelouze > pelouse | « Butteur » est un vrai mot (outil agricole), et « buteur » était signalé comme douteux. |
| psg, compagnon, lexique | floccage > flocage | survètement > survêtement | « Flocage » est un terme technique, peut-être absent de l'Académie. |
| psg, maitre, lexique | talonade > talonnade | fannion > fanion | « Talonnade » est probablement absent de l'Académie. |
| psg, maitre, lexique | dribleur > dribbleur | aillier > ailier | Anglicisme incertain dans l'Académie. |
| psg, grand-scribe, lexique | clacage > claquage (avec « ischio-jambier ») | échymose > ecchymose | Doute sur « ischio-jambier » (soudure, trait d'union). |
| series, compagnon, quantite | c'est > ce sont (« c'est elles ») | mènent > mène (« chacune des deux voisines mène ») | « c'est eux / c'est elles » est toléré : faute discutable. |
| series, grand-scribe, lexique | diégése > diégèse | péripéthies > péripéties | « Diégèse » est probablement absent de l'Académie. |
| starwars, apprenti, lexique | droide > droïde | siflements > sifflements | « Droïde » est un mot de la saga, absent des dictionnaires usuels. |
| piano, grand-scribe, lexique | apoggiature > appoggiature | fiorritures > fioritures | Il existe une variante « appogiature », qui figurait même parmi les choix. |
| piano, grand-scribe, lexique | bécare > bécarre | accoustique > acoustique | « Béquarre » est une variante ancienne, et elle figurait parmi les choix. |
| piano, compagnon, lexique | tesiture > tessiture | sonnate > sonate | Le mot fautif était le même que dans une phrase Difficile (« tésiture ») du même thème. |
| odyssee, maitre, lexique | tollet > tolet | esquiffe > esquif | Doute sur une variante « tollet ». |
| volcans, grand-scribe, lexique | fénocristaux > phénocristaux | amfractuosités > anfractuosités | Terme de spécialiste, absent des dictionnaires usuels. |
| volcans, grand-scribe, lexique | ignymbrite > ignimbrite | cataclisme > cataclysme | Terme de spécialiste, absent des dictionnaires usuels. |

## Autres corrections (phrase gardée)

- marine, maitre, typographie : « cet Océan Atlantique » devient « l'Océan Atlantique » (le démonstratif était maladroit).
- marine, grand-scribe, participe : « a faite lever » devient « avait faite lever », pour la concordance avec « déferlait » et « parut ». La faute (faite > fait) ne change pas.
- mythologie-grecque, apprenti : « la toison d'or » devient « la toison du bélier d'or », pour éviter le débat sur la majuscule (« la Toison d'or »). Les règles de « sandale » (« sandwich » cité à tort), de « toison » et de « massue » ont été reformulées.
- mythologie-grecque, maitre : « la sibylle de Cumes » devient « une sibylle [...] près de Cumes », pour éviter le débat sur la majuscule.
- mythologie-grecque, grand-scribe : le leurre « conjectue » est remplacé par « conjéctures ».
- lafontaine, compagnon : la mention « pour le jeune Dauphin » est retirée (fait approximatif, et majuscule discutable) ; « à un animal le rôle d'un défaut » devient « le soin d'incarner un défaut » ; « Dans chaque fable » devient « Dans bien des fables » (toutes ne mettent pas en scène des animaux). Les règles de « cigale » et de « carapace » sont reformulées.
- lafontaine, maitre : « qui l'a repris d'Ésope » devient « qui l'a emprunté à Ésope ».
- lafontaine, grand-scribe : « la cigogne, échassière au bec effilé » devient « au long bec effilé » (« échassière » employé comme adjectif féminin est douteux). La phrase « acception » est réécrite autour du mot « morale ». La règle de « aquilon » est reformulée.
- series, compagnon : le leurre « dénoûment » est remplacé par « dénouemant » (« dénoûment » est une ancienne graphie admise).

## Doutes restants, à trancher par un humain (Robert ou Larousse)

1. **« Tout » devant un adjectif féminin à voyelle, au singulier** : lafontaine, grand-scribe, « La fourmi, toute affairée » (toute > tout). Gardée : au singulier, la norme est nette (tout affairée), mais l'usage littéraire offre des « toute » devant voyelle.
2. **Mots du groupe D gardés de mémoire**, à confirmer dans un dictionnaire : psg (sélectionneur, coéquipier, billetterie, hargne avec h aspiré) ; series (dialoguiste, scénographie) ; starwars (gyroscope, cryogénie, exosquelette, fatals) ; piano (cantilène, mélisme, dièse, joues-en, récitals) ; odyssee (garrigue, aède, étésiens, nécromancie, natals, hune avec h aspiré, vas-y, pardessus mis en faute) ; volcans (solfatare, pouzzolane, banals, épicentre, hêtre avec h aspiré).
3. **Mots rares des trois thèmes relus**, sans variante connue mais à confirmer dans l'Académie : marine (carène, chenal, appontement, dunette, guindeau, vergue, tourmentin, ralingue, étarquer, empanner, affourcher, estran, bossoir, affaler, écubier, misaine, beaupré) ; mythologie-grecque (sibylle, caducée, myrrhe, dithyrambe, théogonie, empyrée, échanson, coryphée, thyrse, dionysiaque, épithalame) ; lafontaine (outrecuidance, flagornerie, frimas, apologue, rhéteur, pitance, quolibet, fanfaronnade).
4. **Participe « vu », « entendu » + infinitif** (mythologie-grecque, maitre : « que les pèlerins ont vu dresser » ; lafontaine, grand-scribe : « qu'il a entendu réciter ») : la règle de l'agent est classique, et les rectifications de 1990 ne touchent que « laissé ». À garder, sauf si l'on veut écarter tout participe suivi d'un infinitif.
5. **Nouvelles phrases `lexique`** (pelouse, survêtement, fanion, ailier, ecchymose, péripétie, sifflement, fioriture, acoustique, sonate, esquif, anfractuosité, cataclysme, misaine, beaupré) : il faudra lancer `node tools/rarete-erreurs.mjs` quand Lexique sera disponible. « Ailier » et « sonate » sont peut-être trop fréquents pour leur niveau.
6. **Tolet** (odyssee, maitre, pronominal) : le mot reste dans le texte, correctement écrit (« tolets »), mais il n'est plus un piège.

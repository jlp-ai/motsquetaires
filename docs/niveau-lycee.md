# Niveau Difficile (`maitre`) : calibrage « Lycée et adultes »

Document établi le 29/11/2026 (audit puis plan, puis notes de vérification de l'étape de complément). Le niveau `maitre`, affiché « Difficile », est annoncé « Lycée et adultes » depuis le 29/11/2026 ; il n'avait jamais été calibré sur ce qu'on attend d'un lycéen (seconde, première, terminale). Ce fichier fait l'audit de l'existant et fixe le complément.

## 1. Référentiel lycée : notions de langue à maîtriser à l'écrit

### Sources et limites

**Aucune page officielle n'a pu être lue depuis le cloud** : eduscol.education.fr et education.gouv.fr répondent 403 au proxy de la session (constat du 29/11/2026, déjà fait pour le référentiel du collège). Les références ci-dessous sont **citées de mémoire et marquées « à vérifier »** ; rien n'en est recopié.

| Texte | Référence citée de mémoire | Statut |
| --- | --- | --- |
| Programme de français, seconde générale et technologique, et première | arrêté du 17 janvier 2019, BO spécial n° 1 du 22 janvier 2019 | à vérifier (non lu) |
| Épreuves anticipées de français (première) : épreuve écrite et orale | note de service de 2019 publiée au BO (à partir de la session 2021) | à vérifier (non lu, numéro et date inconnus) |
| Programme de français, baccalauréat professionnel (seconde, première, terminale) | BO spécial de 2019 | à vérifier (non lu) |
| Dictée du diplôme national du brevet (repère de fin de collège) | texte annuel, référence non retrouvée | à vérifier |
| Programme de terminale générale : philosophie et spécialités, sans enseignement commun de français | rappel de structure du lycée général | à vérifier |

Ce que ces programmes disent de la langue, de mémoire : l'étude de la langue (grammaire, orthographe, lexique, syntaxe de la phrase complexe, ponctuation, registres, connecteurs logiques) se consolide et se met au service de la lecture et de l'écriture argumentées ; il n'existe pas de liste fermée de notions de dictée comme au cycle 3 ou 4. Le référentiel ci-dessous est donc **une interprétation du projet** : ce qu'on attend d'un lycéen qui rédige un commentaire, une dissertation ou un écrit d'appropriation, et ce que les dictées de fin de collège et de bac pro laissent encore échapper. Les notions du collège (`docs/programme-referentiel.md`) sont supposées acquises.

### Notions retenues

| Famille | Notions du lycée (seconde à terminale) |
| --- | --- |
| Participe passé | accord avec le COD antéposé (pronom, relatif, `combien de`), pas d'accord avec un COI, `en` invariable, coûter, valoir, peser (complément de mesure), participes des impersonnels, `fait` et `laissé` + infinitif |
| Pronominaux | réciproques, sens passif, essentiellement pronominaux, COD placé après le verbe |
| Accord du verbe | `un des ... qui`, `ni ... ni`, `ou`, `ainsi que`, `l'un et l'autre`, `c'est` / `ce sont`, `ce qui`, fractions et pourcentages, `moins de deux` |
| Subjonctif et temps | subjonctif présent et passé, concordance des temps (futur dans le passé), `après que` + indicatif, `ne` explétif, `au cas où` + conditionnel, passé antérieur, futur antérieur, auxiliaire selon le sens |
| Homophones | grammaticaux (`quoique` / `quoi que`, `parce que`, `davantage`, `sitôt`, `qu'il`) et lexicaux (`faîte` / `fête`, `pêcher` / `pécher`, `session` / `cession`, `fonds`) |
| Paronymes | `émigrer` / `immigrer`, `éruption` / `irruption`, `venimeux` / `vénéneux`, `original` / `originel`, `infraction` / `effraction`, `prodige` / `prodigue` |
| Noms et adjectifs | pluriels des noms composés, couleurs composées, adjectifs composés, `possible` après `le plus de`, `avoir l'air`, adjectifs adverbiaux, pluriel des noms sans singulier |
| Registre soutenu et syntaxe | `dont`, `ce dont`, `où`, mise en relief (`c'est ... que`), `se rappeler` sans `de`, `malgré que`, pléonasmes, `aussi` / `autant` |
| Argumentation | `d'autant que` + indicatif, `encore que` et `pour peu que` + subjonctif, `de sorte que` (but ou conséquence), concession et cause en général |
| Ponctuation et typographie | traits d'union des locutions et préfixes, majuscules des institutions et des époques |
| Lexique abstrait et littéraire | mots de la langue soutenue (grec, latin, `h` intérieur), `œ`, `-tion` et `-xion`, `-tiel` et `-ciel`, noms masculins en `-ée` |

## 2. Audit de l'existant (niveau `maitre`, 1046 phrases avant complément)

Outil : `node tools/couverture.mjs` (372 règles, dont 240 pertinentes au niveau 3 ; 188 couvertes, soit 78,3 %) et `node tools/couverture.mjs --rule <id>`. Le décompte d'un groupe est la somme des phrases classées dans ses règles (une phrase peut compter pour plusieurs règles) ; **couverte** = au moins 8 phrases et aucune règle à zéro ; **couverte, avec trous** = au moins 8 phrases mais des règles à zéro ; **faible** = 1 à 7 phrases ; **absente** = 0. Les règles `arg.*` (connecteurs de l'argumentation) n'existaient pas dans la liste de contrôle : elles sont ajoutées à l'étape 2 (famille « Syntaxe et constructions »).

| Groupe de notions | Phrases `maitre` | Statut | Règles à zéro | Règles à 1 ou 2 phrases |
| --- | --- | --- | --- | --- |
| Participe passé : COD pronom ou relatif antéposé, COI, en, mesure | 76 | couverte | - | `pp.avoir-cod-pronom`, `pp.coi`, `pp.en`, `pp.mesure-duree-prix` |
| Participe passé : impersonnel, combien, inclus/exclu, suivi d'un infinitif, fait + infinitif | 39 | couverte | - | `pp.combien`, `pp.inclus-exclu` |
| Verbes pronominaux (accords, réciproque, sens passif, COD après) | 62 | couverte, avec trous | `pron.reciproque` | `pron.cod-apres`, `pron.sens-passif`, `pron.essentiellement` |
| Accord du verbe : sujet inversé, collectifs, la plupart, plus d'un | 50 | couverte | - | `sv.adverbes-quantite`, `sv.chacun` |
| Accord du verbe : sujets coordonnés (ou, ni, ainsi que, l'un et l'autre, personnes différentes) | 4 | faible | `sv.ou-ni`, `sv.l-un-et-l-autre` | `sv.plusieurs-sujets`, `sv.personnes-differentes`, `sv.ainsi-que` |
| Accord du verbe : un des qui, qui + antécédent, c'est/ce sont, ce qui, fractions, moins de deux | 3 | faible | `sv.un-des-qui`, `sv.c-est-ce-sont`, `sv.ce-qui`, `sv.fraction-pourcentage` | `sv.qui-antecedent`, `sv.moins-de-deux` |
| Adjectif : attribut, apposition, plusieurs noms, féminins irréguliers, adverbial, possible, avoir l'air, composés | 8 | couverte, avec trous | `adj.feminins-irreguliers`, `adj.adverbial`, `adj.avoir-l-air`, `adj.possible`, `adj.composes` | `adj.apposition`, `adj.plusieurs-noms`, `adj.pluriels-als` |
| Genre des noms (trompeurs, selon le sens) | 58 | couverte | - | `genre.selon-sens`, `genre.chose-personne` |
| Pluriel des noms : exceptions, toujours pluriel, distributif, lettres et notes, doubles pluriels | 7 | faible | `plur.distributif`, `plur.notes-lettres`, `plur.aieux-cieux-yeux` | `plur.al-als`, `plur.ail-aux`, `plur.toujours-pluriel` |
| Noms composés | 99 | couverte | - | `comp.adjectif-adjectif`, `comp.verbe-verbe-phrase`, `comp.bonshommes-mesdames` |
| Couleurs et nombres | 27 | couverte | - | `coul.exceptions-accordees`, `coul.composes`, `nb.million-millier` |
| Tout, quelque, quel que, même, tel, quelquefois | 44 | couverte, avec trous | `det.quelquefois` | `det.tout-locutions`, `det.quelque-determinant`, `det.tel` |
| Invariables : demi, semi/mi, nu, excepté, soi-disant, participe présent | 24 | couverte, avec trous | `inv.semi-mi` | `inv.nu`, `inv.soi-disant` |
| Adverbes en -ment | 34 | couverte | - | `adv.voyelle-ment`, `adv.ement`, `adv.irreguliers` |
| Homophones grammaticaux (quoique, parce que, davantage, sitôt, du/dû, plutôt) | 35 | couverte, avec trous | `homo.parce-que-par-ce-que`, `homo.qui-qu-il` | `homo.davantage`, `homo.sitot-bientot` |
| Homophones lexicaux (cense/sensé, différend, faîte/fête, pêcher/pécher, fonds, session/cession, dessein) | 44 | couverte, avec trous | `homl.faite-fete`, `homl.pecher-pecher` | `homl.fond-fonds-fonts`, `homl.session-cession`, `homl.dessin-dessein`, `homl.repaire-repere` |
| Paronymes et pièges de sens | 16 | couverte, avec trous | `par.venimeux-veneneux`, `par.emigrer-immigrer`, `par.luxuriant-luxueux` | `par.eruption-irruption`, `par.original-originel`, `par.prodige-prodigue`, `par.infraction-effraction`, `par.allocution-allocation` |
| Subjonctif : présent, conjonctions, bien que, avant que, volonté et sentiment | 156 | couverte | - | - |
| Subjonctif passé, après que + indicatif, concordance des temps, ne explétif | 8 | couverte, avec trous | `conj.subjonctif-passe`, `syn.ne-expletif` | `conj.apres-que-indicatif` |
| Temps composés rares : passé antérieur, futur antérieur, conditionnel passé, au cas où, auxiliaire | 5 | faible | `conj.au-cas-ou`, `conj.auxiliaire` | `conj.passe-anterieur`, `conj.futur-anterieur` |
| Verbes : futur/conditionnel, passé simple, irréguliers du présent | 45 | couverte | - | `conj.passe-simple-circonflexe`, `conj.irreguliers-present` |
| Constructions du registre soutenu (dont, lequel, ce dont, où, mise en relief) | 14 | couverte, avec trous | `syn.ou-relatif`, `syn.mise-en-relief` | `syn.ce-dont` |
| Fautes de langue courantes : malgré que, se rappeler de, pléonasme, aussi/autant | 0 | absente | `syn.malgre-que`, `syn.se-rappeler`, `syn.pleonasme`, `syn.aussi-autant` | - |
| Connecteurs de l'argumentation (d'autant que, encore que, de sorte que, pour peu que) | 0 | absente | `arg.d-autant-que`, `arg.encore-que`, `arg.de-sorte-que`, `arg.pour-peu-que` | - |
| Ponctuation, traits d'union, majuscules (locutions, préfixes, institutions, époques) | 8 | couverte, avec trous | `trait.locutions`, `trait.prefixes`, `trait.saint`, `typo.institutions`, `typo.epoques-evenements` | `trait.peut-etre` |
| Orthographe lexicale (grec, étymologie, h, ph, doubles consonnes) | 395 | couverte | - | - |
| Orthographe lexicale rare (œ/æ, -tion/-xion, -tiel/-ciel, masculins en -ée) | 3 | faible | `lex.oe-ae`, `lex.finale-tion-ssion-xion` | `lex.c-t-devant-i`, `lex.masculins-ee` |

**Lecture.** Le niveau est massivement tourné vers le subjonctif (156 phrases), les noms composés (99), les participes (115) et l'orthographe lexicale grecque ou étymologique (395). Il est creux sur ce que demande un lycéen qui argumente : accords du verbe avec des sujets coordonnés ou des tournures (`ni ... ni`, `un des ... qui`, `ce qui`), connecteurs (`d'autant que`, `encore que`), fautes de langue courantes (`malgré que`, `se rappeler de`) et paronymes. Les 8 groupes « couvertes » sont suffisants ; on n'y ajoute rien sauf pour combler une règle à zéro.

## 3. Plan du complément

**Principe** : au plus une phrase par règle à zéro (toutes), plus une phrase pour les règles à 1 ou 2 phrases les plus parlantes pour des 15 à 18 ans ; jamais plus de **6 phrases ajoutées par thème** ; thèmes de la culture lycéenne ; aucune phrase ajoutée aux autres niveaux. Pas de nom propre piégé ; marqueurs `{{Nom|périphrase}}` pour toute personne réelle, marque ou œuvre.

| Thème | Phrases | Règles visées |
| --- | --- | --- |
| `esport` | 6 | `pp.coi`, `sv.moins-de-deux`, `adj.possible`, `arg.d-autant-que`, `homl.session-cession`, `syn.malgre-que` |
| `reseaux-sociaux` | 6 | `sv.ce-qui`, `syn.se-rappeler`, `trait.prefixes`, `typo.institutions`, `syn.pleonasme`, `homo.parce-que-par-ce-que` |
| `rap-francais` | 5 | `pron.reciproque`, `plur.distributif`, `adj.adverbial`, `conj.irreguliers-present`, `syn.mise-en-relief` |
| `series` | 6 | `pron.sens-passif`, `sv.un-des-qui`, `conj.subjonctif-passe`, `syn.ce-dont`, `adj.avoir-l-air`, `conj.passe-anterieur` |
| `formule1` | 6 | `pp.mesure-duree-prix`, `sv.l-un-et-l-autre`, `inv.semi-mi`, `adv.ement`, `conj.futur-anterieur`, `sv.fraction-pourcentage` |
| `ia` | 6 | `pp.en`, `syn.ne-expletif`, `arg.encore-que`, `par.original-originel`, `conj.concordance`, `lex.finale-tion-ssion-xion` |
| `echecs` | 5 | `sv.ou-ni`, `conj.au-cas-ou`, `arg.pour-peu-que`, `adv.irreguliers`, `trait.locutions` |
| `twitch` | 6 | `sv.c-est-ce-sont`, `syn.aussi-autant`, `homo.davantage`, `det.quelquefois`, `conj.auxiliaire`, `homo.qui-qu-il` |
| `sneakers` | 5 | `coul.composes`, `comp.verbe-verbe-phrase`, `det.tel`, `inv.nu`, `adj.plusieurs-noms` |
| `youtube` | 6 | `sv.ainsi-que`, `sv.qui-antecedent`, `homo.sitot-bientot`, `arg.de-sorte-que`, `par.infraction-effraction`, `lex.oe-ae` |
| `minecraft` | 4 | `par.venimeux-veneneux`, `par.luxuriant-luxueux`, `homl.faite-fete`, `homl.pecher-pecher` |
| `manga` | 4 | `par.prodige-prodigue`, `pp.combien`, `adj.feminins-irreguliers`, `lex.masculins-ee` |
| `revolution` | 3 | `par.emigrer-immigrer`, `typo.epoques-evenements`, `conj.apres-que-indicatif` |

Total prévu : 68 phrases au plus, 13 thèmes. Les phrases à plusieurs fautes (`faults`) restent une minorité (au plus une sur six).

Restent hors complément, faute de place dans les plafonds ou d'intérêt à ce niveau : `plur.notes-lettres`, `plur.aieux-cieux-yeux`, `adj.composes`, `trait.saint`, `homo.qui-qu-il` si abandonnée, `conj.subjonctif-passe` si remplacée. Elles sont listées dans le rapport final.

## 4. Phrases dont l'orthographe demande une vérification en local

Le dictionnaire de l'Académie (dictionnaire-academie.fr) n'est pas lisible depuis le cloud. La liste est complétée à l'étape 2 (section ajoutée plus bas).

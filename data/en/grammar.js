// Règles d'anglais, niveau 1.
// Corps : # titre, ! astuce, ? attention, > exemple = traduction = prononciation, - liste, | tableau |
// Exercices : phrase avec ___ | bonne réponse | mauvaises (séparées par /) | traduction | explication
export default [
{
id: 'lire', level: 1, mins: 4, title: 'Lire l\'anglais', sub: 'L\'anglais ne se lit pas comme il s\'écrit. Alors l\'appli écrit la prononciation pour toi.',
body: `
En anglais, **une même lettre peut se lire de plusieurs façons**. Ce n'est pas toi le problème, c'est la langue ! C'est pour ça que, sous chaque phrase, l'appli écrit **comment on la dit**, avec des lettres françaises.
# La syllabe forte
La syllabe en **gras** est celle sur laquelle on appuie. En anglais, c'est très important : les autres syllabes sont presque avalées.
> water = l'eau = OUO-teur
> hotel = l'hôtel = ho-TÈL
> banana = la banane = beu-NA-na
# Les sons qu'on écrit spécialement
| Dans l'appli | Comment le dire |
| th | la langue entre les dents, et on souffle |
| h | un h soufflé, comme quand on fait de la buée sur une vitre |
| ii | un i long : see = SII |
| ou | un ou : you = YOU |
| eu | un son mou, entre e et eu : the = zeu |
| è | un è bien ouvert : bed = BÈD |
| aï | comme « aïe » : my = MAÏ |
| èï | comme « merveille » : name = NÈÏM |
| aou | comme « miaou » : now = NAOU |
| ng | le n et le g collés, sans dire le g : sing = SING |
! Pour **th**, si tu n'y arrives pas, dis **z** ou **d** (the = zeu). Tout le monde comprendra.
# Les lettres muettes fréquentes
- Le **k** devant n : **know** se dit NO-ou, **knife** se dit NAÏF.
- Le **w** devant r : **write** se dit RAÏT.
- Le **gh** souvent : **night** se dit NAÏT, **daughter** se dit DO-teur.
- Le **e** à la fin : **name**, **time**, **make**. Il ne se dit pas, mais il change la voyelle d'avant.
? Le **e final** est un indice : **hat** (chapeau) = HAT, mais **hate** (détester) = HÈÏT.`,
ex: `
Dans l'appli, la syllabe en gras, c'est ___ | celle où on appuie | celle qu'on ne dit pas / la plus longue à écrire | | Le gras montre la syllabe forte.
« know » : le k se dit ? ___ | Non | Oui / Un peu | savoir | Le k devant n est muet.
« night » se dit ___ | NAÏT | NIGHT / NII-gueut | la nuit | Le gh est muet, le i se dit aï.
« write » se dit ___ | RAÏT | OURITE / ouraï-té | écrire | Le w devant r est muet.
« name » se dit ___ | NÈÏM | NAM / NA-mé | le nom | Le e final ne se dit pas, mais il transforme le a en èï.
Si tu n'arrives pas à dire « th », dis ___ | z ou d | t / rien | | the = zeu : on comprendra.
`
},
{
id: 'articles', level: 1, mins: 3, title: 'Le, la, les, un, une : the, a', sub: 'Excellente nouvelle : pas de masculin ni de féminin en anglais.',
body: `
En anglais, les noms n'ont **pas de genre**. Un seul mot pour le, la, les : **the**.
| Français | Anglais |
| le, la, les | **the** |
| un, une | **a** (ou **an** devant un son de voyelle) |
| des | rien du tout, ou **some** |
> the bus = le bus = zeu BEUS
> the station = la gare = zeu STÈÏ-cheunn
> the tickets = les billets = zeu TI-kits
# A ou an ?
On dit **an** devant un **son** de voyelle (a, e, i, o, u), pour que ce soit plus facile à dire.
> a ticket = un billet = eu TI-kit
> an apple = une pomme = eunn A-peul
> an hour = une heure = eunn AOU-eur
! **An hour** : le h est muet dans hour, donc on entend une voyelle. On regarde le **son**, pas la lettre.
# Quand on ne met pas d'article
En anglais, on ne met **rien** pour parler des choses en général.
> I like coffee. = J'aime le café. = aï laïk KO-fi
> Dogs are nice. = Les chiens sont gentils. = DOGZ ar NAÏS
? Avec un métier, on garde **a** : I'm **a** cook (je suis cuisinier).`,
ex: `
Can I have ___ coffee, please? | a | an / the | Je peux avoir un café, s'il vous plaît ? | Un café : a, car coffee commence par un son de consonne.
I want ___ apple. | an | a / some | Je veux une pomme. | Apple commence par une voyelle : an.
Where is ___ bus station? | the | a / an | Où est la gare routière ? | Une gare précise : the.
We waited ___ hour. | an | a / the | Nous avons attendu une heure. | Le h de hour est muet : an.
I like ___ music. | (rien) | the / a | J'aime la musique. | En général, on ne met pas d'article.
She is ___ teacher. | a | (rien) / an | Elle est professeure. | Avec un métier, on met a.
I need ___ umbrella. | an | a / the | J'ai besoin d'un parapluie. | Umbrella commence par un son de voyelle : an.
`
},
{
id: 'pluriel', level: 1, mins: 2, title: 'Le pluriel', sub: 'On ajoute un s. Et on l\'entend, contrairement au français.',
body: `
Pour mettre au pluriel, on ajoute **-s** à la fin. Ce s se prononce.
> one ticket, two tickets = un billet, deux billets = ouann TI-kit, tou TI-kits
> a bag, three bags = un sac, trois sacs = eu BAG, THRII BAGZ
# Les cas spéciaux
- Après **s, x, ch, sh** : on ajoute **-es**. bus, bus**es** · box, box**es**.
- Consonne + **y** : le y devient **-ies**. city, cit**ies** · baby, bab**ies**.
- **-f** devient souvent **-ves** : knife, kni**ves**.
# Les pluriels irréguliers à connaître
| Un | Plusieurs |
| man (homme) | **men** |
| woman (femme) | **women** |
| child (enfant) | **children** |
| person (personne) | **people** |
| foot (pied) | **feet** |
| tooth (dent) | **teeth** |
! **People** (les gens) est déjà un pluriel : people **are** nice, jamais people is.
? Les adjectifs ne prennent **jamais** de s : big bag**s**, pas bigs bags.`,
ex: `
I have two ___. | bags | bag / bages | J'ai deux sacs. | Pluriel : on ajoute -s.
There are many ___ here. | buses | bus / buss | Il y a beaucoup de bus ici. | Après s, on ajoute -es.
I visited three ___. | cities | citys / city | J'ai visité trois villes. | Consonne + y devient -ies.
Two ___ are waiting. | children | childs / child | Deux enfants attendent. | Child, children : irrégulier.
The ___ are very nice. | people | peoples / persons | Les gens sont très gentils. | People est déjà un pluriel.
My ___ hurt. | feet | foots / feets | J'ai mal aux pieds. | Foot, feet : irrégulier.
They are ___ rooms. | big | bigs / biges | Ce sont de grandes chambres. | L'adjectif ne prend jamais de s.
`
},
{
id: 'pronoms', level: 1, mins: 2, title: 'Je, tu, il : I, you, he', sub: 'Les pronoms. En anglais, on ne les oublie jamais.',
body: `
| Français | Anglais | On dit |
| je | **I** (toujours en majuscule) | aï |
| tu, vous | **you** | you |
| il | **he** | hii |
| elle | **she** | chii |
| il, elle (chose, animal) | **it** | it |
| nous | **we** | oui |
| ils, elles | **they** | zèï |
! **You** veut dire tu **et** vous. Pas besoin de choisir entre tutoyer et vouvoyer !
# It : pour les choses
Une chose n'est ni il ni elle en anglais : c'est **it**.
> It's expensive. = C'est cher. = its iks-PÈNN-siv
> It's raining. = Il pleut. = its RÈÏ-ning
? Contrairement à l'espagnol, on doit **toujours** dire le pronom. « Am tired » ne marche pas : **I** am tired.`,
ex: `
___ am French. | I | Me / My | Je suis français. | Je : I, toujours en majuscule.
My sister? ___ is a nurse. | She | He / It | Ma sœur ? Elle est infirmière. | Une femme : she.
The room? ___ is very small. | It | She / He | La chambre ? Elle est toute petite. | Une chose : it.
Paloma and I? ___ are in Peru. | We | They / You | Paloma et moi ? Nous sommes au Pérou. | Paloma et moi = nous : we.
My parents? ___ live in France. | They | We / He | Mes parents ? Ils vivent en France. | Ils : they.
Where are ___ from, sir? | you | he / your | D'où venez-vous, monsieur ? | Tu et vous : you.
`
},
{
id: 'be', level: 1, mins: 3, title: 'Be : être', sub: 'Le verbe le plus important. Et on le raccourcit tout le temps.',
body: `
| Personne | Forme longue | Forme courte | On dit |
| I | **am** | **I'm** | aïm |
| you | **are** | **you're** | yor |
| he, she, it | **is** | **he's, she's, it's** | hiiz, chiiz, its |
| we | **are** | **we're** | ouir |
| they | **are** | **they're** | zèr |
! À l'oral, on utilise presque toujours la **forme courte** : I'm, you're, it's.
> I'm tired. = Je suis fatigué. = aïm TAÏ-eurd
> We're French. = Nous sommes français. = ouir FRÈNTCH
> It's ok. = C'est bon. = its o-KÈÏ
# Be sert aussi pour…
- L'âge : I'**m** 30 (j'ai 30 ans, mot à mot « je suis 30 »).
- La faim, la soif, le froid : I'**m** hungry (j'ai faim), I'**m** cold (j'ai froid).
- Le lieu : I'**m** at the hotel.
? « J'ai faim » ne se dit **pas** avec have : on dit **I'm hungry**.`,
ex: `
I ___ French. | am | is / are | Je suis français. | Avec I : am.
She ___ very nice. | is | are / am | Elle est très gentille. | Avec he, she, it : is.
We ___ in London. | are | is / am | Nous sommes à Londres. | Avec we : are.
I'm ___. | hungry | hunger / have hungry | J'ai faim. | La faim se dit avec be : I'm hungry.
They ___ tired. | are | is / am | Ils sont fatigués. | Avec they : are.
___ 30 years old. | I'm | I have / I | J'ai 30 ans. | L'âge se dit avec be.
It ___ cold today. | is | are / am | Il fait froid aujourd'hui. | Avec it : is.
`
},
{
id: 'negation', level: 1, mins: 3, title: 'Dire non : not', sub: 'Avec be, c\'est facile. Avec les autres verbes, on ajoute don\'t.',
body: `
# Avec be : on ajoute not
> I'm not tired. = Je ne suis pas fatigué. = aïm NAT TAÏ-eurd
> It isn't expensive. = Ce n'est pas cher. = it IZ-eunt iks-PÈNN-siv
> They aren't here. = Ils ne sont pas là. = zèï ARNT hiir
# Avec les autres verbes : don't
Pour les autres verbes, on met **don't** (ou **doesn't** avec he, she, it) devant le verbe.
| Oui | Non |
| I like it. | I **don't** like it. |
| She speaks English. | She **doesn't** speak English. |
> I don't understand. = Je ne comprends pas. = aï DONT eunn-deur-STÈND
> I don't know. = Je ne sais pas. = aï dont NO-ou
> He doesn't eat meat. = Il ne mange pas de viande. = hii DEU-zeunt iit MIIT
! Avec **doesn't**, le verbe perd son s : she doesn't speak**s** est faux, on dit she doesn't **speak**.
? **Don't** se dit DONT, pas « donne-te ».`,
ex: `
I ___ understand. | don't | not / doesn't | Je ne comprends pas. | Verbe normal : don't + verbe.
She ___ speak Spanish. | doesn't | don't / not | Elle ne parle pas espagnol. | Avec she : doesn't.
It ___ far. | isn't | doesn't / don't | Ce n'est pas loin. | Avec be : is + not.
I'm ___ hungry. | not | don't / no | Je n'ai pas faim. | Avec be : not.
He doesn't ___ meat. | eat | eats / eating | Il ne mange pas de viande. | Après doesn't, le verbe sans s.
We ___ have a car. | don't | doesn't / aren't | Nous n'avons pas de voiture. | Avec we : don't.
They ___ here. | aren't | don't / isn't | Ils ne sont pas là. | Be avec they : are not.
`
},
{
id: 'questions-be', level: 1, mins: 2, title: 'Questions avec be', sub: 'On inverse, comme « es-tu ? ».',
body: `
Pour poser une question avec be, on met **le verbe en premier**.
| Phrase | Question |
| You **are** tired. | **Are** you tired? |
| It **is** far. | **Is** it far? |
| The room **is** free. | **Is** the room free? |
> Are you ok? = Ça va ? = ar you o-KÈÏ
> Is it far? = C'est loin ? = iz it FAR
> Is breakfast included? = Le petit-déjeuner est compris ? = iz BRÈK-feust inn-KLOU-did
# Répondre court
On répond souvent avec juste **yes** ou **no** + le pronom + be.
> Yes, it is. = Oui. = YÈS it IZ
> No, it isn't. = Non. = NO-ou it IZ-eunt`,
ex: `
___ you French? | Are | Is / Do | Tu es français ? | Avec you : are, en premier.
___ it far? | Is | Are / Does | C'est loin ? | Avec it : is.
___ the bar open? | Is | Are / Do | Le bar est ouvert ? | Une seule chose : is.
Are you tired? Yes, I ___. | am | are / do | Tu es fatigué ? Oui. | On reprend le verbe : I am.
Is it expensive? No, it ___. | isn't | doesn't / not | C'est cher ? Non. | Is not = isn't.
___ they your friends? | Are | Is / Do | Ce sont tes amis ? | Avec they : are.
`
},
{
id: 'questions-do', level: 1, mins: 3, title: 'Questions avec do', sub: 'Pour les autres verbes, on met do devant.',
body: `
Avec un verbe normal, on ne peut pas inverser. On ajoute **do** (ou **does** avec he, she, it) au début.
| Phrase | Question |
| You speak English. | **Do** you speak English? |
| She likes fish. | **Does** she like fish? |
> Do you speak French? = Vous parlez français ? = dou you spiik FRÈNTCH
> Do you have a room? = Vous avez une chambre ? = dou you hav eu ROUM
> Does it hurt? = Ça fait mal ? = deuz it HEURT
! **Do** ne se traduit pas. C'est juste le signal : « attention, une question ».
? Avec **does**, le verbe perd son s : Does she like**s** est faux.
# Répondre court
> Yes, I do. = Oui. = YÈS aï DOU
> No, I don't. = Non. = NO-ou aï DONT`,
ex: `
___ you speak English? | Do | Are / Does | Tu parles anglais ? | Verbe normal avec you : do.
___ he work here? | Does | Do / Is | Il travaille ici ? | Avec he : does.
Do you ___ a map? | have | has / having | Vous avez une carte ? | Après do, le verbe de base.
Does she ___ coffee? | like | likes / liking | Elle aime le café ? | Après does, sans s.
Do you like it? Yes, I ___. | do | am / like | Ça te plaît ? Oui. | On reprend do.
___ it hurt? | Does | Do / Is | Ça fait mal ? | Avec it : does.
`
},
{
id: 'mots-questions', level: 1, mins: 3, title: 'Où, quand, combien…', sub: 'Les mots pour poser des questions. Presque tous commencent par wh.',
body: `
| Anglais | Français | On dit |
| **what** | quoi, quel | ouat |
| **where** | où | ouèr |
| **when** | quand | ouènn |
| **who** | qui | hou |
| **why** | pourquoi | ouaï |
| **how** | comment | haou |
| **which** | lequel, quel (dans un choix) | ouitch |
| **how much** | combien (prix, quantité) | haou MEUTCH |
| **how many** | combien (qu'on compte) | haou MÈ-ni |
| **how long** | combien de temps | haou LONG |
> Where is the toilet? = Où sont les toilettes ? = ouèr iz zeu TOÏ-leut
> How much is it? = C'est combien ? = haou MEUTCH iz it
> What time is it? = Quelle heure est-il ? = ouat TAÏM iz it
> When does the bus leave? = Quand part le bus ? = ouènn deuz zeu BEUS liiv
! Le mot de question vient **en premier**, puis la question normale : **Where** is…? **When** does…?
? **Who** (qui) se dit HOU, le w est muet.`,
ex: `
___ is the station? | Where | When / Who | Où est la gare ? | Où : where.
___ much is it? | How | What / Why | C'est combien ? | Combien (prix) : how much.
___ time is it? | What | When / How | Quelle heure est-il ? | Quelle heure : what time.
___ is your name? | What | Who / How | Comment tu t'appelles ? | Mot à mot « quel est ton nom » : what.
___ does the bus leave? | When | Where / Who | Quand part le bus ? | Quand : when.
How ___ people? | many | much / long | Combien de personnes ? | On peut les compter : how many.
___ are you sad? | Why | What / Who | Pourquoi tu es triste ? | Pourquoi : why.
How ___ does it take? | long | many / much | Ça prend combien de temps ? | Combien de temps : how long.
`
},
{
id: 'present', level: 1, mins: 3, title: 'Le présent simple', sub: 'Un seul piège : le -s avec he, she, it.',
body: `
Le présent simple sert pour les **habitudes** et ce qui est **toujours vrai**.
| Personne | work (travailler) |
| I | work |
| you | work |
| he, she, it | work**s** |
| we | work |
| they | work |
! Le verbe ne change **qu'une seule fois** : avec he, she, it, on ajoute **-s**. C'est tout.
> I work in a hotel. = Je travaille dans un hôtel. = aï OUEURK inn eu ho-TÈL
> She lives in Lima. = Elle habite à Lima. = chii LIVZ inn LII-ma
> The bus leaves at 8. = Le bus part à 8 heures. = zeu BEUS LIIVZ at ÈÏT
# Les petites exceptions
- go → goes, do → does, watch → watch**es** (après o, ch, sh, s, x : -es).
- **have** devient **has** : she **has** a car.
? Le présent simple n'est **pas** pour ce qui se passe en ce moment. Pour ça, voir la règle « En ce moment : -ing ».`,
ex: `
She ___ in a bank. | works | work / working | Elle travaille dans une banque. | Avec she : -s.
I ___ coffee every morning. | drink | drinks / drinking | Je bois un café tous les matins. | Avec I : pas de s.
He ___ two children. | has | have / haves | Il a deux enfants. | Have devient has avec he.
The train ___ at 9. | leaves | leave / leaving | Le train part à 9 heures. | The train = it : -s.
We ___ Spanish. | speak | speaks / speaking | Nous parlons espagnol. | Avec we : pas de s.
She ___ to work by bus. | goes | gos / go | Elle va au travail en bus. | Go devient goes.
They ___ in London. | live | lives / living | Ils habitent à Londres. | Avec they : pas de s.
`
},
{
id: 'have', level: 1, mins: 2, title: 'Have : avoir', sub: 'Have, ou have got à l\'oral en Angleterre.',
body: `
| Personne | Have |
| I, you, we, they | **have** |
| he, she, it | **has** |
> I have a reservation. = J'ai une réservation. = aï hav eu ré-zeur-VÈÏ-cheunn
> She has a cold. = Elle a un rhume. = chii haz eu KOLD
> Do you have wifi? = Vous avez le wifi ? = dou you hav OUAÏ-faï
! En Angleterre, on entend souvent **have got** : I've got a car = I have a car. Même sens.
# Ce qu'on ne dit PAS avec have
| Français | Anglais |
| J'ai faim | I'**m** hungry |
| J'ai soif | I'**m** thirsty |
| J'ai froid, chaud | I'**m** cold, hot |
| J'ai peur | I'**m** scared |
| J'ai 30 ans | I'**m** 30 |
| J'ai raison | I'**m** right |
? Tous ces « j'ai » se disent avec **be** en anglais.`,
ex: `
I ___ a reservation. | have | has / am | J'ai une réservation. | Avec I : have.
She ___ a big bag. | has | have / is | Elle a un gros sac. | Avec she : has.
I'm ___. | thirsty | thirst / have thirsty | J'ai soif. | La soif se dit avec be.
Do you ___ a towel? | have | has / got | Vous avez une serviette ? | Après do : have.
I ___ right. | am | have / has | J'ai raison. | Avoir raison : be right.
He ___ a cold. | has | have / is | Il a un rhume. | Avec he : has.
`
},
{
id: 'there-is', level: 1, mins: 2, title: 'Il y a : there is, there are', sub: 'Is pour une chose, are pour plusieurs.',
body: `
| Une chose | Plusieurs choses |
| **there is** (there's) | **there are** |
> There's a problem. = Il y a un problème. = zèrz eu PRO-bleum
> There are two beds. = Il y a deux lits. = zèr ar tou BÈDZ
# Question et négation
> Is there a pharmacy near here? = Il y a une pharmacie près d'ici ? = iz zèr eu FAR-meu-si NIIR hiir
> Are there any buses? = Il y a des bus ? = ar zèr È-ni BEU-siz
> There isn't any hot water. = Il n'y a pas d'eau chaude. = zèr IZ-eunt È-ni hot OUO-teur
! Pour une question, on inverse : **Is there…? Are there…?**
? « Il y a deux jours » (dans le passé) ne se dit pas avec there is : on dit **two days ago**.`,
ex: `
___ a bank near here? | Is there | There is / Are there | Il y a une banque près d'ici ? | Une question, une chose : is there.
There ___ two beds. | are | is / have | Il y a deux lits. | Plusieurs choses : are.
There ___ a problem with my room. | is | are / has | Il y a un problème avec ma chambre. | Une chose : is.
___ any buses tonight? | Are there | Is there / There are | Il y a des bus ce soir ? | Question, plusieurs : are there.
There ___ any hot water. | isn't | aren't / don't | Il n'y a pas d'eau chaude. | L'eau, ça ne se compte pas : is.
I arrived two days ___. | ago | there is / before | Je suis arrivé il y a deux jours. | Il y a (dans le passé) : ago, après la durée.
`
},
{
id: 'possessifs', level: 1, mins: 2, title: 'Mon, ton, son : my, your, his', sub: 'Ils ne changent jamais selon la chose.',
body: `
| Français | Anglais | On dit |
| mon, ma, mes | **my** | maï |
| ton, ta, tes, votre | **your** | yor |
| son, sa, ses (à lui) | **his** | hiz |
| son, sa, ses (à elle) | **her** | heur |
| son, sa (à une chose) | **its** | its |
| notre, nos | **our** | AOU-eur |
| leur, leurs | **their** | zèr |
! En anglais, on regarde **à qui** c'est, pas la chose : **his** bag (le sac de Kevin), **her** bag (le sac de Paloma).
> This is my passport. = Voici mon passeport. = zis iz maï PAS-port
> Her name is Paloma. = Elle s'appelle Paloma. = heur NÈÏM iz pa-LO-ma
> Our room is upstairs. = Notre chambre est en haut. = AOU-eur ROUM iz eup-STÈRZ
# À qui ? Le 's
Pour dire « de » quelqu'un, on ajoute **'s** au nom de la personne.
> Kevin's bag = le sac de Kevin = KÈ-vinnz BAG
? **Its** (son, à une chose) et **it's** (c'est) se disent pareil, mais s'écrivent différemment.`,
ex: `
This is ___ passport. | my | me / I | Voici mon passeport. | Mon : my.
Paloma lost ___ phone. | her | his / its | Paloma a perdu son téléphone. | À elle : her.
Kevin forgot ___ jacket. | his | her / he | Kevin a oublié sa veste. | À lui : his.
What's ___ name? | your | you / you're | Comment tu t'appelles ? | Ton : your.
___ room is very nice. | Our | We / Us | Notre chambre est très bien. | Notre : our.
They lost ___ tickets. | their | they / there | Ils ont perdu leurs billets. | Leur : their.
It's ___ bag. | Kevin's | Kevin / of Kevin | C'est le sac de Kevin. | De quelqu'un : 's.
`
},
{
id: 'this-that', level: 1, mins: 2, title: 'Ce, cet, cette : this, that', sub: 'This est près de moi, that est plus loin.',
body: `
| Combien | Près | Loin |
| Un | **this** (ce…ci) | **that** (ce…là) |
| Plusieurs | **these** (ces…ci) | **those** (ces…là) |
> This one, please. = Celui-ci, s'il vous plaît. = ZIS ouann pliiz
> That's expensive. = C'est cher. = zats iks-PÈNN-siv
> How much are these? = Combien coûtent ceux-ci ? = haou MEUTCH ar ZIIZ
! Au marché : on montre du doigt et on dit **this one** (celui-ci) ou **that one** (celui-là).
? **That's** (that is) s'utilise tout le temps pour réagir : That's great! (C'est génial !)`,
ex: `
I want ___ one, here. | this | that / those | Je veux celui-ci, ici. | Près de moi : this.
How much are ___ shoes, over there? | those | these / this | Combien coûtent ces chaussures, là-bas ? | Plusieurs, loin : those.
___ are my friends, here. | These | This / That | Voici mes amis, ici. | Plusieurs, près : these.
___ great! | That's | This / These | C'est génial ! | Pour réagir : that's.
Can I try ___ jacket, over there? | that | this / these | Je peux essayer cette veste, là-bas ? | Un, loin : that.
`
},
{
id: 'adjectifs', level: 1, mins: 2, title: 'Les adjectifs', sub: 'Toujours avant le nom, et ils ne changent jamais.',
body: `
En anglais, l'adjectif se met **avant** le nom, et il ne prend **ni s ni e**.
| Français | Anglais |
| une chambre propre | a **clean** room |
| des chambres propres | **clean** rooms |
| un homme grand | a **tall** man |
| une femme grande | a **tall** woman |
> a cheap hotel = un hôtel pas cher = eu TCHIIP ho-TÈL
> a big city = une grande ville = eu BIG SI-ti
> The food is good. = La nourriture est bonne. = zeu FOUD iz GOUD
! L'anglais dit « une **rouge** voiture » : **a red car**. Pense à mettre la couleur avant.
? Pour dire « très », on met **very** devant : very good, very cheap.`,
ex: `
It's a ___. | cheap hotel | hotel cheap / cheaps hotel | C'est un hôtel pas cher. | L'adjectif avant le nom.
I want a ___. | red car | car red / reds car | Je veux une voiture rouge. | La couleur avant le nom.
They are ___. | nice people | people nice / nices people | Ce sont des gens sympas. | L'adjectif ne prend pas de s.
The room is very ___. | clean | cleans / cleaned | La chambre est très propre. | L'adjectif ne change pas.
It's a ___. | beautiful city | city beautiful / beautifuls city | C'est une belle ville. | Avant le nom.
`
},
{
id: 'prepositions-lieu', level: 1, mins: 3, title: 'À, dans, sur : in, at, on', sub: 'Les petits mots pour dire où.',
body: `
| Anglais | Sens | Exemple |
| **in** | dans, à (une ville, un pays) | in the bag, in Lima, in Peru |
| **at** | à (un endroit précis) | at the hotel, at the airport |
| **on** | sur | on the table, on the bus |
| **next to** | à côté de | next to the bank |
| **in front of** | devant | in front of the church |
| **behind** | derrière | behind the station |
| **between** | entre | between the bar and the shop |
| **near** | près de | near the beach |
| **opposite** | en face de | opposite the park |
> I'm at the airport. = Je suis à l'aéroport. = aïm at zi ÈR-port
> We live in Paris. = Nous habitons à Paris. = oui LIV inn PA-riss
> It's next to the bank. = C'est à côté de la banque. = its NÈKST tou zeu BÈNNK
! Pour retenir : **in** pour une ville ou un pays, **at** pour un endroit où on va (hôtel, gare, aéroport).
? Dans un bus, un train, un avion : on dit **on** the bus, **on** the plane.`,
ex: `
I'm ___ the airport. | at | in / on | Je suis à l'aéroport. | Un endroit précis : at.
We are ___ Mexico. | in | at / on | Nous sommes au Mexique. | Un pays : in.
The key is ___ the table. | on | in / at | La clé est sur la table. | Sur : on.
I'm ___ the bus. | on | in / at | Je suis dans le bus. | Bus, train, avion : on.
The shop is ___ the bank. | next to | in / on | Le magasin est à côté de la banque. | À côté de : next to.
My phone is ___ my bag. | in | on / at | Mon téléphone est dans mon sac. | Dans : in.
It's ___ the church. | in front of | in front / front of | C'est devant l'église. | Devant : in front of.
`
},
{
id: 'prepositions-temps', level: 1, mins: 2, title: 'À 8 h, lundi, en mai : at, on, in', sub: 'Les mêmes petits mots, pour le temps.',
body: `
| Mot | Pour | Exemple |
| **at** | une heure | at 8 o'clock, at night |
| **on** | un jour, une date | on Monday, on May 3rd |
| **in** | un mois, une année, une partie de journée | in May, in 2026, in the morning |
> The bus leaves at 7. = Le bus part à 7 heures. = zeu BEUS liivz at SÈ-veunn
> See you on Monday! = À lundi ! = SII you onn MEUNN-dèï
> I arrive in the morning. = J'arrive le matin. = aï eu-RAÏV inn zeu MOR-ning
! Petit à grand : **at** (une heure, précis) → **on** (un jour) → **in** (un mois, une année).
? Les jours et les mois prennent une **majuscule** : Monday, May.`,
ex: `
The train leaves ___ 6 o'clock. | at | on / in | Le train part à 6 heures. | Une heure : at.
I'll see you ___ Friday. | on | at / in | Je te vois vendredi. | Un jour : on.
We arrive ___ June. | in | on / at | Nous arrivons en juin. | Un mois : in.
I work ___ the morning. | in | at / on | Je travaille le matin. | Le matin : in the morning.
I sleep badly ___ night. | at | in / on | Je dors mal la nuit. | La nuit : at night (exception à retenir).
My birthday is ___ May 3rd. | on | in / at | Mon anniversaire est le 3 mai. | Une date : on.
`
},
{
id: 'can', level: 1, mins: 2, title: 'Can : pouvoir, savoir', sub: 'Le verbe le plus pratique en voyage. Il ne change jamais.',
body: `
**Can** veut dire pouvoir, ou savoir faire. Il est pareil pour tout le monde, et il est suivi du verbe tout simple.
> I can swim. = Je sais nager. = aï kann SOUIM
> Can you help me? = Vous pouvez m'aider ? = kann you HÈLP mi
> I can't find my bag. = Je ne trouve pas mon sac. = aï KANT FAÏND maï BAG
| Forme | Anglais |
| Oui | I **can** |
| Non | I **can't** (ou cannot) |
| Question | **Can** you…? |
! Pour demander poliment : **Can I have…?** (je peux avoir…?) et **Could you…?** (pourriez-vous…?), encore plus poli.
> Can I have the bill? = L'addition, s'il vous plaît. = kann aï hav zeu BIL
> Could you write it? = Vous pourriez l'écrire ? = koud you RAÏT it
? Jamais de « to » après can : can **to** swim est faux.`,
ex: `
___ you help me? | Can | Do / Are | Vous pouvez m'aider ? | Pouvoir : can.
She can ___ Spanish. | speak | speaks / to speak | Elle sait parler espagnol. | Après can, le verbe de base.
I ___ find my phone. | can't | don't can / not can | Je ne trouve pas mon téléphone. | Non : can't.
___ I have the bill, please? | Can | Do / Am | Je peux avoir l'addition ? | Pour demander : can I…
He ___ swim. | can | cans / can to | Il sait nager. | Can ne change jamais.
Could you ___ it, please? | write | writing / to write | Vous pourriez l'écrire ? | Après could, le verbe de base.
`
},
{
id: 'like-want', level: 1, mins: 2, title: 'Aimer et vouloir : like, want, would like', sub: 'Pour commander et parler de ses goûts.',
body: `
| Anglais | Sens |
| I **like** | j'aime |
| I **love** | j'adore |
| I **don't like** | je n'aime pas |
| I **want** | je veux |
| I**'d like** (I would like) | je voudrais (poli) |
> I like this place. = J'aime cet endroit. = aï LAÏK zis PLÈÏS
> I'd like a coffee, please. = Je voudrais un café, s'il vous plaît. = aïd laïk eu KO-fi pliiz
> I want to sleep. = J'ai envie de dormir. = aï OUANT tou SLIIP
# Avec un verbe
Après **want** et **would like**, on met **to** + verbe.
> I'd like to pay. = Je voudrais payer. = aïd laïk tou PÈÏ
! Au restaurant ou au magasin, dis **I'd like…** plutôt que I want : c'est plus poli.
? Après **like**, on peut mettre un verbe en -ing : I like swimm**ing** (j'aime nager).`,
ex: `
___ a coffee, please. | I'd like | I like / I liking | Je voudrais un café, s'il vous plaît. | Poli : I'd like.
I want ___ sleep. | to | (rien) / for | J'ai envie de dormir. | Want + to + verbe.
I ___ this city. | love | loves / loving | J'adore cette ville. | Avec I : pas de s.
She ___ spicy food. | doesn't like | don't like / not like | Elle n'aime pas la nourriture épicée. | Avec she : doesn't.
I'd like ___ pay, please. | to | for / (rien) | Je voudrais payer. | Would like + to + verbe.
I like ___. | swimming | swim / swims | J'aime nager. | Like + verbe en -ing.
`
},
{
id: 'imperatif', level: 1, mins: 2, title: 'Les ordres : stop, wait, go', sub: 'Le verbe tout seul. Facile.',
body: `
Pour donner un ordre ou une indication, on met **le verbe seul**, sans pronom.
> Wait here. = Attendez ici. = OUÈÏT hiir
> Turn left. = Tournez à gauche. = TEURN LÈFT
> Go straight on. = Allez tout droit. = go-ou STRÈÏT onn
# Pour dire « ne… pas »
On met **don't** devant.
> Don't worry. = Ne t'inquiète pas. = dont OUEU-ri
> Don't touch. = Ne touchez pas. = dont TEUTCH
# Pour proposer : let's
**Let's** + verbe = « allons, faisons ».
> Let's go! = On y va ! = lèts GO-ou
> Let's eat here. = Mangeons ici. = lèts IIT hiir
! Ajoute **please** pour être poli : **Please** wait, ou Wait, **please**.`,
ex: `
___ left at the bank. | Turn | You turn / Turning | Tournez à gauche à la banque. | Un ordre : le verbe seul.
___ worry! | Don't | Not / No | Ne t'inquiète pas ! | Négation : don't + verbe.
___ go to the beach! | Let's | Let / Lets us | Allons à la plage ! | Proposer : let's.
Please ___ here. | wait | waits / waiting | Attendez ici, s'il vous plaît. | Le verbe seul.
Don't ___ the dog. | touch | touches / touching | Ne touchez pas le chien. | Don't + verbe de base.
`
},
{
id: 'nombres-heure', level: 1, mins: 3, title: 'Dire l\'heure et le prix', sub: 'Les deux choses qu\'on demande tout le temps.',
body: `
# L'heure
> It's 8 o'clock. = Il est 8 heures. = its ÈÏT eu-KLOK
> It's half past 8. = Il est 8 h 30. = its HAF past ÈÏT
> It's quarter past 8. = Il est 8 h 15. = its KOUOR-teur past ÈÏT
> It's quarter to 9. = Il est 9 h moins le quart. = its KOUOR-teur tou NAÏN
- **past** = après (8 h 15 = quart **après** 8).
- **to** = avant (8 h 45 = quart **avant** 9).
- **am** = le matin, **pm** = l'après-midi et le soir. 3 pm = 15 h.
! Le plus simple : dis les chiffres. **8 30** = eight thirty. Tout le monde comprend.
# Le prix
> How much is it? = C'est combien ? = haou MEUTCH iz it
> It's 20 dollars. = C'est 20 dollars. = its TOUÈNN-ti DO-leurz
> It's 5 pounds 50. = C'est 5 livres 50. = its FAÏV PAOUNDZ FIF-ti
? **Thirteen** (13) et **thirty** (30) se ressemblent beaucoup ! Si tu as un doute, demande à l'écrire : **Can you write it?**`,
ex: `
8 h 30 : It's half ___ 8. | past | to / and | Il est 8 h 30. | Après 8 heures : past.
8 h 45 : It's quarter ___ 9. | to | past / for | Il est 9 h moins le quart. | Avant 9 heures : to.
15 h, c'est 3 ___. | pm | am / o'clock | | L'après-midi : pm.
How ___ is it? | much | many / long | C'est combien ? | Un prix : how much.
13, c'est ___ | thirteen | thirty / three | | Thirteen = 13, thirty = 30.
It's 9 ___. | o'clock | hours / clock | Il est 9 heures. | Heure pile : o'clock.
`
},
];

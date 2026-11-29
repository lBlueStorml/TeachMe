// Règles d'anglais, niveaux 2 et 3. Même format que grammar.js.
export default [
{
id: 'ing', level: 2, mins: 3, title: 'En ce moment : be + -ing', sub: 'Pour ce qui se passe maintenant. Les Anglais l\'utilisent tout le temps.',
body: `
Pour dire ce qu'on est **en train de faire**, on met **be + verbe en -ing**.
| Personne | Forme |
| I | **am** (I'm) work**ing** |
| you, we, they | **are** (you're…) work**ing** |
| he, she, it | **is** (she's…) work**ing** |
> I'm looking for the station. = Je cherche la gare. = aïm LOU-king for zeu STÈÏ-cheunn
> It's raining. = Il pleut. = its RÈÏ-ning
> We're waiting for the bus. = Nous attendons le bus. = ouir OUÈÏ-ting for zeu BEUS
# Comparer avec le présent simple
| Présent simple : habitude | Be + -ing : maintenant |
| I **work** in a bar. (c'est mon travail) | I'**m working** now. (là, maintenant) |
| It **rains** a lot here. (souvent) | It'**s raining**. (en ce moment) |
! Si tu peux dire « **en train de** » en français, utilise **-ing**.
? Les verbes **like, want, know, understand** ne prennent presque jamais -ing : I **understand**, pas I'm understanding.`,
ex: `
Look! It ___. | 's raining | rains / rain | Regarde ! Il pleut. | En ce moment : be + -ing.
I ___ for my phone. | 'm looking | look / looking | Je cherche mon téléphone. | Maintenant : am + -ing.
We ___ for the bus. | are waiting | wait / waits | Nous attendons le bus. | Avec we : are + -ing.
She usually ___ at 7. | gets up | is getting up / get up | Elle se lève d'habitude à 7 h. | Une habitude : présent simple.
I ___ you. | understand | am understanding / understanding | Je te comprends. | Understand ne prend pas -ing.
What ___ you doing? | are | do / is | Qu'est-ce que tu fais ? | Question : are + you + -ing.
`
},
{
id: 'passe', level: 2, mins: 4, title: 'Le passé : worked, went', sub: 'Pour raconter : hier, la semaine dernière. Pareil pour tout le monde.',
body: `
Le passé (**past simple**) est le même pour toutes les personnes. Pour les verbes réguliers, on ajoute **-ed**.
> I visited the museum. = J'ai visité le musée. = aï VI-zi-tid zeu miou-ZII-eum
> We stayed two nights. = Nous sommes restés deux nuits. = oui STÈÏD tou NAÏTS
> She called me. = Elle m'a appelé. = chii KOLD mi
# Les verbes irréguliers les plus utiles
| Verbe | Passé | Sens |
| go | **went** | aller |
| have | **had** | avoir |
| do | **did** | faire |
| see | **saw** | voir |
| eat | **ate** | manger |
| take | **took** | prendre |
| buy | **bought** | acheter |
| make | **made** | faire, fabriquer |
| get | **got** | obtenir, devenir |
| lose | **lost** | perdre |
| be | **was / were** | être |
! Le passé de **be** : I, he, she, it → **was** · you, we, they → **were**.
? Le **-ed** ne se dit pas toujours « èd » : worked = OUEURKT, called = KOLD. On dit « id » seulement après t ou d : visited, waited.
# Les mots du passé
**yesterday** (hier), **last night** (hier soir), **last week** (la semaine dernière), **two days ago** (il y a deux jours).`,
ex: `
Yesterday I ___ the museum. | visited | visit / visiting | Hier, j'ai visité le musée. | Hier : passé, -ed.
We ___ to the beach last week. | went | goed / go | Nous sommes allés à la plage la semaine dernière. | Go, went : irrégulier.
I ___ my passport! | lost | losed / lose | J'ai perdu mon passeport ! | Lose, lost : irrégulier.
She ___ tired yesterday. | was | were / is | Elle était fatiguée hier. | Avec she : was.
They ___ very nice. | were | was / are | Ils étaient très gentils. | Avec they : were.
I ___ a new bag. | bought | buyed / buy | J'ai acheté un nouveau sac. | Buy, bought : irrégulier.
We ___ fish last night. | ate | eated / eat | Nous avons mangé du poisson hier soir. | Eat, ate : irrégulier.
`
},
{
id: 'passe-neg', level: 2, mins: 3, title: 'Le passé : questions et négation', sub: 'Avec did. Et le verbe redevient tout simple.',
body: `
Au passé, **did** remplace do et does. Et le verbe revient à sa **forme de base**.
| Phrase | Non | Question |
| I went. | I **didn't go**. | **Did** you **go**? |
| She saw it. | She **didn't see** it. | **Did** she **see** it? |
> Did you sleep well? = Tu as bien dormi ? = did you SLIIP OUÈL
> I didn't understand. = Je n'ai pas compris. = aï DI-deunt eunn-deur-STÈND
> What did you say? = Qu'est-ce que tu as dit ? = ouat did you SÈÏ
! **Did** porte déjà le passé. Donc on ne met pas le verbe au passé une deuxième fois : Did you **went** est faux.
? Avec **be**, pas de did : **Was** it good? **Were** you there?`,
ex: `
___ you sleep well? | Did | Do / Were | Tu as bien dormi ? | Question au passé : did.
I didn't ___ him. | see | saw / seen | Je ne l'ai pas vu. | Après didn't, le verbe de base.
Did she ___ the bus? | take | took / taken | Elle a pris le bus ? | Après did, le verbe de base.
What did you ___? | say | said / says | Qu'est-ce que tu as dit ? | Après did, le verbe de base.
___ it expensive? | Was | Did / Were | C'était cher ? | Avec be : was, sans did.
We ___ go out last night. | didn't | don't / weren't | Nous ne sommes pas sortis hier soir. | Négation au passé : didn't.
`
},
{
id: 'futur', level: 2, mins: 3, title: 'Le futur : will et going to', sub: 'Deux façons, et les deux sont faciles.',
body: `
# Going to : ce qui est prévu
**be going to + verbe**, comme « je vais + verbe » en français.
> I'm going to visit Cusco. = Je vais visiter Cusco. = aïm GO-ing tou VI-zit KOUS-ko
> We're going to take the bus. = On va prendre le bus. = ouir GO-ing tou TÈÏK zeu BEUS
# Will : une décision sur le moment, une promesse
**will + verbe**, pareil pour tout le monde. Souvent raccourci en **'ll**.
> I'll take this one. = Je prends celui-ci. = aïl TÈÏK zis ouann
> I'll call you. = Je t'appellerai. = aïl KOL you
> It will be ok. = Ça va aller. = it ouil bii o-KÈÏ
! Au magasin ou au resto, quand tu décides : **I'll have** the fish (je vais prendre le poisson).
? Non : **won't** (will not). I won't forget = je n'oublierai pas.`,
ex: `
Tomorrow I'm going ___ visit the museum. | to | (rien) / for | Demain, je vais visiter le musée. | Going to + verbe.
I ___ take this one. | 'll | going / am | Je prends celui-ci. | Décision sur le moment : will.
We ___ going to take the train. | are | will / is | Nous allons prendre le train. | Be going to : we are.
I ___ have the chicken, please. | 'll | am / going | Je vais prendre le poulet. | Au resto : I'll have.
I ___ forget. | won't | willn't / don't will | Je n'oublierai pas. | Will not = won't.
It will ___ sunny tomorrow. | be | is / being | Il fera beau demain. | Will + verbe de base.
`
},
{
id: 'present-perfect', level: 2, mins: 4, title: 'Have been, have done : le present perfect', sub: 'Pour l\'expérience, le « déjà » et le « jamais ».',
body: `
**have / has + participe passé**. Ça ressemble au passé composé français, mais on l'utilise moins.
> I've been to Mexico. = Je suis déjà allé au Mexique. = aïv BIIN tou MÈK-si-ko
> Have you ever eaten ceviche? = Tu as déjà mangé du ceviche ? = hav you È-veur II-teunn sé-VI-tché
> I've lost my key. = J'ai perdu ma clé (et je ne l'ai toujours pas). = aïv LOST maï KII
# Quand l'utiliser
- L'expérience, sans dire quand : I've **been** to Peru.
- Avec **ever** (déjà, dans la vie) et **never** (jamais).
- Avec **just** (venir de) : I've **just** arrived (je viens d'arriver).
- Avec **already** (déjà) et **yet** (pas encore) : I haven't eaten **yet**.
| Avec une date précise | Sans date |
| I went to Lima **in 2024**. (passé) | I**'ve been** to Lima. (present perfect) |
! Dès que tu dis **quand** (yesterday, in May, last week), utilise le passé simple.
? « Je suis allé » se dit souvent **I've been** (et pas I've gone).`,
ex: `
I've ___ to Mexico. | been | went / go | Je suis déjà allé au Mexique. | L'expérience : have been.
Have you ___ eaten ceviche? | ever | never / yet | Tu as déjà mangé du ceviche ? | Déjà (dans la vie) : ever.
I've ___ arrived. | just | yet / ever | Je viens d'arriver. | Venir de : just.
I haven't eaten ___. | yet | already / just | Je n'ai pas encore mangé. | Pas encore : yet, à la fin.
I ___ to Lima in 2024. | went | have been / have gone | Je suis allé à Lima en 2024. | Avec une date : passé simple.
She ___ lost her phone. | has | have / is | Elle a perdu son téléphone. | Avec she : has.
I've ___ been to Asia. | never | ever / yet | Je ne suis jamais allé en Asie. | Jamais : never.
`
},
{
id: 'must', level: 2, mins: 3, title: 'Devoir : have to, must, should', sub: 'Ce qu\'il faut faire, et ce qu\'on conseille.',
body: `
| Anglais | Sens | Exemple |
| **have to** | devoir, être obligé | I **have to** go. |
| **must** | devoir (règle, panneau) | You **must** wear a helmet. |
| **should** | devrais (un conseil) | You **should** see a doctor. |
| **don't have to** | ne pas être obligé | You **don't have to** pay. |
| **mustn't** | interdit | You **mustn't** smoke here. |
> I have to go. = Je dois y aller. = aï HAV tou GO-ou
> You should try it. = Tu devrais goûter. = you choud TRAÏ it
> Do I have to pay? = Je dois payer ? = dou aï HAV tou PÈÏ
! À l'oral, **have to** est le plus courant. Avec he, she : **has to**.
? Attention : **don't have to** = ce n'est pas obligatoire. **Mustn't** = c'est interdit. Ce n'est pas pareil !`,
ex: `
I ___ go, sorry. | have to | must to / have | Je dois y aller, désolé. | Être obligé : have to.
You ___ see a doctor. | should | have / must to | Tu devrais voir un médecin. | Un conseil : should.
She ___ work tomorrow. | has to | have to / must to | Elle doit travailler demain. | Avec she : has to.
It's free, you ___ pay. | don't have to | mustn't / should | C'est gratuit, tu n'es pas obligé de payer. | Pas obligatoire : don't have to.
You ___ smoke here. | mustn't | don't have to / should | Il est interdit de fumer ici. | Interdit : mustn't.
Do I ___ to book? | have | must / should | Je dois réserver ? | Question : do I have to…
`
},
{
id: 'some-any', level: 2, mins: 3, title: 'Some, any, no : du, des, pas de', sub: 'Les mots pour les quantités.',
body: `
| Phrase | Mot | Exemple |
| Oui | **some** | I have **some** money. |
| Non | **any** | I don't have **any** money. |
| Question | **any** | Do you have **any** water? |
> I'd like some water. = Je voudrais de l'eau. = aïd laïk seum OUO-teur
> We don't have any rooms. = Nous n'avons plus de chambre. = oui dont hav È-ni ROUMZ
> Is there any milk? = Il y a du lait ? = iz zèr È-ni MILK
! Pour demander poliment, on garde **some** : Would you like **some** coffee?
# Les mots dérivés
| Some | Any | No |
| some**thing** (quelque chose) | any**thing** (quoi que ce soit) | **nothing** (rien) |
| some**one** (quelqu'un) | any**one** (n'importe qui) | **no one** (personne) |
| some**where** (quelque part) | any**where** (n'importe où) | **nowhere** (nulle part) |
> Anything else? = Autre chose ? = È-ni-thing ÈLS`,
ex: `
I'd like ___ water, please. | some | any / a | Je voudrais de l'eau. | Phrase positive : some.
Do you have ___ rooms? | any | some / a | Vous avez des chambres ? | Question : any.
We don't have ___ milk. | any | some / no | Nous n'avons pas de lait. | Négation : any.
I need ___ to help me. | someone | anyone / no one | J'ai besoin de quelqu'un pour m'aider. | Quelqu'un : someone.
___ else? | Anything | Something / Nothing | Autre chose ? | La question du vendeur : anything else.
There's ___ in the fridge. | nothing | anything / something not | Il n'y a rien dans le frigo. | Rien : nothing.
`
},
{
id: 'much-many', level: 2, mins: 2, title: 'Beaucoup : much, many, a lot of', sub: 'Ça dépend si on peut compter ou non.',
body: `
| On peut compter | On ne peut pas compter |
| **many** people, **many** bags | **much** money, **much** time |
| **a few** (quelques) | **a little** (un peu) |
| **a lot of** (les deux) | **a lot of** (les deux) |
> There are a lot of people. = Il y a beaucoup de monde. = zèr ar eu LOT ov PII-peul
> I don't have much time. = Je n'ai pas beaucoup de temps. = aï dont hav MEUTCH TAÏM
> A little sugar, please. = Un peu de sucre, s'il vous plaît. = eu LI-teul CHOU-gueur pliiz
! Dans le doute, dis **a lot of** : ça marche toujours.
? Pour dire « très » devant un adjectif, c'est **very** : very good. Pour « beaucoup » après un verbe, c'est **a lot** : I like it **a lot**.`,
ex: `
There are ___ people here. | a lot of | much / very | Il y a beaucoup de monde ici. | Dans le doute : a lot of.
I don't have ___ money. | much | many / a few | Je n'ai pas beaucoup d'argent. | L'argent ne se compte pas : much.
How ___ bags do you have? | many | much / lot | Combien de sacs as-tu ? | Les sacs se comptent : many.
Just ___ milk, please. | a little | a few / many | Juste un peu de lait. | Le lait ne se compte pas : a little.
I like it ___. | a lot | very / much of | Ça me plaît beaucoup. | Après le verbe : a lot.
It's ___ good. | very | a lot / much | C'est très bon. | Très + adjectif : very.
`
},
{
id: 'comparer', level: 2, mins: 3, title: 'Comparer : bigger, more expensive', sub: 'Plus que, le plus, aussi que.',
body: `
# Mots courts : -er et -est
| Mot | Plus | Le plus |
| cheap | cheap**er** | the cheap**est** |
| big | bigg**er** | the bigg**est** |
| easy | eas**ier** | the eas**iest** |
> It's cheaper. = C'est moins cher. = its TCHII-peur
> This is the biggest room. = C'est la plus grande chambre. = zis iz zeu BI-gueust ROUM
# Mots longs : more et most
> It's more expensive. = C'est plus cher. = its mor iks-PÈNN-siv
> the most beautiful beach = la plus belle plage = zeu MOST BIOU-ti-foul BIITCH
# Que, aussi que
- plus … **than** : bigger **than** Lima.
- aussi … **as** : as big **as** Lima.
| Irréguliers | Plus | Le plus |
| good | **better** | the **best** |
| bad | **worse** | the **worst** |
| far | **further** | the **furthest** |
! Pour « moins cher », on dit souvent **cheaper** (plus bon marché).`,
ex: `
This hotel is ___ than the other. | cheaper | more cheap / cheapest | Cet hôtel est moins cher que l'autre. | Mot court : -er.
It's ___ expensive. | more | most / -er | C'est plus cher. | Mot long : more.
This is the ___ pizza in town. | best | better / goodest | C'est la meilleure pizza de la ville. | Good, better, best.
Lima is bigger ___ Cusco. | than | that / as | Lima est plus grande que Cusco. | Que : than.
It's as hot ___ yesterday. | as | than / like | Il fait aussi chaud qu'hier. | Aussi que : as … as.
The weather is ___ today. | worse | worst / badder | Il fait plus mauvais aujourd'hui. | Bad, worse, worst.
It's the ___ beach. | most beautiful | beautifulest / more beautiful | C'est la plus belle plage. | Mot long : the most.
`
},
{
id: 'pronoms-objet', level: 2, mins: 2, title: 'Me, te, le : me, you, him', sub: 'Les pronoms après le verbe.',
body: `
| Sujet | Après le verbe | On dit |
| I | **me** | mi |
| you | **you** | you |
| he | **him** | him |
| she | **her** | heur |
| it | **it** | it |
| we | **us** | eus |
| they | **them** | zèm |
> Can you help me? = Vous pouvez m'aider ? = kann you HÈLP mi
> I love it. = J'adore ça. = aï LEUV it
> Call him. = Appelle-le. = KOL him
! Ces pronoms se mettent **après** le verbe, comme en anglais on dit « aide-moi » : help **me**.
? Après une préposition aussi : **for me** (pour moi), **with us** (avec nous).`,
ex: `
Can you help ___? | me | I / my | Vous pouvez m'aider ? | Après le verbe : me.
I know ___, he's my friend. | him | he / his | Je le connais, c'est mon ami. | Lui, après le verbe : him.
This is for ___. | you | your / you're | C'est pour toi. | Après for : you.
Come with ___! | us | we / our | Viens avec nous ! | Nous, après with : us.
I like Paloma. I'll call ___. | her | she / hers | J'aime bien Paloma. Je vais l'appeler. | Elle, après le verbe : her.
Where are my keys? I can't find ___. | them | they / their | Où sont mes clés ? Je ne les trouve pas. | Les : them.
`
},
{
id: 'verbes-prep', level: 2, mins: 3, title: 'Look for, wait for : les verbes à particule', sub: 'Un verbe + un petit mot = un nouveau sens.',
body: `
En anglais, on ajoute souvent un petit mot après le verbe. Il change le sens.
| Verbe | Sens |
| look **for** | chercher |
| look **at** | regarder |
| wait **for** | attendre |
| get **on** / get **off** | monter / descendre (bus, train) |
| get **up** | se lever |
| check **in** / check **out** | arriver / partir (hôtel) |
| pick **up** | aller chercher, ramasser |
| turn **on** / turn **off** | allumer / éteindre |
| find **out** | découvrir, apprendre |
| give **back** | rendre |
> I'm looking for my bag. = Je cherche mon sac. = aïm LOU-king for maï BAG
> We're waiting for a taxi. = On attend un taxi. = ouir OUÈÏ-ting for eu TAK-si
> Where do I get off? = Je descends où ? = ouèr dou aï guèt OF
! Apprends-les en entier, comme un seul mot : **wait for** = attendre.`,
ex: `
I'm looking ___ the station. | for | at / after | Je cherche la gare. | Chercher : look for.
We're waiting ___ the bus. | for | (rien) / at | Nous attendons le bus. | Attendre : wait for.
Where do I get ___? | off | out / down | Je descends où ? | Descendre d'un bus : get off.
Can you turn ___ the light? | off | out / down | Tu peux éteindre la lumière ? | Éteindre : turn off.
What time is check ___? | out | off / away | À quelle heure faut-il libérer la chambre ? | Partir de l'hôtel : check out.
Look ___ this! | at | for / to | Regarde ça ! | Regarder : look at.
`
},
{
id: 'adverbes-frequence', level: 2, mins: 2, title: 'Toujours, souvent, jamais', sub: 'Les mots de fréquence, et où les mettre.',
body: `
| Anglais | Sens |
| **always** | toujours |
| **usually** | d'habitude |
| **often** | souvent |
| **sometimes** | parfois |
| **rarely** | rarement |
| **never** | jamais |
On les met **avant le verbe**, mais **après be**.
> I usually get up at 7. = D'habitude, je me lève à 7 h. = aï YOU-jeu-li guèt EUP at SÈ-veunn
> She's always late. = Elle est toujours en retard. = chiiz OL-ouèïz LÈÏT
> I never eat meat. = Je ne mange jamais de viande. = aï NÈ-veur iit MIIT
? **Never** est déjà négatif : I never eat (pas I don't never eat).`,
ex: `
I ___ get up early. | always | always am / am always | Je me lève toujours tôt. | Avant le verbe.
She is ___ late. | often | often is / is often is | Elle est souvent en retard. | Après be.
I ___ eat meat. | never | don't never / not never | Je ne mange jamais de viande. | Never est déjà négatif.
We ___ go to the beach. | sometimes | sometime / some times | Nous allons parfois à la plage. | Parfois : sometimes.
___ I take the bus. | Usually | Usual / Use | D'habitude, je prends le bus. | D'habitude : usually.
`
},
{
id: 'conditionnel', level: 3, mins: 3, title: 'Would et could : la politesse', sub: 'Les deux mots qui rendent tout plus poli.',
body: `
| Anglais | Sens |
| **would like** | voudrais |
| **would you…?** | pourriez-vous, voudriez-vous…? |
| **could you…?** | pourriez-vous…? |
| **could I…?** | pourrais-je…? |
> Could you help me, please? = Pourriez-vous m'aider, s'il vous plaît ? = koud you HÈLP mi pliiz
> Would you like a drink? = Tu veux boire quelque chose ? = woud you laïk eu DRINNK
> Could I see the room? = Je pourrais voir la chambre ? = koud aï SII zeu ROUM
# Si…
**If** + passé, **would** + verbe : pour imaginer.
> If I had money, I would travel. = Si j'avais de l'argent, je voyagerais. = if aï had MEU-ni aï woud TRA-veul
! Le **l** ne se dit pas dans would, could, should : woud, koud, choud.`,
ex: `
___ you help me, please? | Could | Can't / Do | Pourriez-vous m'aider ? | Très poli : could you.
___ you like a coffee? | Would | Do / Will | Voulez-vous un café ? | Proposer : would you like.
___ I see the room? | Could | Would / Do | Je pourrais voir la chambre ? | Demander poliment : could I.
If I ___ money, I would travel. | had | have / would have | Si j'avais de l'argent, je voyagerais. | If + passé.
I'd ___ a table for two. | like | liked / likes | Je voudrais une table pour deux. | I would like.
`
},
{
id: 'duree', level: 3, mins: 3, title: 'Depuis : for, since, ago', sub: 'Parler du temps qui passe.',
body: `
| Mot | Sens | Exemple |
| **for** | pendant, depuis (une durée) | for two weeks |
| **since** | depuis (un point de départ) | since Monday |
| **ago** | il y a (dans le passé) | two days ago |
> I've been here for two weeks. = Je suis ici depuis deux semaines. = aïv biin HIIR for tou OUIIKS
> I've been here since Monday. = Je suis ici depuis lundi. = aïv biin HIIR sinns MEUNN-dèï
> I arrived three days ago. = Je suis arrivé il y a trois jours. = aï eu-RAÏVD THRII dèïz eu-GO-ou
> How long have you been here? = Tu es ici depuis combien de temps ? = haou LONG hav you biin HIIR
! **For** + combien de temps. **Since** + quand ça a commencé.
? « Je suis ici depuis 2 semaines » ne se dit pas I am here : on dit **I've been** here.`,
ex: `
I've been here ___ two weeks. | for | since / ago | Je suis ici depuis deux semaines. | Une durée : for.
I've been here ___ Monday. | since | for / ago | Je suis ici depuis lundi. | Un point de départ : since.
I arrived two days ___. | ago | since / for | Je suis arrivé il y a deux jours. | Il y a : ago.
How long ___ you been here? | have | are / do | Tu es là depuis combien de temps ? | Have you been…
We've been travelling ___ May. | since | for / from | Nous voyageons depuis mai. | Depuis mai : since.
`
},
{
id: 'used-to', level: 3, mins: 2, title: 'Used to : avant, je…', sub: 'Pour parler de ses anciennes habitudes.',
body: `
**used to + verbe** = « avant, je… » (et ce n'est plus vrai).
> I used to smoke. = Avant, je fumais. = aï YOUST tou SMO-ouk
> She used to live in Paris. = Avant, elle habitait à Paris. = chii YOUST tou LIV inn PA-riss
# À ne pas confondre
**be used to** = avoir l'habitude de.
> I'm used to the heat. = J'ai l'habitude de la chaleur. = aïm YOUST tou zeu HIIT
! Le **s** de used se dit **s**, pas z : YOUST.`,
ex: `
I ___ smoke, but I stopped. | used to | use to / am used to | Avant je fumais, mais j'ai arrêté. | Ancienne habitude : used to.
She used to ___ in Paris. | live | lived / living | Avant elle habitait à Paris. | Used to + verbe de base.
I'm used ___ the heat now. | to | for / at | J'ai l'habitude de la chaleur maintenant. | Avoir l'habitude : be used to.
`
},
{
id: 'passif', level: 3, mins: 2, title: 'Is made, was built : le passif', sub: 'Pour lire les panneaux et les visites guidées.',
body: `
Le passif : **be + participe passé**. On le lit partout.
> It was built in 1450. = Ça a été construit en 1450. = it ouaz BILT inn FIF-tiinn FIF-ti
> Breakfast is included. = Le petit-déjeuner est compris. = BRÈK-feust iz inn-KLOU-did
> English is spoken here. = On parle anglais ici. = INN-gliche iz SPO-keunn HIIR
> The road is closed. = La route est fermée. = zeu RO-oud iz KLO-ouzd
! Très utile pour comprendre : **is included** (compris), **is closed** (fermé), **is not allowed** (interdit).`,
ex: `
Breakfast is ___. | included | include / including | Le petit-déjeuner est compris. | Passif : be + participe.
The museum ___ built in 1900. | was | is / were | Le musée a été construit en 1900. | Au passé : was.
Smoking is not ___. | allowed | allow / allowing | Il est interdit de fumer. | Not allowed : interdit.
English is ___ here. | spoken | speak / speaking | On parle anglais ici. | Speak, spoke, spoken.
`
},
{
id: 'relatifs', level: 3, mins: 2, title: 'Qui, que : who, which, that', sub: 'Pour relier deux idées.',
body: `
| Mot | Pour | Exemple |
| **who** | une personne | the man **who** helped me |
| **which** | une chose | the bus **which** goes to Lima |
| **that** | les deux | the hotel **that** we booked |
| **where** | un lieu | the place **where** we met |
> The woman who works here is nice. = La femme qui travaille ici est gentille. = zeu OU-meunn hou OUEURKS hiir iz NAÏS
> The bus that goes to the airport. = Le bus qui va à l'aéroport. = zeu BEUS zat go-ouz tou zi ÈR-port
! Dans le doute, **that** marche presque toujours.`,
ex: `
The man ___ helped me was nice. | who | which / where | L'homme qui m'a aidé était gentil. | Une personne : who.
The bus ___ goes to Lima. | that | who / where | Le bus qui va à Lima. | Une chose : that ou which.
The restaurant ___ we ate was great. | where | which / who | Le restaurant où nous avons mangé était super. | Un lieu : where.
The hotel ___ we booked is far. | that | who / where | L'hôtel qu'on a réservé est loin. | Une chose : that.
`
},
{
id: 'faire', level: 3, mins: 3, title: 'Faire : do ou make ?', sub: 'Deux verbes pour un seul en français.',
body: `
| **make** : fabriquer, créer | **do** : une activité, une tâche |
| make a cake (faire un gâteau) | do the dishes (faire la vaisselle) |
| make a reservation (réserver) | do sport (faire du sport) |
| make a mistake (faire une erreur) | do homework (faire ses devoirs) |
| make friends (se faire des amis) | do the shopping (faire les courses) |
| make noise (faire du bruit) | do me a favor (rends-moi service) |
> I made a mistake. = Je me suis trompé. = aï MÈÏD eu mis-TÈÏK
> What do you do? = Qu'est-ce que tu fais dans la vie ? = ouat dou you DOU
# Et sans do ni make
| Français | Anglais |
| faire du vélo | **go** cycling |
| faire une promenade | **go** for a walk |
| faire la queue | **queue**, **wait** in line |
| il fait beau | **it's** sunny |
| faire ses valises | **pack** |
! Pour une **activité** : do ou go. Pour quelque chose qu'on **crée** : make.`,
ex: `
I made a ___. | mistake | sport / homework | Je me suis trompé. | Make a mistake.
Can I ___ a reservation? | make | do / have | Je peux faire une réservation ? | Make a reservation.
I ___ sport every day. | do | make / play | Je fais du sport tous les jours. | Do sport.
Let's ___ for a walk. | go | do / make | Allons faire une promenade. | Go for a walk.
It's ___ today. | sunny | doing sun / making beautiful | Il fait beau aujourd'hui. | Le temps : it's sunny.
I have to ___ my bag. | pack | make / do | Je dois faire mon sac. | Faire ses bagages : pack.
`
},
{
id: 'tags', level: 3, mins: 2, title: 'N\'est-ce pas ? : isn\'t it, right', sub: 'Les petites questions à la fin des phrases.',
body: `
Les Anglais finissent souvent leurs phrases par une petite question, comme « hein ? » ou « n'est-ce pas ? ».
> It's beautiful, isn't it? = C'est beau, hein ? = its BIOU-ti-foul IZ-eunt it
> You're French, aren't you? = Tu es français, c'est ça ? = yor FRÈNTCH ARNT you
> You like it, don't you? = Ça te plaît, non ? = you LAÏK it DONT you
! Le plus simple pour toi : finis par **right?** Ça marche dans tous les cas : You're French, right?`,
ex: `
It's hot, ___ it? | isn't | doesn't / is | Il fait chaud, hein ? | It is → isn't it.
You speak English, ___ you? | don't | aren't / do | Tu parles anglais, non ? | You speak → don't you.
The easiest way: You're French, ___? | right | yes / ok not | Tu es français, c'est ça ? | Right? marche partout.
`
},
{
id: 'faux-sens', level: 3, mins: 3, title: 'Mots qui piègent les Français', sub: 'Petites erreurs fréquentes, faciles à éviter.',
body: `
| On veut dire | Ne dis pas | Dis |
| Je suis d'accord. | I am agree | I **agree** |
| J'ai 30 ans. | I have 30 years | I**'m** 30 |
| Ça dépend **de** | It depends of | It depends **on** |
| Je suis ici depuis… | I am here since | I**'ve been** here **for**… |
| Les informations | the informations | the **information** |
| Les conseils | advices | **advice** |
| J'ai oublié **de** | I forgot of | I forgot **to** |
| Expliquer **à** quelqu'un | explain me | explain **to** me |
| Il fait froid | it makes cold | it**'s** cold |
| J'ai froid | I have cold | I**'m** cold |
> I agree. = Je suis d'accord. = aï eu-GRII
> Can you explain to me? = Vous pouvez m'expliquer ? = kann you iks-PLÈÏN tou mi
? **Information**, **advice**, **luggage** (bagages) et **money** ne prennent **jamais** de s.`,
ex: `
I ___ with you. | agree | am agree / agree me | Je suis d'accord avec toi. | Agree est un verbe : I agree.
It depends ___ the weather. | on | of / from | Ça dépend du temps. | Depend on.
I need some ___. | information | informations / an information | J'ai besoin d'informations. | Information ne prend pas de s.
Can you explain ___ me? | to | (rien) / at | Pouvez-vous m'expliquer ? | Explain to.
I have a lot of ___. | luggage | luggages / a luggage | J'ai beaucoup de bagages. | Luggage ne prend pas de s.
It's ___ today. | cold | making cold / doing cold | Il fait froid aujourd'hui. | Le temps : it's.
`
},
{
id: 'anglais-americain', level: 3, mins: 2, title: 'Anglais et américain', sub: 'Quelques mots changent. Les deux sont compris partout.',
body: `
| Français | Angleterre | États-Unis |
| les toilettes | **toilet**, loo | **restroom**, bathroom |
| l'addition | **bill** | **check** |
| l'appartement | **flat** | **apartment** |
| l'ascenseur | **lift** | **elevator** |
| les frites | **chips** | **fries** |
| les chips | **crisps** | **chips** |
| le métro | **underground**, tube | **subway** |
| le rez-de-chaussée | **ground floor** | **first floor** |
| le portable | **mobile** | **cell phone** |
| la file d'attente | **queue** | **line** |
| l'essence | **petrol** | **gas** |
| un billet aller-retour | **return** | **round trip** |
! En voyage, tu peux utiliser l'un ou l'autre : tout le monde comprend.
? **First floor** veut dire 1er étage en Angleterre, mais **rez-de-chaussée** aux États-Unis !`,
ex: `
Aux États-Unis, l'addition se dit ___ | check | bill / note | | Check aux États-Unis, bill en Angleterre.
En Angleterre, l'ascenseur se dit ___ | lift | elevator / up | | Lift en Angleterre.
Aux États-Unis, les frites se disent ___ | fries | chips / crisps | | Fries aux États-Unis.
Aux États-Unis, les toilettes se disent ___ | restroom | toilet room / WC | | Restroom, ou bathroom.
`
},
];

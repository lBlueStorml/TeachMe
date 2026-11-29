// Règles d'espagnol, niveau 1.
// Corps : # titre, ! astuce, ? attention, > exemple = traduction, - liste, | tableau |
// Exercices : phrase avec ___ | bonne réponse | mauvaises (séparées par /) | traduction | explication
export default [
{
id: 'lire', level: 1, mins: 3, title: 'Lire l\'espagnol', sub: 'Bonne nouvelle : en espagnol, on lit presque tout comme ça s\'écrit.',
body: `
En espagnol, **chaque lettre se prononce**, même à la fin du mot. Il n'y a presque pas de lettres muettes, sauf le h.
# Les lettres qui changent
| Lettre | Se lit | Exemple |
| h | muet | hola = o-la |
| j | kh (comme un r raclé) | jamón = kha-MONN |
| g + e, i | kh | gente = KHÈNN-té |
| ll | y | calle = KA-yé |
| ñ | gn | niño = NI-gno |
| u | ou | uno = OU-no |
| e | é | leche = LÉ-tché |
| z | s | zapato = sa-PA-to |
| c + e, i | s | cerveza = sèr-BÉ-sa |
| v | b | vino = BI-no |
| ch | tch | noche = NO-tché |
| rr | r roulé fort | perro = PÉ-rro |
! Le u ne se prononce pas dans **que, qui, gue, gui** : queso = KÉ-so, guitarra = gui-TA-rra.
# La syllabe forte
Dans l'appli, la syllabe forte est **en gras**. Il y a une règle simple :
- Le mot finit par une voyelle, n ou s : on appuie sur l'**avant-dernière** syllabe. ca·**SA**… non : **CA**-sa.
- Sinon : on appuie sur la **dernière**. ho-**TEL**, ciu-**DAD**.
- Un accent écrit (á, é, í, ó, ú) gagne toujours : ca-**FÉ**, **MÚ**-si-ca.
? Le n et le m ne font jamais « an » ou « on » comme en français. Cuenta se lit kouènn-ta, avec un n bien prononcé.`,
ex: `
« Hola » : le h se prononce ? ___ | Non | Oui / Un peu | | Le h est toujours muet en espagnol.
« calle » se lit ___ | KA-yé | KA-lé / KAL | la rue | Le double l se lit comme un y.
« jamón » se lit ___ | kha-MONN | ja-MONN / ja-mon | jambon | Le j se lit comme un r raclé.
« queso » se lit ___ | KÉ-so | KOUÉ-so / KÉ-zo | fromage | Le u est muet dans que et qui.
« niño » se lit ___ | NI-gno | NI-no / NINN-yo | enfant | Le ñ se lit comme gn.
« vino » se lit ___ | BI-no | VI-no / VINN-o | vin | Le v se lit presque comme un b.
« cerveza » se lit ___ | sèr-BÉ-sa | kèr-VÉ-za / chèr-BÉ-za | bière | c devant e se lit s, z se lit s.
Dans « hotel », on appuie sur ___ | tel | ho / les deux | hôtel | Le mot finit par l (ni voyelle, ni n, ni s) : la dernière syllabe.
`
},
{
id: 'genre', level: 1, mins: 3, title: 'Masculin et féminin : el, la', sub: 'Chaque nom a un genre, comme en français.',
body: `
# La règle
- Le nom finit par **-o** : il est presque toujours masculin. On met **el**.
- Le nom finit par **-a** : il est presque toujours féminin. On met **la**.
> **el** libro = le livre
> **la** casa = la maison
! Souvent, c'est le même genre qu'en français. Mais pas toujours : **la** leche (le lait), **el** coche (la voiture).
# Les pièges à connaître
- **el** día (le jour), **el** mapa (la carte), **el** problema, **el** idioma (la langue) : masculins malgré le -a.
- **la** mano (la main), **la** foto, **la** moto : féminins malgré le -o.
- Les mots en **-ción** sont féminins : **la** estación, **la** habitación.
- Les mots en **-dad** sont féminins : **la** ciudad, **la** verdad.
# Au pluriel
| | Singulier | Pluriel |
| masculin | el | los |
| féminin | la | las |
> **los** libros = les livres
> **las** casas = les maisons`,
ex: `
___ casa | la | el / los | la maison | Casa finit par -a : féminin.
___ libro | el | la / las | le livre | Libro finit par -o : masculin.
___ día | el | la / las | le jour | Exception : día est masculin.
___ mano | la | el / los | la main | Exception : mano est féminin.
___ habitación | la | el / los | la chambre | Les mots en -ción sont féminins.
___ ciudad | la | el / lo | la ville | Les mots en -dad sont féminins.
___ problema | el | la / las | le problème | Exception : problema est masculin.
___ playas | las | los / la | les plages | Féminin pluriel : las.
___ amigos | los | las / el | les amis | Masculin pluriel : los.
`
},
{
id: 'pluriel', level: 1, mins: 2, title: 'Le pluriel', sub: 'Comme en français, on ajoute un s. Mais ici, on l\'entend !',
body: `
# La règle
- Le mot finit par une **voyelle** : on ajoute **-s**.
> casa → casa**s** = maison → maisons
- Le mot finit par une **consonne** : on ajoute **-es**.
> ciudad → ciudad**es** = ville → villes
> hotel → hotel**es** = hôtel → hôtels
! Le s final se prononce toujours : casas = KA-sas.
? Un mot en **-z** change le z en c : lápiz → lápi**ces** (crayons), vez → ve**ces** (fois).
# Les adjectifs aussi
L'adjectif suit le nom au pluriel :
> los chicos simpático**s** = les garçons sympas
> las playas bonita**s** = les jolies plages`,
ex: `
una casa, dos ___ | casas | cases / casa | une maison, deux maisons | Voyelle à la fin : on ajoute -s.
un hotel, dos ___ | hoteles | hotels / hotel | un hôtel, deux hôtels | Consonne à la fin : on ajoute -es.
una ciudad, dos ___ | ciudades | ciudads / ciudad | une ville, deux villes | Consonne à la fin : -es.
una vez, dos ___ | veces | vezes / vezs | une fois, deux fois | Le z devient c : veces.
un amigo, tres ___ | amigos | amigoes / amigo | un ami, trois amis | Voyelle : -s.
Las playas son ___ | bonitas | bonita / bonitos | Les plages sont jolies. | L'adjectif s'accorde : féminin pluriel.
`
},
{
id: 'un', level: 1, mins: 2, title: 'Un, une, des', sub: 'Les articles indéfinis.',
body: `
| | Singulier | Pluriel |
| masculin | un | unos |
| féminin | una | unas |
> **un** café = un café
> **una** cerveza = une bière
> **unos** amigos = des amis (quelques amis)
! Très souvent, on ne met **rien** là où le français met « des » ou « du » : Quiero agua = Je veux **de l'**eau. Tengo amigos aquí = J'ai **des** amis ici.
? « Un » dans un nombre devant un nom masculin : **un** café, **veintiún** años. Seul, on dit **uno** : « ¿Cuántos? — Uno. »`,
ex: `
Quiero ___ café. | un | una / uno | Je veux un café. | Café est masculin : un.
Quiero ___ cerveza. | una | un / uno | Je veux une bière. | Cerveza est féminin : una.
Tengo ___ amigos en Lima. | unos | unas / uno | J'ai quelques amis à Lima. | Masculin pluriel : unos.
¿Cuántos? — ___. | Uno | Un / Una | Combien ? — Un. | Seul, sans nom : uno.
Quiero ___ agua, por favor. | (rien) | un / una | Je veux de l'eau, s'il vous plaît. | Pas d'article pour « de l'eau » : Quiero agua.
`
},
{
id: 'adjectifs', level: 1, mins: 3, title: 'Les adjectifs', sub: 'Ils s\'accordent, et se mettent souvent après le nom.',
body: `
# L'accord
- -o pour le masculin, -a pour le féminin : un chico **alto**, una chica **alta**.
- Les adjectifs en **-e** ou en consonne ne changent pas : un hombre **amable**, una mujer **amable**.
- Au pluriel, on ajoute -s ou -es : chicos alto**s**, mujeres amable**s**.
# La place
Comme en français, l'adjectif se met en général **après** le nom.
> una ciudad **bonita** = une jolie ville
> un hotel **barato** = un hôtel bon marché
> el vino **tinto** = le vin rouge
! Les nationalités n'ont pas de majuscule : soy **francés**, ella es **francesa**.
? **Bueno** et **malo** perdent le o devant un nom masculin : un **buen** día, un **mal** momento.`,
ex: `
Una chica ___ | alta | alto / altos | Une fille grande | Féminin : -a.
Unos hoteles ___ | baratos | barato / baratas | Des hôtels bon marché | Masculin pluriel : -os.
Una mujer ___ | amable | amabla / amablo | Une femme gentille | Les adjectifs en -e ne changent pas.
Ella es ___ | francesa | francés / francesas | Elle est française. | Féminin : francesa.
Que tengas un ___ día. | buen | bueno / buena | Bonne journée. | Bueno devient buen devant un nom masculin.
Una ciudad ___ | bonita | bonito / bonitas | Une jolie ville | Féminin singulier.
`
},
{
id: 'ser', level: 1, mins: 3, title: 'Ser : être (ce que c\'est)', sub: 'Le premier des deux verbes « être ».',
body: `
**Ser** sert à dire **ce que quelque chose est** : son identité, ce qui ne change pas.
| Personne | Ser |
| yo (je) | **soy** |
| tú (tu) | **eres** |
| él, ella, usted (il, elle, vous poli) | **es** |
| nosotros (nous) | **somos** |
| ellos, ellas, ustedes (ils, elles, vous) | **son** |
# Quand on l'utilise
- Qui on est, son nom : **Soy** Kevin.
- Son origine : **Soy** de Francia.
- Son métier : **Soy** ingeniero.
- La description : Ella **es** simpática.
- L'heure et le prix : **Son** las tres. **Son** diez dólares.
> Soy francés. = Je suis français.
> Es muy caro. = C'est très cher.
> Somos amigos. = Nous sommes amis.
! Pour retenir : **ser = l'essentiel**, ce que c'est.`,
ex: `
Yo ___ francés. | soy | estoy / es | Je suis français. | L'origine : ser.
Ella ___ muy simpática. | es | está / eres | Elle est très sympa. | Le caractère : ser.
Nosotros ___ amigos. | somos | estamos / son | Nous sommes amis. | L'identité : ser.
¿De dónde ___ tú? | eres | estás / es | D'où es-tu ? | L'origine : ser.
___ las tres. | Son | Es / Están | Il est trois heures. | L'heure : ser, au pluriel à partir de deux heures.
Mi padre ___ médico. | es | está / soy | Mon père est médecin. | Le métier : ser.
Ellos ___ de México. | son | están / somos | Ils sont du Mexique. | L'origine : ser.
`
},
{
id: 'estar', level: 1, mins: 3, title: 'Estar : être (comment, où)', sub: 'Le deuxième verbe « être » : l\'état et le lieu.',
body: `
**Estar** sert à dire **comment** on est, ou **où** on est. Ce qui peut changer.
| Personne | Estar |
| yo | **estoy** |
| tú | **estás** |
| él, ella, usted | **está** |
| nosotros | **estamos** |
| ellos, ellas, ustedes | **están** |
# Quand on l'utilise
- Le lieu : **Estoy** en Lima. ¿Dónde **está** el baño?
- L'état, l'humeur : **Estoy** cansado. **Estoy** bien.
- Le goût d'un plat : La sopa **está** rica.
> ¿Cómo estás? = Comment vas-tu ?
> Estoy cansado. = Je suis fatigué.
> El hotel está cerca. = L'hôtel est près.
! Pour retenir : **estar = État et Endroit**.`,
ex: `
Yo ___ cansado. | estoy | soy / está | Je suis fatigué. | Un état : estar.
¿Dónde ___ el baño? | está | es / están | Où sont les toilettes ? | Un lieu : estar.
Nosotros ___ en Cuba. | estamos | somos / están | Nous sommes à Cuba. | Un lieu : estar.
¿Cómo ___ tú? | estás | eres / está | Comment vas-tu ? | Un état : estar.
La sopa ___ muy rica. | está | es / estoy | La soupe est très bonne. | Le goût d'un plat qu'on mange : estar.
Ellos ___ enfermos. | están | son / estamos | Ils sont malades. | Un état : estar.
`
},
{
id: 'ser-estar', level: 1, mins: 3, title: 'Ser ou estar ?', sub: 'Une seule question à se poser.',
body: `
| SER | ESTAR |
| Ce que c'est | Comment ou où c'est |
| identité, origine, métier | lieu, humeur, état |
| caractère, description | là, maintenant |
! Pour retenir : **Estar = État et Endroit**. Tout le reste, c'est ser.
# Le même adjectif peut changer de sens
> Es aburrido. = Il est ennuyeux. (c'est sa nature)
> Está aburrido. = Il s'ennuie. (en ce moment)
> Es listo. = Il est intelligent.
> Está listo. = Il est prêt.
> Es rico. = Il est riche.
> Está rico. = C'est délicieux.
? Un événement (une fête, un concert) se dit avec **ser** même pour le lieu : La fiesta **es** en mi casa.`,
ex: `
___ francés. | Soy | Estoy / Está | Je suis français. | L'origine : ser.
___ en Lima. | Estoy | Soy / Es | Je suis à Lima. | Un endroit : estar.
Mi hermana ___ enferma. | está | es / son | Ma sœur est malade. | Un état : estar.
Mi hermana ___ profesora. | es | está / son | Ma sœur est professeure. | Le métier : ser.
El café ___ frío. | está | es / son | Le café est froid. | L'état du café maintenant : estar.
La playa ___ muy bonita. | es | está / son | La plage est très belle. | Description de la plage : ser.
¿Ya ___ listo? On y va ? | estás | eres / es | Tu es prêt ? | Prêt : estar listo.
Tú ___ muy inteligente. | eres | estás / es | Tu es très intelligent. | Le caractère : ser.
La fiesta ___ en la playa. | es | está / son | La fête est sur la plage. | Un événement : ser, même pour le lieu.
`
},
{
id: 'hay', level: 1, mins: 2, title: 'Hay : il y a', sub: 'Un seul mot, qui ne change jamais.',
body: `
**Hay** veut dire **il y a**. Il ne change pas, au singulier comme au pluriel.
> Hay un banco aquí. = Il y a une banque ici.
> Hay muchos turistas. = Il y a beaucoup de touristes.
> ¿Hay wifi? = Il y a le wifi ?
> No hay agua caliente. = Il n'y a pas d'eau chaude.
! Pour demander si quelque chose existe : **¿Hay…?** C'est l'une des questions les plus utiles en voyage.
# Hay ou está ?
- **Hay** : pour dire qu'une chose existe (on ne sait pas encore où). **¿Hay** un cajero cerca?
- **Está** : pour dire où est une chose précise, déjà connue. ¿Dónde **está** el cajero?`,
ex: `
¿___ wifi aquí? | Hay | Está / Es | Il y a le wifi ici ? | Il y a : hay.
No ___ agua caliente. | hay | está / es | Il n'y a pas d'eau chaude. | Hay, même à la forme négative.
___ muchos turistas. | Hay | Están / Hayan | Il y a beaucoup de touristes. | Hay ne change pas au pluriel.
¿Dónde ___ el baño? | está | hay / es | Où sont les toilettes ? | Une chose précise et connue : está.
¿___ un cajero cerca? | Hay | Está / Es | Il y a un distributeur près d'ici ? | On cherche si ça existe : hay.
`
},
{
id: 'tener', level: 1, mins: 3, title: 'Tener : avoir', sub: 'Et toutes les expressions où on « a » faim, froid, peur…',
body: `
| Personne | Tener |
| yo | **tengo** |
| tú | **tienes** |
| él, ella, usted | **tiene** |
| nosotros | **tenemos** |
| ellos, ellas, ustedes | **tienen** |
> Tengo un hermano. = J'ai un frère.
> ¿Tienes tiempo? = Tu as le temps ?
# Avec tener, comme en français
- **Tengo** hambre = j'ai faim
- **Tengo** sed = j'ai soif
- **Tengo** frío, calor = j'ai froid, chaud
- **Tengo** miedo = j'ai peur
- **Tengo** 30 años = j'ai 30 ans
# Tener que : devoir
**Tener que** + verbe = devoir faire quelque chose.
> Tengo que irme. = Je dois partir.
> Tienes que probarlo. = Tu dois goûter ça.`,
ex: `
Yo ___ hambre. | tengo | tiene / tienes | J'ai faim. | Yo : tengo.
¿___ hermanos? (tu) | Tienes | Tengo / Tiene | Tu as des frères et sœurs ? | Tú : tienes.
Nosotros ___ frío. | tenemos | tienen / tengo | Nous avons froid. | Nosotros : tenemos.
Tengo treinta ___. | años | anos / edad | J'ai trente ans. | Années : años, avec le ñ !
Tengo ___ irme. | que | de / a | Je dois partir. | Devoir : tener que.
Ella ___ miedo. | tiene | tienes / tienen | Elle a peur. | Ella : tiene.
`
},
{
id: 'pronoms', level: 1, mins: 2, title: 'Je, tu, il… souvent inutiles', sub: 'En espagnol, la fin du verbe suffit à savoir qui parle.',
body: `
| Français | Espagnol |
| je | yo |
| tu | tú |
| il, elle | él, ella |
| vous (poli) | usted |
| nous | nosotros (nosotras pour des filles) |
| vous (en Espagne) | vosotros |
| ils, elles | ellos, ellas |
| vous (plusieurs) | ustedes |
# On les enlève souvent
La terminaison du verbe dit déjà qui parle. Donc on dit simplement :
> Hablo español. = Je parle espagnol.
> ¿Hablas inglés? = Tu parles anglais ?
> Somos franceses. = Nous sommes français.
! On garde le pronom pour insister ou comparer : **Yo** soy francés, y **tú**?
? **Tú** avec accent = tu. **Tu** sans accent = ton, ta. Tú tienes **tu** mochila.`,
ex: `
___ hablo un poco de español. (insister sur je) | Yo | Tú / Él | Moi, je parle un peu espagnol. | Je : yo.
¿Y ___? (toi) | tú | tu / te | Et toi ? | Toi : tú avec accent.
Es ___ mochila. (ta) | tu | tú / te | C'est ton sac. | Ton, ta : tu sans accent.
¿Usted ___ inglés? | habla | hablas / hablo | Vous parlez anglais ? | Usted se conjugue comme él : habla.
___ somos franceses. | Nosotros | Ellos / Ustedes | Nous sommes français. | Somos va avec nosotros.
`
},
{
id: 'usted', level: 1, mins: 3, title: 'Tú, usted, ustedes', sub: 'Tutoyer ou vouvoyer ?',
body: `
- **Tú** : pour tutoyer (amis, jeunes, voyageurs).
- **Usted** : pour vouvoyer une personne (personnes âgées, policier, serveur dans un lieu chic).
- **Ustedes** : pour parler à **plusieurs personnes**, que tu les tutoies ou non.
! **Usted se conjugue comme él / ella** : ¿Cómo **está** usted? ¿De dónde **es** usted?
? **Vosotros** n'est utilisé qu'en Espagne. En Amérique latine, on dit toujours **ustedes**. Pas besoin de l'apprendre pour ton voyage !
# Les deux formes côte à côte
| Tú | Usted |
| ¿Cómo estás? | ¿Cómo está? |
| ¿Hablas inglés? | ¿Habla inglés? |
| ¿Puedes ayudarme? | ¿Puede ayudarme? |
| Tu mochila | Su mochila |
! En cas de doute avec un inconnu, commence par **usted**. Si on te tutoie, fais pareil.
? En Argentine, en Uruguay et en partie en Amérique centrale, on dit **vos** au lieu de tú : vos **sos** (tu es), vos **tenés** (tu as). Tu le comprendras facilement.`,
ex: `
(à un policier) ¿Cómo ___ usted? | está | estás / están | Comment allez-vous ? | Usted se conjugue comme él : está.
(à un ami) ¿Hablas ___? | inglés | ingleses / inglesa | Tu parles anglais ? | Sujet facile : on vérifie que tu suis.
(à un groupe) ¿De dónde son ___? | ustedes | usted / tú | D'où venez-vous ? | Plusieurs personnes : ustedes.
(à une dame âgée) ¿___ ayudarme? | Puede | Puedes / Pueden | Pouvez-vous m'aider ? | Usted : puede.
(à un ami) ¿___ ayudarme? | Puedes | Puede / Pueden | Tu peux m'aider ? | Tú : puedes.
`
},
{
id: 'present-ar', level: 1, mins: 3, title: 'Le présent des verbes en -ar', sub: 'La moitié des verbes espagnols. Et ils sont réguliers.',
body: `
On enlève **-ar** et on ajoute la terminaison. Exemple : **hablar** (parler) → habl-.
| Personne | Terminaison | Hablar |
| yo | -o | habl**o** |
| tú | -as | habl**as** |
| él, ella, usted | -a | habl**a** |
| nosotros | -amos | habl**amos** |
| ellos, ustedes | -an | habl**an** |
> Hablo francés. = Je parle français.
> ¿Dónde trabajas? = Où travailles-tu ?
> Viajamos mucho. = Nous voyageons beaucoup.
! Pour retenir : **o, as, a, amos, an**. Le **o** final veut toujours dire « je ».
# D'autres verbes en -ar, tous pareils
- trabajar (travailler), viajar (voyager), tomar (prendre), comprar (acheter), llegar (arriver), buscar (chercher), necesitar (avoir besoin), pagar (payer), esperar (attendre).`,
ex: `
Yo ___ francés. (hablar) | hablo | habla / hablas | Je parle français. | Yo : -o.
¿Tú ___ mucho? (viajar) | viajas | viaja / viajo | Tu voyages beaucoup ? | Tú : -as.
Ella ___ en un hotel. (trabajar) | trabaja | trabajo / trabajan | Elle travaille dans un hôtel. | Ella : -a.
Nosotros ___ un taxi. (tomar) | tomamos | toman / tomo | Nous prenons un taxi. | Nosotros : -amos.
Ellos ___ mañana. (llegar) | llegan | llega / llegamos | Ils arrivent demain. | Ellos : -an.
Yo ___ el bus. (esperar) | espero | espera / esperas | J'attends le bus. | Yo : -o.
¿Cuánto ___ usted? (necesitar) | necesita | necesitas / necesito | De combien avez-vous besoin ? | Usted, comme él : -a.
`
},
{
id: 'present-er-ir', level: 1, mins: 3, title: 'Le présent des verbes en -er et -ir', sub: 'Presque pareil, avec un e à la place du a.',
body: `
| Personne | -er : comer (manger) | -ir : vivir (vivre) |
| yo | com**o** | viv**o** |
| tú | com**es** | viv**es** |
| él, ella, usted | com**e** | viv**e** |
| nosotros | com**emos** | viv**imos** |
| ellos, ustedes | com**en** | viv**en** |
! La seule différence entre -er et -ir : **nosotros** (comemos, vivimos).
> No como carne. = Je ne mange pas de viande.
> ¿Dónde vives? = Où habites-tu ?
> Bebemos agua. = Nous buvons de l'eau.
# Des verbes utiles
- -er : comer (manger), beber (boire), leer (lire), aprender (apprendre), comprender (comprendre), vender (vendre).
- -ir : vivir (vivre, habiter), escribir (écrire), abrir (ouvrir), subir (monter), recibir (recevoir).`,
ex: `
Yo no ___ carne. (comer) | como | come / comes | Je ne mange pas de viande. | Yo : -o.
¿Dónde ___ tú? (vivir) | vives | vive / vivo | Où habites-tu ? | Tú : -es.
Nosotros ___ en París. (vivir) | vivimos | vivemos / viven | Nous habitons à Paris. | Verbe en -ir : -imos.
Nosotros ___ mucho. (comer) | comemos | comimos / comen | Nous mangeons beaucoup. | Verbe en -er : -emos.
Ella ___ un libro. (leer) | lee | lees / leo | Elle lit un livre. | Ella : -e.
¿A qué hora ___ la tienda? (abrir) | abre | abres / abren | À quelle heure ouvre la boutique ? | La tienda = ella : -e.
Ellos ___ cerveza. (beber) | beben | bebe / bebemos | Ils boivent de la bière. | Ellos : -en.
`
},
{
id: 'negation', level: 1, mins: 2, title: 'Dire non : la négation', sub: 'Plus simple qu\'en français : un seul mot, avant le verbe.',
body: `
On met **no** devant le verbe. C'est tout. Pas de « pas ».
> No hablo inglés. = Je ne parle pas anglais.
> No entiendo. = Je ne comprends pas.
> No tengo dinero. = Je n'ai pas d'argent.
# Les autres mots négatifs
| Espagnol | Français |
| nada | rien |
| nadie | personne |
| nunca | jamais |
| tampoco | non plus |
| ningún, ninguna | aucun, aucune |
! Comme en français, on garde **no** avant le verbe : **No** tengo **nada** = je n'ai rien. **No** hay **nadie** = il n'y a personne.
> No como nunca carne. = Je ne mange jamais de viande.
> Yo tampoco. = Moi non plus.`,
ex: `
___ entiendo. | No | Nada / Nunca | Je ne comprends pas. | Négation simple : no.
No tengo ___. | nada | nadie / nunca | Je n'ai rien. | Rien : nada.
No hay ___ en la recepción. | nadie | nada / nunca | Il n'y a personne à la réception. | Personne : nadie.
No bebo ___ alcohol. | nunca | nadie / nada | Je ne bois jamais d'alcool. | Jamais : nunca.
— No me gusta. — A mí ___. | tampoco | también / nunca | — Je n'aime pas. — Moi non plus. | Non plus : tampoco.
`
},
{
id: 'questions', level: 1, mins: 3, title: 'Poser une question', sub: 'Les mots pour questionner, et le point d\'interrogation à l\'envers.',
body: `
En espagnol, on met **¿** au début et **?** à la fin. Pareil pour **¡ !**.
Pour une question oui/non, on garde la phrase telle quelle et on monte la voix :
> ¿Tienes wifi? = Tu as le wifi ?
# Les mots pour questionner
Ils ont tous un **accent** dans une question.
| Espagnol | Français |
| ¿Qué? | Quoi ? Que ? |
| ¿Quién? | Qui ? |
| ¿Dónde? | Où ? |
| ¿Adónde? | Où (vers où) ? |
| ¿Cuándo? | Quand ? |
| ¿Cómo? | Comment ? |
| ¿Cuánto? | Combien ? |
| ¿Por qué? | Pourquoi ? |
| ¿Cuál? | Lequel ? Quel ? |
> ¿Qué es esto? = Qu'est-ce que c'est ?
> ¿Cuánto cuesta? = Combien ça coûte ?
> ¿Adónde vas? = Où vas-tu ?
! **¿Por qué?** (pourquoi, en deux mots) → **porque** (parce que, en un mot).
? « Quel » devant un nom se dit souvent **¿qué?** : ¿**Qué** hora es? Mais « quel est » se dit **¿cuál es?** : ¿**Cuál** es tu nombre?`,
ex: `
¿___ cuesta? | Cuánto | Cómo / Qué | Combien ça coûte ? | Combien : cuánto.
¿___ está el baño? | Dónde | Cuándo / Cómo | Où sont les toilettes ? | Où : dónde.
¿___ te llamas? | Cómo | Qué / Cuál | Comment tu t'appelles ? | Comment : cómo.
¿___ llega el bus? | Cuándo | Dónde / Cuánto | Quand arrive le bus ? | Quand : cuándo.
¿___ es tu número? | Cuál | Qué / Cómo | Quel est ton numéro ? | « Quel est » : cuál es.
¿___ no vienes? | Por qué | Porque / Para qué | Pourquoi tu ne viens pas ? | Pourquoi : por qué, en deux mots.
¿___ vas después? | Adónde | Dónde / Cuándo | Où vas-tu après ? | Avec un mouvement : adónde.
¿___ es esto? | Qué | Quién / Cuál | Qu'est-ce que c'est ? | Quoi : qué.
`
},
{
id: 'gustar', level: 1, mins: 3, title: 'Gustar : aimer', sub: 'Mot à mot : « ça me plaît ». La chose aimée est le sujet.',
body: `
En espagnol, on ne dit pas « j'aime la plage » mais « **la plage me plaît** ».
> Me gusta la playa. = J'aime la plage. (la plage me plaît)
> Me gustan los perros. = J'aime les chiens. (les chiens me plaisent)
! Une chose ou un verbe : **gusta**. Plusieurs choses : **gustan**.
| Qui aime | |
| moi | **me** gusta |
| toi | **te** gusta |
| lui, elle, vous | **le** gusta |
| nous | **nos** gusta |
| eux, vous (plusieurs) | **les** gusta |
> ¿Te gusta bailar? = Tu aimes danser ?
> No me gusta el picante. = Je n'aime pas le piquant.
# Pareil pour
- **encantar** (adorer) : Me **encanta** México.
- **doler** (faire mal) : Me **duele** la cabeza.
- **interesar** (intéresser) : Me **interesa** la historia.`,
ex: `
Me ___ la playa. | gusta | gustan / gusto | J'aime la plage. | Une seule chose : gusta.
Me ___ los perros. | gustan | gusta / gusto | J'aime les chiens. | Plusieurs choses : gustan.
¿___ gusta bailar? (toi) | Te | Me / Le | Tu aimes danser ? | Toi : te.
No ___ gusta el picante. (moi) | me | te / nos | Je n'aime pas le piquant. | Moi : me.
Nos ___ viajar. | gusta | gustan / gustamos | Nous aimons voyager. | Un verbe : gusta.
Me ___ la cabeza. | duele | duelen / duelo | J'ai mal à la tête. | Doler marche comme gustar : une chose, duele.
Me ___ México. | encanta | encantan / encanto | J'adore le Mexique. | Encantar marche comme gustar.
`
},
{
id: 'possessifs', level: 1, mins: 2, title: 'Mon, ton, son…', sub: 'Les possessifs. Ils ne dépendent pas du genre de la chose, sauf nuestro.',
body: `
| Français | Espagnol | Pluriel |
| mon, ma | mi | mis |
| ton, ta | tu | tus |
| son, sa, votre (poli) | su | sus |
| notre | nuestro, nuestra | nuestros, nuestras |
| leur, votre (plusieurs) | su | sus |
> mi pasaporte = mon passeport
> mis amigos = mes amis
> ¿Es su maleta? = C'est votre valise ? (ou : sa valise)
! Mi et tu ne changent pas au féminin : **mi** madre, **mi** padre.
? **Su** peut vouloir dire son, sa, leur ou votre. Le contexte aide. Pour être clair, on dit : la maleta **de usted**, la maleta **de él**.`,
ex: `
___ pasaporte (mon) | mi | mí / mis | mon passeport | Mon : mi.
___ amigos (mes) | mis | mi / mios | mes amis | Pluriel : mis.
___ madre (ma) | mi | mía / ma | ma mère | Mi ne change pas au féminin.
¿Es ___ mochila? (ton) | tu | tú / tus | C'est ton sac ? | Ton : tu, sans accent.
¿Es ___ maleta, señor? | su | tu / sus | C'est votre valise, monsieur ? | Votre (poli) : su.
___ casa (notre) | nuestra | nuestro / nuestras | notre maison | Casa est féminin : nuestra.
`
},
{
id: 'demonstratifs', level: 1, mins: 2, title: 'Ce, cet, cette : este, ese', sub: 'Pour montrer du doigt au marché.',
body: `
| | Près de moi | Un peu plus loin |
| masculin | este | ese |
| féminin | esta | esa |
| masc. pluriel | estos | esos |
| fém. pluriel | estas | esas |
| une chose (ça) | esto | eso |
> Quiero este. = Je veux celui-ci.
> ¿Cuánto cuesta esa camiseta? = Combien coûte ce t-shirt-là ?
> ¿Qué es esto? = Qu'est-ce que c'est que ça ?
! Pour retenir : **este** a un **t** comme « tout près ». **Ese** est un peu plus loin.
? Il existe aussi **aquel** (là-bas, très loin) : aquel volcán. Moins courant à l'oral.`,
ex: `
Quiero ___ (celui-ci, un pantalon) | este | esta / esto | Je veux celui-ci. | Pantalón est masculin, près de moi : este.
¿Cuánto cuesta ___ camiseta? (là-bas) | esa | ese / eso | Combien coûte ce t-shirt-là ? | Camiseta est féminin, un peu loin : esa.
¿Qué es ___? (ça, ici) | esto | este / esta | Qu'est-ce que c'est ? | Une chose inconnue : esto.
___ zapatos son caros. (ici) | Estos | Esos / Estas | Ces chaussures sont chères. | Zapatos est masculin pluriel, près : estos.
No quiero ___. (ça, là-bas) | eso | ese / esa | Je ne veux pas ça. | Une chose : eso.
`
},
];

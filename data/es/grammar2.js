// Règles d'espagnol, niveaux 2 et 3.
export default [
{
id: 'ir-a', level: 2, mins: 2, title: 'Le futur proche : ir a', sub: 'Le futur le plus utilisé à l\'oral. Exactement comme « je vais + verbe ».',
body: `
**ir** (aller) + **a** + verbe à l'infinitif.
| Personne | Ir a… |
| yo | **voy a** comer |
| tú | **vas a** comer |
| él, ella, usted | **va a** comer |
| nosotros | **vamos a** comer |
| ellos, ustedes | **van a** comer |
> Voy a tomar el bus. = Je vais prendre le bus.
> ¿Qué vas a hacer mañana? = Qu'est-ce que tu vas faire demain ?
> Va a llover. = Il va pleuvoir.
! N'oublie pas le petit **a** entre ir et le verbe.
! **¡Vamos!** tout seul veut dire « allons-y ! ». **Vamos a ver** = on va voir.`,
ex: `
Mañana ___ a visitar el museo. (je) | voy | vas / va | Demain je vais visiter le musée. | Yo : voy.
¿Qué ___ a hacer hoy? (tu) | vas | voy / van | Qu'est-ce que tu vas faire aujourd'hui ? | Tú : vas.
___ a llover. | Va | Vas / Voy | Il va pleuvoir. | Il : va.
Nosotros vamos ___ cenar. | a | de / (rien) | Nous allons dîner. | Ir + a + verbe.
Ellos ___ a llegar tarde. | van | va / vamos | Ils vont arriver en retard. | Ellos : van.
`
},
{
id: 'querer-poder', level: 2, mins: 3, title: 'Vouloir et pouvoir', sub: 'Querer, poder : deux verbes indispensables, suivis d\'un infinitif.',
body: `
| Personne | Querer (vouloir) | Poder (pouvoir) |
| yo | **quiero** | **puedo** |
| tú | **quieres** | **puedes** |
| él, ella, usted | **quiere** | **puede** |
| nosotros | queremos | podemos |
| ellos, ustedes | **quieren** | **pueden** |
! Le e devient **ie** et le o devient **ue**, sauf pour nosotros. (Voir la règle des verbes qui changent.)
> Quiero un café. = Je veux un café.
> ¿Puedo pagar con tarjeta? = Je peux payer par carte ?
> ¿Puede ayudarme? = Pouvez-vous m'aider ?
> No puedo dormir. = Je n'arrive pas à dormir.
? **Quiero** est un peu direct. Pour être poli, dis **quisiera** (je voudrais) ou **me gustaría** (j'aimerais).`,
ex: `
___ un café, por favor. (je, poli) | Quisiera | Quiere / Quieren | Je voudrais un café, s'il vous plaît. | Poli : quisiera.
¿___ pagar con tarjeta? (je) | Puedo | Puede / Podo | Je peux payer par carte ? | Yo : puedo.
¿___ ayudarme? (vous, poli) | Puede | Puedes / Puedo | Pouvez-vous m'aider ? | Usted : puede.
¿Qué ___ hacer? (tu) | quieres | quiere / queres | Qu'est-ce que tu veux faire ? | Tú : quieres.
Nosotros ___ ir a la playa. | queremos | quieremos / quieren | Nous voulons aller à la plage. | Nosotros garde le e : queremos.
No ___ dormir. (je) | puedo | podo / puede | Je n'arrive pas à dormir. | Yo : puedo.
`
},
{
id: 'obligation', level: 2, mins: 2, title: 'Devoir : tener que, hay que', sub: 'Dire ce qu\'il faut faire.',
body: `
# Tener que + verbe : je dois
Pour une personne précise.
> Tengo que trabajar. = Je dois travailler.
> Tienes que ver esto. = Tu dois voir ça.
# Hay que + verbe : il faut
Pour tout le monde, en général. Ne change jamais.
> Hay que pagar en efectivo. = Il faut payer en espèces.
> ¿Hay que reservar? = Il faut réserver ?
# Necesitar : avoir besoin
> Necesito ayuda. = J'ai besoin d'aide.
> Necesito ir al baño. = J'ai besoin d'aller aux toilettes.
! Ne confonds pas **hay** (il y a) et **hay que** (il faut).`,
ex: `
Tengo ___ irme. | que | de / a | Je dois partir. | Tener que.
___ que reservar? (il faut) | ¿Hay | ¿Tengo / ¿Es | Il faut réserver ? | Il faut, en général : hay que.
Tú ___ que probar esto. | tienes | tengo / hay | Tu dois goûter ça. | Tú : tienes que.
___ ayuda. (j'ai besoin) | Necesito | Necesita / Tengo que | J'ai besoin d'aide. | Avoir besoin : necesitar.
Hay que ___ en efectivo. | pagar | pago / paga | Il faut payer en espèces. | Après hay que : l'infinitif.
`
},
{
id: 'diphtongues', level: 2, mins: 3, title: 'Les verbes qui changent : e → ie, o → ue', sub: 'Des verbes très courants changent de voyelle. Sauf avec nosotros.',
body: `
Dans certains verbes, la voyelle du milieu change quand elle porte l'accent. **Nosotros** ne change jamais.
# e → ie
| | querer | pensar | empezar |
| yo | qu**ie**ro | p**ie**nso | emp**ie**zo |
| tú | qu**ie**res | p**ie**nsas | emp**ie**zas |
| él | qu**ie**re | p**ie**nsa | emp**ie**za |
| nosotros | queremos | pensamos | empezamos |
| ellos | qu**ie**ren | p**ie**nsan | emp**ie**zan |
Aussi : entender (comprendre) → ent**ie**ndo, cerrar (fermer) → c**ie**rra, preferir → pref**ie**ro.
# o → ue
| | poder | dormir | volver |
| yo | p**ue**do | d**ue**rmo | v**ue**lvo |
| tú | p**ue**des | d**ue**rmes | v**ue**lves |
| él | p**ue**de | d**ue**rme | v**ue**lve |
| nosotros | podemos | dormimos | volvemos |
| ellos | p**ue**den | d**ue**rmen | v**ue**lven |
Aussi : costar (coûter) → c**ue**sta, encontrar (trouver) → enc**ue**ntro, jugar (jouer) → j**ue**go.
# e → i
pedir (commander, demander) → p**i**do, servir → s**i**rve, repetir → rep**i**to, seguir → s**i**go.
! Pour retenir la forme : le changement dessine une **botte** dans le tableau (yo, tú, él, ellos), nosotros reste en dehors.`,
ex: `
¿Cuánto ___? (costar) | cuesta | costa / cuestan | Combien ça coûte ? | o → ue : cuesta.
No ___. (entender, je) | entiendo | entendo / entiende | Je ne comprends pas. | e → ie : entiendo.
¿A qué hora ___ la tienda? (cerrar) | cierra | cerra / cierran | À quelle heure ferme la boutique ? | e → ie : cierra.
Yo ___ el pollo. (pedir) | pido | pedo / pide | Je prends le poulet. | e → i : pido.
Nosotros ___ mañana. (volver) | volvemos | vuelvemos / vuelven | Nous revenons demain. | Nosotros ne change pas.
¿___ bien? (dormir, tu) | Duermes | Dormes / Duermo | Tu dors bien ? | o → ue : duermes.
¿Puede ___? (repetir) | repetir | repite / repito | Pouvez-vous répéter ? | Après puede : l'infinitif ne change pas.
`
},
{
id: 'verbes-go', level: 2, mins: 2, title: 'Les verbes en -go', sub: 'Des verbes réguliers partout… sauf à « yo », qui finit en -go.',
body: `
| Verbe | yo | tú |
| tener (avoir) | ten**go** | tienes |
| hacer (faire) | ha**go** | haces |
| poner (mettre) | pon**go** | pones |
| salir (sortir, partir) | sal**go** | sales |
| decir (dire) | di**go** | dices |
| venir (venir) | ven**go** | vienes |
| traer (apporter) | trai**go** | traes |
| oír (entendre) | oi**go** | oyes |
> Salgo mañana. = Je pars demain.
> ¿Qué hago? = Qu'est-ce que je fais ?
> Vengo de Francia. = Je viens de France.
! **Oye** (de oír) est utilisé tout le temps pour dire « dis donc, écoute ».`,
ex: `
___ mañana. (salir, je) | Salgo | Salo / Sale | Je pars demain. | Yo : salgo.
¿Qué ___? (hacer, je) | hago | haco / hace | Qu'est-ce que je fais ? | Yo : hago.
___ de Francia. (venir, je) | Vengo | Veno / Viene | Je viens de France. | Yo : vengo.
Yo no ___ nada. (decir) | digo | dico / dice | Je ne dis rien. | Yo : digo.
¿Tú ___ hermanos? (tener) | tienes | tengos / tengo | Tu as des frères et sœurs ? | Le -go n'est que pour yo.
`
},
{
id: 'pronominaux', level: 2, mins: 3, title: 'Les verbes pronominaux : me llamo', sub: 'Comme « je m\'appelle », « je me lève ».',
body: `
Certains verbes ont un petit pronom devant : **me, te, se, nos, se**. À l'infinitif, il est collé à la fin : **llamarse**, **levantarse**.
| Personne | Llamarse |
| yo | **me** llamo |
| tú | **te** llamas |
| él, ella, usted | **se** llama |
| nosotros | **nos** llamamos |
| ellos, ustedes | **se** llaman |
> Me levanto a las siete. = Je me lève à sept heures.
> ¿Cómo se llama usted? = Comment vous appelez-vous ?
> Nos quedamos tres días. = Nous restons trois jours.
# Des verbes utiles
- quedarse : rester. Me quedo aquí.
- irse : s'en aller. Me voy.
- sentirse : se sentir. Me siento mal.
- acordarse : se souvenir. No me acuerdo.
- bajarse : descendre (d'un bus). Me bajo aquí.
? Certains sont pronominaux en espagnol mais pas en français : **quedarse** (rester), **irse** (partir).`,
ex: `
___ llamo Kevin. | Me | Te / Se | Je m'appelle Kevin. | Yo : me.
¿Cómo ___ llamas? | te | me / se | Comment tu t'appelles ? | Tú : te.
Nosotros ___ quedamos tres días. | nos | se / me | Nous restons trois jours. | Nosotros : nos.
Me ___ aquí, por favor. (bajarse) | bajo | baja / bajan | Je descends ici, s'il vous plaît. | Yo : me bajo.
Ya me ___. (irse) | voy | va / vas | Je m'en vais. | Irse : me voy.
No me ___. (acordarse) | acuerdo | acordo / acuerda | Je ne me souviens pas. | o → ue : me acuerdo.
`
},
{
id: 'gerondif', level: 2, mins: 2, title: 'En train de : estar + -ando, -iendo', sub: 'Pour ce qui se passe maintenant.',
body: `
**Estar** + gérondif. Le gérondif se forme ainsi :
- verbes en -ar : **-ando** (hablar → habl**ando**)
- verbes en -er, -ir : **-iendo** (comer → com**iendo**, vivir → viv**iendo**)
> Estoy comiendo. = Je suis en train de manger.
> ¿Qué estás haciendo? = Qu'est-ce que tu fais (en ce moment) ?
> Está lloviendo. = Il pleut.
> Estoy aprendiendo español. = J'apprends l'espagnol.
? Quelques gérondifs irréguliers : leer → le**yendo**, dormir → d**u**rmiendo, decir → d**i**ciendo, ir → **yendo**.
! **Seguir** + gérondif = continuer à : Sigue lloviendo = Il continue de pleuvoir.`,
ex: `
Estoy ___. (comer) | comiendo | comando / comido | Je suis en train de manger. | -er : -iendo.
Está ___. (llover) | lloviendo | llovando / llueve | Il pleut (en ce moment). | -er : -iendo.
¿Qué estás ___? (hacer) | haciendo | hacando / hecho | Qu'est-ce que tu fais ? | -er : -iendo.
Estamos ___ la ciudad. (visitar) | visitando | visitiendo / visitado | Nous visitons la ville. | -ar : -ando.
Estoy ___ un libro. (leer) | leyendo | leiendo / leando | Je lis un livre. | Irrégulier : leyendo.
`
},
{
id: 'por-para', level: 2, mins: 4, title: 'Por ou para ?', sub: 'Les deux veulent dire « pour ». Voici comment choisir.',
body: `
# Para : le but, la destination (vers quoi on va)
- Destination : un boleto **para** Lima.
- But : trabajo **para** viajar.
- Destinataire : es **para** ti.
- Échéance : **para** mañana.
# Por : la cause, le passage, l'échange (d'où ça vient, par où)
- Cause : gracias **por** todo. **Por** eso.
- Passage : caminamos **por** la playa.
- Échange, prix : lo compré **por** diez dólares.
- Moment de la journée : **por** la mañana.
- Moyen : **por** teléfono.
- Durée : **por** dos semanas.
! Pour retenir : **para = flèche vers l'avant** (but). **Por = cause ou chemin**.
> Un regalo para ti. = Un cadeau pour toi.
> Gracias por la comida. = Merci pour le repas.
> Paso por tu casa. = Je passe chez toi.`,
ex: `
Un boleto ___ Cusco. | para | por / a | Un billet pour Cusco. | Destination : para.
Gracias ___ todo. | por | para / de | Merci pour tout. | Cause : por.
Es un regalo ___ ti. | para | por / a | C'est un cadeau pour toi. | Destinataire : para.
Caminamos ___ la playa. | por | para / en | Nous marchons le long de la plage. | Passage : por.
Lo compré ___ diez dólares. | por | para / a | Je l'ai acheté pour dix dollars. | Échange : por.
Estudio español ___ hablar con la gente. | para | por / de | J'apprends l'espagnol pour parler avec les gens. | But : para.
Te llamo ___ la tarde. | por | para / en | Je t'appelle dans l'après-midi. | Moment de la journée : por.
Necesito el informe ___ mañana. | para | por / de | J'ai besoin du rapport pour demain. | Échéance : para.
`
},
{
id: 'a-al-del', level: 2, mins: 2, title: 'A, al, del et le « a » des personnes', sub: 'Petits mots, grandes habitudes.',
body: `
# Contractions
- **a + el = al** : Voy **al** mercado. (Je vais au marché.)
- **de + el = del** : Vengo **del** hotel. (Je viens de l'hôtel.)
! Seulement avec **el**. Avec la, los, las, rien ne change : a la playa, de los amigos.
# Le « a » devant une personne
Quand le complément du verbe est une **personne**, on ajoute **a** :
> Busco a mi amigo. = Je cherche mon ami.
> Conozco a Paloma. = Je connais Paloma.
> Busco mi mochila. = Je cherche mon sac. (un objet : pas de a)
? Ce « a » ne se traduit pas en français. Il dit juste : c'est une personne.`,
ex: `
Voy ___ mercado. | al | a el / del | Je vais au marché. | a + el = al.
Vengo ___ aeropuerto. | del | de el / al | Je viens de l'aéroport. | de + el = del.
Vamos ___ playa. | a la | al / a el | Nous allons à la plage. | Playa est féminin : a la.
Busco ___ mi hermano. | a | (rien) / al | Je cherche mon frère. | Une personne : a.
Busco ___ pasaporte. | mi | a mi / al | Je cherche mon passeport. | Un objet : pas de a.
`
},
{
id: 'cod', level: 2, mins: 3, title: 'Le, la, les : lo, la, los, las', sub: 'Pour ne pas répéter le nom : « je le prends ».',
body: `
| | Français | Espagnol |
| masculin | le | **lo** |
| féminin | la | **la** |
| masc. pluriel | les | **los** |
| fém. pluriel | les | **las** |
Ils se mettent **avant le verbe**, comme en français :
> ¿El pollo? Lo quiero. = Le poulet ? Je le veux.
> Me lo llevo. = Je le prends.
> ¿La cuenta? La pago yo. = L'addition ? C'est moi qui la paie.
# Avec un infinitif : collé à la fin
> ¿Puede escribirlo? = Pouvez-vous l'écrire ?
> Quiero comprarla. = Je veux l'acheter.
! **Lo** sert aussi pour « le » neutre, une idée : **No lo sé** = Je ne sais pas. **Lo siento** = Je suis désolé.`,
ex: `
¿El sombrero? ___ quiero. | Lo | La / Los | Le chapeau ? Je le veux. | Sombrero est masculin : lo.
¿La camiseta? ___ compro. | La | Lo / Las | Le t-shirt ? Je l'achète. | Camiseta est féminin : la.
¿Puede ___? (l'écrire) | escribirlo | lo escribir / escribir lo | Pouvez-vous l'écrire ? | Avec l'infinitif, collé à la fin.
No ___ sé. | lo | la / le | Je ne sais pas. | Lo neutre.
¿Los boletos? ___ tengo yo. | Los | Las / Lo | Les billets ? C'est moi qui les ai. | Boletos est masculin pluriel : los.
`
},
{
id: 'coi', level: 2, mins: 3, title: 'Me, te, le : à moi, à toi, à lui', sub: 'Pour dire à qui on donne, on parle, on montre.',
body: `
| À qui | Espagnol |
| à moi | **me** |
| à toi | **te** |
| à lui, à elle, à vous | **le** |
| à nous | **nos** |
| à eux, à vous (plusieurs) | **les** |
> ¿Me puede ayudar? = Pouvez-vous m'aider ?
> Te mando un mensaje. = Je t'envoie un message.
> Le doy mi número. = Je lui donne mon numéro.
# Avec l'impératif : collé à la fin
> Dame eso. = Donne-moi ça.
> Ayúdame. = Aide-moi.
> Dígame. = Dites-moi.
? Le + lo devient **se lo** : Se lo doy = Je le lui donne. C'est juste pour que ça sonne mieux.`,
ex: `
¿___ puede ayudar? (moi) | Me | Te / Le | Pouvez-vous m'aider ? | À moi : me.
___ mando un mensaje. (à toi) | Te | Me / Le | Je t'envoie un message. | À toi : te.
___ doy mi número. (à elle) | Le | La / Lo | Je lui donne mon numéro. | À elle : le.
___ eso, por favor. (donne-moi) | Dame | Me da / Doy me | Donne-moi ça, s'il te plaît. | Impératif : collé à la fin.
¿El libro? ___ doy. (je le lui donne) | Se lo | Le lo / Lo le | Le livre ? Je le lui donne. | Le + lo devient se lo.
`
},
{
id: 'comparer', level: 2, mins: 3, title: 'Comparer : más, menos, tan', sub: 'Plus que, moins que, aussi que.',
body: `
| Français | Espagnol |
| plus … que | **más** … **que** |
| moins … que | **menos** … **que** |
| aussi … que | **tan** … **como** |
> Lima es más grande que Cusco. = Lima est plus grande que Cusco.
> Este hotel es menos caro. = Cet hôtel est moins cher.
> Es tan bonito como en las fotos. = C'est aussi beau que sur les photos.
# Les irréguliers
| | |
| meilleur | **mejor** |
| pire | **peor** |
| plus grand (âge) | **mayor** |
| plus jeune | **menor** |
# Le plus…
**el más** / **la más** : la playa **más** bonita = la plus belle plage.
! **-ísimo** veut dire « très très » : buen**ísimo** (super bon), car**ísimo** (hyper cher).`,
ex: `
Este hotel es ___ barato que el otro. | más | tan / mejor | Cet hôtel est plus économique que l'autre. | Plus : más.
Es ___ bonito como en las fotos. | tan | más / tanto | C'est aussi beau que sur les photos. | Aussi … que : tan … como.
Esta playa es ___ que la otra. | mejor | más buena / más mejor | Cette plage est meilleure que l'autre. | Meilleur : mejor.
Es la ciudad ___ bonita del país. | más | muy / mejor | C'est la plus belle ville du pays. | Le plus : la más.
Es ___ que yo. (plus jeune) | menor | más joven que / peor | Il est plus jeune que moi. | Plus jeune : menor (ou más joven).
La comida está ___. (super bonne) | buenísima | muy buenísima / más buena | La nourriture est super bonne. | -ísimo = très très.
`
},
{
id: 'muy-mucho', level: 2, mins: 2, title: 'Muy ou mucho ?', sub: 'Les deux veulent dire « très » ou « beaucoup ».',
body: `
- **Muy** (très) devant un adjectif ou un adverbe. Il ne change jamais.
> Muy bien. = Très bien.
> Es muy caro. = C'est très cher.
- **Mucho** (beaucoup) avec un verbe, ou devant un nom. Devant un nom, il s'accorde.
> Me gusta mucho. = Ça me plaît beaucoup.
> Mucha gente = beaucoup de gens
> Muchas gracias = merci beaucoup
> Muchos turistas = beaucoup de touristes
! Astuce : si tu peux dire « très » en français, c'est **muy**. Si tu dis « beaucoup », c'est **mucho**.
? Exception : **mucho** tout seul en réponse : « ¿Te gusta? — Sí, mucho. »`,
ex: `
Es ___ caro. | muy | mucho / mucha | C'est très cher. | Très + adjectif : muy.
Me gusta ___. | mucho | muy / mucha | Ça me plaît beaucoup. | Beaucoup + verbe : mucho.
___ gracias. | Muchas | Muy / Mucho | Merci beaucoup. | Devant un nom féminin pluriel : muchas.
Hay ___ gente. | mucha | muy / mucho | Il y a beaucoup de monde. | Gente est féminin : mucha.
Estoy ___ cansado. | muy | mucho / muchos | Je suis très fatigué. | Très + adjectif : muy.
`
},
{
id: 'passe', level: 2, mins: 4, title: 'Le passé : hablé, comí', sub: 'Pour raconter ce qu\'on a fait : hier, la semaine dernière.',
body: `
Ce temps (le **prétérit**) sert pour une action **terminée** : « j'ai mangé », « je suis allé ».
| Personne | -ar : hablar | -er/-ir : comer |
| yo | habl**é** | com**í** |
| tú | habl**aste** | com**iste** |
| él, ella, usted | habl**ó** | com**ió** |
| nosotros | habl**amos** | com**imos** |
| ellos, ustedes | habl**aron** | com**ieron** |
> Ayer visité el museo. = Hier, j'ai visité le musée.
> ¿Comiste? = Tu as mangé ?
> Llegamos el lunes. = Nous sommes arrivés lundi.
! **L'accent compte** : habl**o** = je parle, habl**ó** = il a parlé. Le passé « je » finit par **é** ou **í**.
? Changements d'orthographe à « yo » pour garder le son : lle**gué** (llegar), bus**qué** (buscar), pa**gué** (pagar), empe**cé** (empezar).
# Mots qui appellent ce passé
ayer (hier), anoche (hier soir), la semana pasada (la semaine dernière), el año pasado, hace dos días (il y a deux jours).`,
ex: `
Ayer ___ el museo. (visitar, je) | visité | visito / visitó | Hier, j'ai visité le musée. | Yo au passé : -é.
¿___ bien? (dormir, tu) | Dormiste | Dormí / Duermes | Tu as bien dormi ? | Tú au passé : -iste.
Ella ___ a las ocho. (llegar) | llegó | llego / llegué | Elle est arrivée à huit heures. | Él, ella : -ó.
Nosotros ___ en un restaurante. (comer) | comimos | comemos / comieron | Nous avons mangé dans un restaurant. | Nosotros -er : -imos.
Ellos ___ el bus. (tomar) | tomaron | tomamos / tomó | Ils ont pris le bus. | Ellos : -aron.
Yo ___ ayer. (llegar) | llegué | llegé / llegó | Je suis arrivé hier. | Llegar : llegué, pour garder le son g.
Yo ___ con tarjeta. (pagar) | pagué | pagé / pagó | J'ai payé par carte. | Pagar : pagué.
`
},
{
id: 'passe-irr', level: 2, mins: 4, title: 'Le passé des verbes irréguliers', sub: 'Les plus utiles, à connaître par cœur.',
body: `
| Verbe | yo | él, ella |
| ser / ir (être / aller) | **fui** | **fue** |
| estar (être) | **estuve** | **estuvo** |
| tener (avoir) | **tuve** | **tuvo** |
| hacer (faire) | **hice** | **hizo** |
| poder (pouvoir) | **pude** | **pudo** |
| decir (dire) | **dije** | **dijo** |
| venir (venir) | **vine** | **vino** |
| ver (voir) | **vi** | **vio** |
| dar (donner) | **di** | **dio** |
| querer (vouloir) | **quise** | **quiso** |
! Ces passés n'ont **pas d'accent**. Ser et ir ont exactement les mêmes formes : « fui » = j'ai été ou je suis allé. Le contexte décide.
> Fui a Cuba. = Je suis allé à Cuba.
> Fue increíble. = C'était incroyable.
> Tuve un problema. = J'ai eu un problème.
> ¿Qué hiciste ayer? = Qu'est-ce que tu as fait hier ?
> No pude dormir. = Je n'ai pas pu dormir.`,
ex: `
Ayer ___ a la playa. (ir, je) | fui | fue / iba | Hier je suis allé à la plage. | Ir au passé : fui.
___ increíble. (c'était) | Fue | Fui / Era | C'était incroyable. | Ser au passé, il : fue.
___ un problema. (tener, je) | Tuve | Tení / Tuvo | J'ai eu un problème. | Tener au passé : tuve.
¿Qué ___ ayer? (hacer, tu) | hiciste | haciste / hice | Qu'est-ce que tu as fait hier ? | Hacer au passé : hiciste.
No ___ dormir. (poder, je) | pude | podí / pudo | Je n'ai pas pu dormir. | Poder au passé : pude.
Él me lo ___. (decir) | dijo | decí / dije | Il me l'a dit. | Decir au passé, il : dijo.
___ muchos animales. (ver, nous) | Vimos | Veímos / Vieron | Nous avons vu beaucoup d'animaux. | Ver au passé : vimos.
`
},
{
id: 'passe-compose', level: 2, mins: 3, title: 'He comido : le passé récent', sub: 'Avec haber, pour aujourd\'hui, cette semaine, ou « déjà / jamais ».',
body: `
**haber** + participe (-ado, -ido).
| Personne | Haber |
| yo | **he** comido |
| tú | **has** comido |
| él, ella, usted | **ha** comido |
| nosotros | **hemos** comido |
| ellos, ustedes | **han** comido |
- Participe : hablar → habl**ado**, comer → com**ido**, vivir → viv**ido**.
> Hoy he visitado el mercado. = Aujourd'hui j'ai visité le marché.
> ¿Has estado en Perú? = Tu es déjà allé au Pérou ?
> Nunca he probado esto. = Je n'ai jamais goûté ça.
? Participes irréguliers : hacer → **hecho**, decir → **dicho**, ver → **visto**, escribir → **escrito**, poner → **puesto**, volver → **vuelto**, abrir → **abierto**, romper → **roto**.
! En Amérique latine, on utilise surtout le passé simple (comí) même pour aujourd'hui. **He comido** sert surtout pour **déjà / jamais / encore**. Les deux seront compris.`,
ex: `
¿___ estado en Perú? (tu) | Has | He / Ha | Tu es déjà allé au Pérou ? | Tú : has.
Nunca ___ probado esto. (je) | he | ha / has | Je n'ai jamais goûté ça. | Yo : he.
Todavía no hemos ___. (comer) | comido | comado / comiendo | Nous n'avons pas encore mangé. | -er : -ido.
¿Qué has ___? (hacer) | hecho | hacido / hacho | Qu'est-ce que tu as fait ? | Irrégulier : hecho.
¿Lo has ___? (ver) | visto | veído / vido | Tu l'as vu ? | Irrégulier : visto.
Ellos ___ llegado. | han | ha / hemos | Ils sont arrivés. | Ellos : han.
`
},
{
id: 'imparfait', level: 3, mins: 3, title: 'L\'imparfait : era, había, estaba', sub: 'Pour décrire le passé : comment c\'était.',
body: `
L'imparfait sert à **décrire** (le décor, l'habitude), pas à raconter une action précise.
| Personne | -ar : estar | -er/-ir : tener |
| yo | est**aba** | ten**ía** |
| tú | est**abas** | ten**ías** |
| él, ella | est**aba** | ten**ía** |
| nosotros | est**ábamos** | ten**íamos** |
| ellos | est**aban** | ten**ían** |
Seulement trois irréguliers : **ser** → era, **ir** → iba, **ver** → veía.
> Era muy bonito. = C'était très beau.
> Había mucha gente. = Il y avait beaucoup de monde.
> Estaba cansado. = J'étais fatigué.
> Cuando era niño… = Quand j'étais petit…
! Imparfait = le décor. Passé simple = l'action. **Estaba** en la playa cuando **empezó** a llover = J'étais à la plage quand il a commencé à pleuvoir.`,
ex: `
___ muy bonito. (c'était, description) | Era | Fue / Es | C'était très beau. | Description : imparfait, era.
___ mucha gente. (il y avait) | Había | Hay / Hubo | Il y avait beaucoup de monde. | Il y avait : había.
Yo ___ cansado. (estar) | estaba | estuve / estoy | J'étais fatigué. | Un état dans le passé : estaba.
Cuando ___ niño, vivía en Lyon. (ser) | era | fui / estaba | Quand j'étais petit, j'habitais à Lyon. | Ser à l'imparfait : era.
Estaba en la playa cuando ___ a llover. | empezó | empezaba / empieza | J'étais à la plage quand il a commencé à pleuvoir. | L'action qui arrive : passé simple.
`
},
{
id: 'imperatif', level: 3, mins: 3, title: 'L\'impératif : comprendre les ordres', sub: 'Pour comprendre « tournez à droite », « attendez », « venez ».',
body: `
# Pour tú (tutoiement)
C'est la forme « il » du présent : habla, come, espera.
> ¡Mira! = Regarde !
> Espera. = Attends.
Irréguliers fréquents : **ven** (viens), **ten** (tiens), **haz** (fais), **pon** (mets), **sal** (sors), **di** (dis), **ve** (va).
# Pour usted (vouvoiement)
On échange les voyelles : -ar → **-e**, -er/-ir → **-a**.
> Gire a la derecha. = Tournez à droite. (girar)
> Siga derecho. = Continuez tout droit. (seguir)
> Espere un momento. = Attendez un moment.
> Disculpe. = Excusez-moi.
! Les indications de route sont presque toujours à l'impératif avec usted : **gire, siga, tome, baje, cruce**.
# Avec un pronom : collé à la fin
> Dígame. = Dites-moi. Ayúdeme. = Aidez-moi. Déjame. = Laisse-moi.`,
ex: `
___ a la derecha. (tournez) | Gire | Gira / Girar | Tournez à droite. | Usted : -ar devient -e.
___ derecho. (continuez) | Siga | Sigue / Seguir | Continuez tout droit. | Usted : siga.
___ un momento. (attendez) | Espere | Espera / Esperar | Attendez un moment. | Usted : -ar devient -e.
¡___ aquí! (viens, tú) | Ven | Viene / Venga | Viens ici ! | Tú, irrégulier : ven.
___ la segunda calle. (prenez) | Tome | Toma / Tomar | Prenez la deuxième rue. | Usted : tome.
`
},
{
id: 'futur', level: 3, mins: 3, title: 'Le futur simple : hablaré', sub: 'Plus formel que « voy a ». À reconnaître surtout.',
body: `
On garde l'**infinitif entier** et on ajoute : **-é, -ás, -á, -emos, -án**.
| Personne | Hablar |
| yo | hablar**é** |
| tú | hablar**ás** |
| él, ella | hablar**á** |
| nosotros | hablar**emos** |
| ellos | hablar**án** |
> Mañana lloverá. = Demain il pleuvra.
> Te llamaré. = Je t'appellerai.
Irréguliers : tener → **tendré**, hacer → **haré**, poder → **podré**, salir → **saldré**, venir → **vendré**, decir → **diré**, querer → **querré**, saber → **sabré**.
! À l'oral, on préfère presque toujours **ir a** : Voy a llamarte. Utilise ce que tu préfères.`,
ex: `
Mañana ___. (llover) | lloverá | llueverá / llueve | Demain il pleuvra. | Futur : infinitif + á.
Te ___ mañana. (llamar, je) | llamaré | llamo / llamará | Je t'appellerai demain. | Yo : -é.
¿Qué ___ mañana? (hacer, tu) | harás | hacerás / haces | Qu'est-ce que tu feras demain ? | Irrégulier : haré, harás.
___ el lunes. (salir, nous) | Saldremos | Saliremos / Salimos | Nous partirons lundi. | Irrégulier : saldré.
`
},
{
id: 'conditionnel', level: 3, mins: 2, title: 'Le conditionnel : me gustaría, podría', sub: 'La politesse en une forme.',
body: `
Infinitif + **-ía, -ías, -ía, -íamos, -ían**.
> Me gustaría visitar Machu Picchu. = J'aimerais visiter le Machu Picchu.
> ¿Podría ayudarme? = Pourriez-vous m'aider ?
> Sería genial. = Ce serait génial.
> ¿Qué harías tú? = Qu'est-ce que tu ferais, toi ?
# Les trois formes polies à retenir
- **Me gustaría…** = j'aimerais…
- **¿Podría…?** = pourriez-vous… ?
- **Quisiera…** = je voudrais… (forme spéciale de querer)
! Ces trois formules suffisent pour être très poli partout.`,
ex: `
Me ___ visitar el museo. | gustaría | gusta / gustaré | J'aimerais visiter le musée. | Conditionnel : gustaría.
¿___ ayudarme? (pourriez-vous) | Podría | Puede / Podrá | Pourriez-vous m'aider ? | Conditionnel poli : podría.
___ un café, por favor. (je voudrais) | Quisiera | Quiero / Querré | Je voudrais un café, s'il vous plaît. | Forme polie : quisiera.
___ genial. (ce serait) | Sería | Será / Es | Ce serait génial. | Ser au conditionnel : sería.
`
},
{
id: 'duree', level: 3, mins: 2, title: 'Depuis, il y a : hace, desde, llevar', sub: 'Parler du temps qui passe.',
body: `
# Il y a (dans le passé) : hace
> Llegué hace tres días. = Je suis arrivé il y a trois jours.
# Depuis + durée : llevar ou hace … que
> Llevo un mes viajando. = Je voyage depuis un mois.
> Hace un mes que viajo. = Ça fait un mois que je voyage.
# Depuis + date : desde
> Estoy aquí desde el lunes. = Je suis ici depuis lundi.
# Pendant : durante, por
> Me quedo por dos semanas. = Je reste deux semaines.
! **Llevar** + durée + gérondif est très naturel : Llevo dos horas esperando = J'attends depuis deux heures.`,
ex: `
Llegué ___ tres días. | hace | desde / por | Je suis arrivé il y a trois jours. | Il y a : hace.
Estoy aquí ___ el lunes. | desde | hace / por | Je suis ici depuis lundi. | Depuis + date : desde.
___ un mes viajando. (je) | Llevo | Hago / Estoy | Je voyage depuis un mois. | Llevar + durée.
Llevo dos horas ___. (attendre) | esperando | espero / esperado | J'attends depuis deux heures. | Llevar + durée + gérondif.
`
},
{
id: 'tournures', level: 3, mins: 3, title: 'Venir de, recommencer, avoir l\'habitude', sub: 'Acabar de, volver a, soler : trois tournures très pratiques.',
body: `
# Acabar de : venir de
> Acabo de llegar. = Je viens d'arriver.
> Acaba de salir. = Il vient de partir.
# Volver a : refaire, re-
> Vuelvo a llamar. = Je rappelle.
> ¿Puede volver a explicar? = Pouvez-vous réexpliquer ?
# Soler : avoir l'habitude de
> Suelo levantarme temprano. = J'ai l'habitude de me lever tôt.
> ¿Suele llover aquí? = Il pleut souvent ici ?
# Dejar de : arrêter de
> Dejó de llover. = Il a arrêté de pleuvoir.
! Toutes ces tournures se construisent avec un **infinitif** après.`,
ex: `
___ de llegar. (je viens de) | Acabo | Vengo / Vuelvo | Je viens d'arriver. | Venir de : acabar de.
¿Puede ___ a explicar? | volver | acabar / dejar | Pouvez-vous réexpliquer ? | Refaire : volver a.
___ levantarme temprano. (j'ai l'habitude) | Suelo | Sueño / Acabo | J'ai l'habitude de me lever tôt. | Soler (o → ue) : suelo.
Ya dejó de ___. | llover | llueve / lloviendo | Il a arrêté de pleuvoir. | Après dejar de : l'infinitif.
`
},
{
id: 'saber-conocer', level: 3, mins: 2, title: 'Saber ou conocer ?', sub: 'Deux verbes pour « savoir » et « connaître ».',
body: `
# Saber : savoir (une info, un savoir-faire)
> No sé. = Je ne sais pas.
> ¿Sabes dónde está? = Tu sais où c'est ?
> Sé nadar. = Je sais nager.
# Conocer : connaître (une personne, un lieu)
> Conozco a Paloma. = Je connais Paloma.
> ¿Conoces Lima? = Tu connais Lima ?
> Quiero conocer México. = Je veux découvrir le Mexique.
! Au passé, **conocer** veut dire **rencontrer** : Conocí a Paloma en Cuba = J'ai rencontré Paloma à Cuba.
? À « yo » : **sé** (avec accent) et **conozco**.`,
ex: `
No ___. | sé | conozco / se | Je ne sais pas. | Une info : saber, yo = sé.
¿___ a María? (tu) | Conoces | Sabes / Conozco | Tu connais María ? | Une personne : conocer.
¿___ dónde está el banco? | Sabes | Conoces / Sé | Tu sais où est la banque ? | Une info : saber.
Yo ___ nadar. | sé | conozco / sabo | Je sais nager. | Un savoir-faire : saber.
Quiero ___ Colombia. | conocer | saber / conozco | Je veux découvrir la Colombie. | Un lieu : conocer.
`
},
{
id: 'pieges-verbes', level: 3, mins: 3, title: 'Verbes qui se ressemblent', sub: 'Pedir ou preguntar, llevar ou traer, tomar…',
body: `
| Espagnol | Français | Exemple |
| pedir | demander (quelque chose), commander | Pido la cuenta. |
| preguntar | demander (poser une question) | Pregunto el camino. |
| llevar | emporter, porter, emmener | Para llevar. |
| traer | apporter, amener | ¿Me trae agua? |
| tomar | prendre (bus, boisson), boire | Tomo el bus. Tomo un café. |
| quedar | rester, se retrouver, aller (vêtement) | ¿Quedamos a las ocho? |
| salir | sortir, partir | El bus sale a las diez. |
| dejar | laisser | Dejo mi mochila aquí. |
! **Llevar** = vers là-bas (on emporte). **Traer** = vers ici (on apporte).
! **Pedir** une chose, **preguntar** une question.
? **Quedar** est très utilisé : ¿Quedamos? = On se retrouve ? Me queda bien = Ça me va bien. No queda nada = Il ne reste rien.`,
ex: `
___ la cuenta, por favor. (je demande) | Pido | Pregunto / Llevo | Je demande l'addition, s'il vous plaît. | Demander une chose : pedir.
Voy a ___ dónde está la estación. | preguntar | pedir / llevar | Je vais demander où est la gare. | Poser une question : preguntar.
¿Me ___ un vaso de agua? | trae | lleva / toma | Vous m'apportez un verre d'eau ? | Apporter vers moi : traer.
Para ___. (à emporter) | llevar | traer / tomar | À emporter. | Emporter : llevar.
¿___ a las ocho? (on se retrouve) | Quedamos | Salimos / Dejamos | On se retrouve à huit heures ? | Se retrouver : quedar.
`
},
{
id: 'se', level: 3, mins: 2, title: 'Se vende, se habla : le « on »', sub: 'Pour lire les panneaux et poser des questions générales.',
body: `
**Se** + verbe à la forme « il » = **on** + verbe.
> Se habla español. = On parle espagnol.
> Se vende. = À vendre.
> Se alquila. = À louer.
> ¿Se puede pagar con tarjeta? = On peut payer par carte ?
> ¿Cómo se dice…? = Comment on dit… ?
> ¿Se puede entrar? = On peut entrer ?
! **¿Se puede…?** est une formule magique : on peut fumer ? on peut nager ? on peut entrer ?
? Avec un nom au pluriel, le verbe se met au pluriel : **Se venden** recuerdos (souvenirs à vendre).`,
ex: `
¿___ puede pagar con tarjeta? | Se | Me / Lo | On peut payer par carte ? | On peut : se puede.
¿Cómo se ___ «gracias» en inglés? | dice | dices / digo | Comment on dit « gracias » en anglais ? | Se + forme il : dice.
Se ___ casa. (à vendre) | vende | venden / vendo | Maison à vendre. | Une chose : vende.
Se ___ habitaciones. (à louer) | alquilan | alquila / alquilo | Chambres à louer. | Plusieurs choses : alquilan.
`
},
{
id: 'diminutifs', level: 3, mins: 2, title: 'Les petits mots : -ito, -ita', sub: 'En Amérique latine, on en met partout.',
body: `
**-ito / -ita** rend un mot petit, gentil ou affectueux.
> un café → un cafecito = un petit café
> ahora → ahorita = tout de suite (ou… plus tard !)
> un momento → un momentito = un petit moment
> poco → poquito = un tout petit peu
> la casa → la casita = la petite maison
! **Ahorita** au Mexique et en Amérique centrale peut vouloir dire « maintenant »… ou « dans un moment ». Ne sois pas pressé !
? Ce n'est pas obligatoire, mais le comprendre t'évitera des surprises. Et l'utiliser te rendra sympathique.`,
ex: `
Un ___, por favor. (un petit moment) | momentito | momentita / momento poco | Un petit moment, s'il vous plaît. | Momento est masculin : momentito.
Un ___ de agua. (un tout petit peu) | poquito | pocito / poca | Un tout petit peu d'eau. | Poco devient poquito.
Una ___ en la playa. (petite maison) | casita | casito / casota | Une petite maison sur la plage. | Casa est féminin : casita.
`
},
{
id: 'subjonctif', level: 3, mins: 3, title: 'Le subjonctif : le reconnaître', sub: 'Pas besoin de le maîtriser. Juste de le reconnaître dans quelques phrases toutes faites.',
body: `
Le subjonctif inverse les voyelles : -ar → **-e**, -er/-ir → **-a**. C'est la même forme que l'impératif poli.
# Les phrases toutes faites à connaître
> Que tengas un buen día. = Passe une bonne journée.
> Que te vaya bien. = Bonne continuation.
> Que descanses. = Repose-toi bien.
> Que lo pases bien. = Amuse-toi bien.
> Ojalá. = Pourvu que, si seulement.
> Ojalá no llueva. = Pourvu qu'il ne pleuve pas.
> Cuando llegues, avísame. = Quand tu arrives, préviens-moi.
! Après **quiero que**, **para que**, **ojalá**, **cuando** (pour le futur), on trouve le subjonctif.
? Si tu utilises l'indicatif à la place, on te comprendra quand même. Concentre-toi sur les phrases toutes faites.`,
ex: `
Que ___ un buen día. | tengas | tienes / tener | Passe une bonne journée. | Formule : que tengas.
Ojalá no ___. | llueva | llueve / llover | Pourvu qu'il ne pleuve pas. | Après ojalá : subjonctif.
Que te ___ bien. | vaya | va / ir | Bonne continuation. | Formule : que te vaya bien.
Cuando ___, avísame. (llegar, tu) | llegues | llegas / llegar | Quand tu arrives, préviens-moi. | Cuando + futur : subjonctif.
`
},
];

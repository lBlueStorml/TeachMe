// Verbes espagnols. Réguliers : infinitif | français | * (essentiel)
// Irréguliers : formes données en entier (6 personnes séparées par des virgules).
export default {
regular: `
hablar | parler | *
trabajar | travailler | *
viajar | voyager | *
tomar | prendre, boire | *
comprar | acheter | *
necesitar | avoir besoin de | *
esperar | attendre, espérer | *
llamar | appeler
llamarse | s'appeler | *
mirar | regarder
escuchar | écouter
caminar | marcher
bailar | danser
nadar | nager
cocinar | cuisiner
cenar | dîner
desayunar | prendre le petit-déjeuner
visitar | visiter
alquilar | louer
cambiar | changer
ayudar | aider
preguntar | demander (une question)
contestar | répondre
estudiar | étudier
usar | utiliser
dejar | laisser
quedarse | rester
levantarse | se lever
ducharse | se doucher
descansar | se reposer
lavar | laver
entrar | entrer
bajar | descendre
subir | monter
reservar | réserver
olvidar | oublier
terminar | finir
gustar | plaire
mandar | envoyer
cobrar | encaisser, faire payer
comer | manger | *
beber | boire | *
aprender | apprendre | *
comprender | comprendre
vender | vendre
correr | courir
deber | devoir
creer | croire
vivir | vivre, habiter | *
escribir | écrire | *
abrir | ouvrir
recibir | recevoir
decidir | décider
compartir | partager
`,
irregular: [
{ inf: 'ser', fr: 'être (ce que c\'est)', top: true, pres: 'soy, eres, es, somos, sois, son', pret: 'fui, fuiste, fue, fuimos, fuisteis, fueron', pp: 'sido', ger: 'siendo', note: 'Pour l\'identité, l\'origine, le métier. Voir la règle « Ser ou estar ? ».' },
{ inf: 'estar', fr: 'être (état, lieu)', top: true, pres: 'estoy, estás, está, estamos, estáis, están', pret: 'estuve, estuviste, estuvo, estuvimos, estuvisteis, estuvieron', note: 'Pour l\'état et l\'endroit.' },
{ inf: 'tener', fr: 'avoir', top: true, pres: 'tengo, tienes, tiene, tenemos, tenéis, tienen', pret: 'tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron', futStem: 'tendr', note: 'Tener que + verbe = devoir.' },
{ inf: 'ir', fr: 'aller', top: true, pres: 'voy, vas, va, vamos, vais, van', pret: 'fui, fuiste, fue, fuimos, fuisteis, fueron', ger: 'yendo', note: 'Ir a + verbe = futur proche. Au passé, mêmes formes que ser.' },
{ inf: 'hacer', fr: 'faire', top: true, pres: 'hago, haces, hace, hacemos, hacéis, hacen', pret: 'hice, hiciste, hizo, hicimos, hicisteis, hicieron', futStem: 'har', pp: 'hecho', note: 'Aussi pour la météo : hace calor (il fait chaud).' },
{ inf: 'poder', fr: 'pouvoir', top: true, pres: 'puedo, puedes, puede, podemos, podéis, pueden', pret: 'pude, pudiste, pudo, pudimos, pudisteis, pudieron', futStem: 'podr', ger: 'pudiendo' },
{ inf: 'querer', fr: 'vouloir, aimer (quelqu\'un)', top: true, pres: 'quiero, quieres, quiere, queremos, queréis, quieren', pret: 'quise, quisiste, quiso, quisimos, quisisteis, quisieron', futStem: 'querr', note: 'Te quiero = je t\'aime. Pour être poli : quisiera (je voudrais).' },
{ inf: 'decir', fr: 'dire', top: true, pres: 'digo, dices, dice, decimos, decís, dicen', pret: 'dije, dijiste, dijo, dijimos, dijisteis, dijeron', futStem: 'dir', pp: 'dicho', ger: 'diciendo' },
{ inf: 'saber', fr: 'savoir', top: true, pres: 'sé, sabes, sabe, sabemos, sabéis, saben', pret: 'supe, supiste, supo, supimos, supisteis, supieron', futStem: 'sabr', note: 'No sé = je ne sais pas.' },
{ inf: 'venir', fr: 'venir', top: true, pres: 'vengo, vienes, viene, venimos, venís, vienen', pret: 'vine, viniste, vino, vinimos, vinisteis, vinieron', futStem: 'vendr', ger: 'viniendo' },
{ inf: 'dar', fr: 'donner', top: true, pres: 'doy, das, da, damos, dais, dan', pret: 'di, diste, dio, dimos, disteis, dieron', note: 'Dame = donne-moi.' },
{ inf: 'ver', fr: 'voir', top: true, pres: 'veo, ves, ve, vemos, veis, ven', pret: 'vi, viste, vio, vimos, visteis, vieron', pp: 'visto' },
{ inf: 'salir', fr: 'sortir, partir', top: true, pres: 'salgo, sales, sale, salimos, salís, salen', futStem: 'saldr', note: 'El bus sale a las ocho = le bus part à huit heures.' },
{ inf: 'poner', fr: 'mettre', pres: 'pongo, pones, pone, ponemos, ponéis, ponen', pret: 'puse, pusiste, puso, pusimos, pusisteis, pusieron', futStem: 'pondr', pp: 'puesto' },
{ inf: 'traer', fr: 'apporter', pres: 'traigo, traes, trae, traemos, traéis, traen', pret: 'traje, trajiste, trajo, trajimos, trajisteis, trajeron', ger: 'trayendo' },
{ inf: 'oír', fr: 'entendre', pres: 'oigo, oyes, oye, oímos, oís, oyen', pret: 'oí, oíste, oyó, oímos, oísteis, oyeron', futStem: 'oir', pp: 'oído', ger: 'oyendo', note: 'Oye = dis donc, écoute.' },
{ inf: 'conocer', fr: 'connaître, rencontrer', top: true, pres: 'conozco, conoces, conoce, conocemos, conocéis, conocen', note: 'Au passé : conocí = j\'ai rencontré.' },
{ inf: 'pedir', fr: 'demander, commander', top: true, pres: 'pido, pides, pide, pedimos, pedís, piden', pret: 'pedí, pediste, pidió, pedimos, pedisteis, pidieron', ger: 'pidiendo' },
{ inf: 'dormir', fr: 'dormir', top: true, pres: 'duermo, duermes, duerme, dormimos, dormís, duermen', pret: 'dormí, dormiste, durmió, dormimos, dormisteis, durmieron', ger: 'durmiendo' },
{ inf: 'volver', fr: 'revenir, rentrer', top: true, pres: 'vuelvo, vuelves, vuelve, volvemos, volvéis, vuelven', pp: 'vuelto' },
{ inf: 'pensar', fr: 'penser', pres: 'pienso, piensas, piensa, pensamos, pensáis, piensan' },
{ inf: 'empezar', fr: 'commencer', pres: 'empiezo, empiezas, empieza, empezamos, empezáis, empiezan', pret: 'empecé, empezaste, empezó, empezamos, empezasteis, empezaron' },
{ inf: 'entender', fr: 'comprendre', top: true, pres: 'entiendo, entiendes, entiende, entendemos, entendéis, entienden' },
{ inf: 'preferir', fr: 'préférer', pres: 'prefiero, prefieres, prefiere, preferimos, preferís, prefieren', pret: 'preferí, preferiste, prefirió, preferimos, preferisteis, prefirieron', ger: 'prefiriendo' },
{ inf: 'cerrar', fr: 'fermer', pres: 'cierro, cierras, cierra, cerramos, cerráis, cierran' },
{ inf: 'encontrar', fr: 'trouver', pres: 'encuentro, encuentras, encuentra, encontramos, encontráis, encuentran' },
{ inf: 'costar', fr: 'coûter', top: true, pres: 'cuesto, cuestas, cuesta, costamos, costáis, cuestan', note: 'Presque toujours à la forme « il » : ¿cuánto cuesta?' },
{ inf: 'jugar', fr: 'jouer', pres: 'juego, juegas, juega, jugamos, jugáis, juegan', pret: 'jugué, jugaste, jugó, jugamos, jugasteis, jugaron' },
{ inf: 'seguir', fr: 'suivre, continuer', pres: 'sigo, sigues, sigue, seguimos, seguís, siguen', pret: 'seguí, seguiste, siguió, seguimos, seguisteis, siguieron', ger: 'siguiendo' },
{ inf: 'sentirse', fr: 'se sentir', pres: 'siento, sientes, siente, sentimos, sentís, sienten', pret: 'sentí, sentiste, sintió, sentimos, sentisteis, sintieron', ger: 'sintiendo' },
{ inf: 'acostarse', fr: 'se coucher', pres: 'acuesto, acuestas, acuesta, acostamos, acostáis, acuestan' },
{ inf: 'acordarse', fr: 'se souvenir', pres: 'acuerdo, acuerdas, acuerda, acordamos, acordáis, acuerdan' },
{ inf: 'irse', fr: 'partir, s\'en aller', pres: 'voy, vas, va, vamos, vais, van', pret: 'fui, fuiste, fue, fuimos, fuisteis, fueron', ger: 'yendo', note: 'Me voy = je m\'en vais.' },
{ inf: 'llegar', fr: 'arriver', top: true, pret: 'llegué, llegaste, llegó, llegamos, llegasteis, llegaron' },
{ inf: 'buscar', fr: 'chercher', top: true, pret: 'busqué, buscaste, buscó, buscamos, buscasteis, buscaron' },
{ inf: 'pagar', fr: 'payer', top: true, pret: 'pagué, pagaste, pagó, pagamos, pagasteis, pagaron' },
{ inf: 'leer', fr: 'lire', pret: 'leí, leíste, leyó, leímos, leísteis, leyeron', ger: 'leyendo', pp: 'leído' },
{ inf: 'conducir', fr: 'conduire', pres: 'conduzco, conduces, conduce, conducimos, conducís, conducen', pret: 'conduje, condujiste, condujo, condujimos, condujisteis, condujeron', note: 'En Amérique latine, on dit aussi « manejar ».' },
{ inf: 'perder', fr: 'perdre', pres: 'pierdo, pierdes, pierde, perdemos, perdéis, pierden' },
{ inf: 'probar', fr: 'goûter, essayer', pres: 'pruebo, pruebas, prueba, probamos, probáis, prueban' },
{ inf: 'romper', fr: 'casser', pp: 'roto' },
{ inf: 'morir', fr: 'mourir', pres: 'muero, mueres, muere, morimos, morís, mueren', pret: 'morí, moriste, murió, morimos, moristeis, murieron', pp: 'muerto', ger: 'muriendo' },
{ inf: 'haber', fr: 'avoir (auxiliaire), y avoir', pres: 'he, has, ha, hemos, habéis, han', pret: 'hube, hubiste, hubo, hubimos, hubisteis, hubieron', futStem: 'habr', note: 'Sert à former le passé récent (he comido). « Il y a » se dit hay.' },
],
};

// Faux amis : mot espagnol | ce qu'on croit | vrai sens | exemple | traduction
export const falseFriends = `
embarazada | embarrassée | enceinte | Mi hermana está embarazada. | Ma sœur est enceinte.
constipado | constipé | enrhumé | Estoy constipado, tengo tos. | Je suis enrhumé, je tousse.
salir | salir | sortir, partir | El bus sale a las ocho. | Le bus part à huit heures.
largo | large | long | Es un viaje muy largo. | C'est un très long voyage.
la carta | la carte (plan) | la lettre, le menu | La carta, por favor. | La carte du restaurant, s'il vous plaît.
la tienda | la tente | le magasin | La tienda cierra a las nueve. | Le magasin ferme à neuf heures.
el éxito | la sortie | le succès | La fiesta fue un éxito. | La fête a été un succès.
la salida | la saleté | la sortie | ¿Dónde está la salida? | Où est la sortie ?
la ropa | la robe | les vêtements | Tengo que lavar mi ropa. | Je dois laver mes vêtements.
el vaso | le vase | le verre | Un vaso de agua, por favor. | Un verre d'eau, s'il vous plaît.
el polvo | le poulpe | la poussière | Hay mucho polvo. | Il y a beaucoup de poussière.
la burla | la burle | la moquerie | No es una burla. | Ce n'est pas une moquerie.
quitar | quitter | enlever | Quítate los zapatos. | Enlève tes chaussures.
la cola | la colle | la queue (file) | Hay mucha cola. | Il y a beaucoup de queue.
el cuarto | le quart (seulement) | la chambre, la pièce (aussi le quart) | Mi cuarto está arriba. | Ma chambre est en haut.
la nuca | la nuque… (si !) / la nuit | la nuque | Me duele la nuca. | J'ai mal à la nuque.
el campo | le camp | la campagne | Vivo en el campo. | J'habite à la campagne.
la boda | la botte | le mariage | Mañana es la boda. | Demain, c'est le mariage.
la firma | la firme | la signature | Su firma aquí, por favor. | Votre signature ici, s'il vous plaît.
el suceso | le succès | l'événement, le fait divers | Fue un suceso terrible. | C'était un événement terrible.
la sopa | la soupe… | la soupe (c'est un vrai ami !) | La sopa está caliente. | La soupe est chaude.
el bufete | le buffet | le cabinet d'avocat | Trabaja en un bufete. | Il travaille dans un cabinet d'avocat.
la oficina | l'officine | le bureau | Estoy en la oficina. | Je suis au bureau.
contestar | contester | répondre | No contesta el teléfono. | Il ne répond pas au téléphone.
el cava | la cave | le vin pétillant | Una copa de cava. | Une coupe de vin pétillant.
la pila | la pile (tas) | la pile (batterie), l'évier | Necesito pilas. | J'ai besoin de piles.
pronto | prompt | bientôt, tôt | Hasta pronto. | À bientôt.
el sobre | le sobre | l'enveloppe | Ponlo en un sobre. | Mets-le dans une enveloppe.
el tenedor | le teneur | la fourchette | ¿Me da un tenedor? | Vous me donnez une fourchette ?
la nota | la note (addition) | la note (école, musique) | Saqué buena nota. | J'ai eu une bonne note.
la propina | la propine | le pourboire | Deja una propina. | Laisse un pourboire.
el billete | le billet (de transport, en Amérique) | le billet de banque (en Amérique latine) | Solo tengo billetes grandes. | Je n'ai que des gros billets.
`.split('\n').filter((l) => !l.includes('(si !)') && !l.includes('vrai ami')).join('\n');

export const guide = `
En espagnol, **on lit presque tout comme ça s'écrit**. L'appli écrit la prononciation avec des lettres françaises, sous chaque phrase.
# La syllabe forte
La syllabe **soulignée en gras** est celle sur laquelle on appuie. Par exemple :
> cuenta = l'addition = KOUÈNN-ta
> ciudad = la ville = syou-DAD
> café = le café = ka-FÉ
! Appuyer sur la bonne syllabe compte plus que l'accent. Avec la bonne syllabe forte, on te comprendra.
# Les lettres à retenir
| On voit | On dit | Exemple |
| h | rien | hola : o-la |
| j | kh, un r qui racle | jamón : kha-MONN |
| ge, gi | khé, khi | gente : KHÈNN-té |
| ll | y | calle : KA-yé |
| ñ | gn | mañana : ma-GNA-na |
| u | ou | uno : OU-no |
| e | é | leche : LÉ-tché |
| z, ce, ci | s | cerveza : sèr-BÉ-sa |
| v | b | vino : BI-no |
| ch | tch | noche : NO-tché |
| que, qui | ké, ki | queso : KÉ-so |
| r au début, rr | r roulé fort | perro : PÉ-rro |
# Ce qui change du français
- **Toutes les lettres se prononcent**, même à la fin : buenos se dit bou-é-noss, avec le s.
- **Pas de son « an », « on », « in »** : le n se prononce bien. Dans l'appli, on l'écrit **nn** : un = ounn, cuenta = kouènn-ta.
- **Le e se dit toujours é ou è**, jamais « e » muet : noche = NO-tché.
- **Le u se dit ou** : Perú = pé-ROU.
? Ne t'inquiète pas pour le r roulé : un r français est compris partout.
# Les syllabes séparées par des points
Dans l'appli, les mots longs sont découpés : es·ta·ción. C'est pour lire plus facilement. Tu peux désactiver ces points dans les réglages.`;

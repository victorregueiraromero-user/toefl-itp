// Nivel examen: preguntas originales calibradas con el estilo del TOEFL ITP oficial
// (oraciones académicas largas, distractores que reordenan las mismas palabras,
// errores sutiles de forma de palabra, respuestas implícitas en Listening).
(function(){
const D="Real";
const S=(id,topic,q,a,o,why,trap,hint)=>({id,sec:"S",part:"Structure",diff:D,topic,q,a,o,why,trap,hint});
const W=(id,topic,q,a,fix,n,why,trap,hint)=>({id,sec:"W",part:"Written Expression",diff:D,topic,q,a,fix,n,why,trap,hint});
const L=(id,topic,lines,q,a,o,why,trap,hint)=>({id,sec:"L",part:"Part A",diff:D,topic,lines,q,a,o,why,trap,hint});
const R=(id,topic,ctx,hl,q,a,o,why,trap,hint)=>({id,sec:"R",part:"Reading",diff:D,topic,ctx,hl,q,a,o,why,trap,hint});

window.BANK_P=Object.assign(window.BANK_P||{},{
dustbowl:{t:"The Dust Bowl",p:[
"During the 1930s, a series of severe dust storms swept across the southern Great Plains of the United States, a region that came to be known as the Dust Bowl. The storms were most intense in parts of Kansas, Oklahoma, Texas, Colorado, and New Mexico. At their worst, they carried clouds of fine soil hundreds of miles to the east, darkening the sky over cities as distant as Chicago and New York. Although drought was the immediate trigger, the disaster had its roots in decisions made decades earlier.",
"In the late nineteenth and early twentieth centuries, settlers were drawn to the plains by inexpensive land and by a series of unusually wet years. Encouraged by high wheat prices during the First World War, farmers plowed up millions of acres of native grassland. The deep roots of these prairie grasses had held the soil in place for thousands of years, trapping moisture even during dry periods. Once the grasses were removed, little remained to anchor the topsoil. As long as the rains continued, this vulnerability went largely unnoticed.",
"When the rains failed in 1931, crops withered and the exposed earth dried into a fine powder. Strong winds, common on the flat, treeless plains, lifted the soil into the air. Some storms were so dense that people could not see a hand held in front of their faces, and residents stuffed wet cloths around doors and windows in a largely futile attempt to keep the dust out. Thousands of families, unable to grow crops or pay their debts, abandoned their farms and moved west in search of work.",
"The federal government eventually responded with programs designed to restore the land. Farmers were paid to adopt practices such as plowing along the natural contours of the land and rotating crops, and millions of trees were planted in long rows to break the force of the wind. These measures, combined with the return of rain at the end of the decade, gradually brought the storms under control. The experience also left a lasting legacy: it convinced many Americans that soil was a resource that had to be actively protected."]},
birdnav:{t:"How Migrating Birds Find Their Way",p:[
"Each year, billions of birds migrate between their breeding grounds and their wintering areas, and many of them travel thousands of kilometers with remarkable precision. Some species return not merely to the same region but to the same tree or nest year after year. How birds accomplish such feats of navigation has puzzled observers for centuries, and although many questions remain, researchers have identified several mechanisms that birds appear to rely on.",
"One of the most important of these is the Sun. Experiments conducted in the 1950s showed that caged starlings, which became restless during the migration season, consistently oriented themselves in their migratory direction when they could see the Sun. When mirrors were used to shift the apparent position of the Sun, the birds shifted their orientation accordingly. Because the Sun moves across the sky during the day, however, a bird using it as a compass must also have an internal sense of time, allowing it to compensate for the Sun's changing position.",
"Many songbirds migrate at night, when the Sun is not available. In a well-known series of studies, young indigo buntings were placed in a planetarium, where the pattern of stars could be controlled. The birds oriented themselves using the stars near the North Star, the point around which the night sky appears to rotate. Remarkably, buntings that had been raised under an artificial sky that rotated around a different star later used that star as their reference point. This finding suggests that the star compass is not inherited but learned during the first months of life.",
"Birds can also detect the Earth's magnetic field. On overcast nights, when neither the Sun nor the stars are visible, many species continue to fly in the correct direction, and laboratory studies have shown that altering the magnetic field around caged birds can change the direction in which they attempt to fly. Scientists still debate exactly how birds sense magnetism. It is likely that no single mechanism is sufficient on its own; instead, birds probably combine information from several sources, relying on whichever is most dependable under the conditions they encounter."]}
});

const Q=[
// ---------- STRUCTURE ----------
S("XS1","Sujeto faltante","_____ of the Great Lakes, Lake Superior holds more water than the other four combined.",0,[
["The largest",""],["It is the largest","Crea una segunda oración pegada con coma: dos verbos (is, holds) sin conector."],["Because the largest","'Because' necesita sujeto y verbo después."],["Being largest","Falta 'the' con el superlativo y suena incompleto."]],
"Al inicio va una frase que describe a Lake Superior, **sin verbo**: 'The largest of the Great Lakes'. El verbo principal ya está: holds.","Si la oración ya tiene sujeto y verbo, el hueco no puede traer otro verbo conjugado.",
"Cuenta los verbos: ¿cuál es el verbo principal de Lake Superior? Si ya está, el hueco no lleva verbo."),
S("XS2","Verbo principal","Glaciers _____ when more snow falls in winter than melts in summer.",0,[
["form",""],["forming","Una forma -ing sola no puede ser el verbo principal."],["which form","Con 'which' la oración se queda sin verbo principal."],["are formed it","'it' sobra: ya hay sujeto (Glaciers)."]],
"'Glaciers' necesita su verbo principal: **form**. Lo que sigue (when...) es una cláusula secundaria.","Sujeto + hueco + when... = casi siempre falta el verbo principal.",
"Glaciers es el sujeto. ¿Dónde está su verbo? 'falls' y 'melts' pertenecen a la parte de when."),
S("XS3","Orden de palabras","Hummingbirds are the only birds _____ backward.",2,[
["can fly that","El relativo 'that' va antes del verbo."],["that fly can","Orden imposible: el modal va antes del verbo."],["that can fly",""],["they can fly","Dos oraciones sin conector."]],
"Cláusula relativa: **that + can + fly**. En el ITP las cuatro opciones suelen tener las mismas palabras en distinto orden.","Cuando las opciones son las mismas palabras reordenadas, busca el orden normal: relativo + modal + verbo.",
"Las cuatro opciones usan casi las mismas palabras. Elige el orden normal: that + modal + verbo."),
S("XS4","There is","In the deepest parts of the ocean, _____ almost no light from the Sun.",1,[
["it is","'it' no tiene a qué referirse; para existencia se usa there."],["there is",""],["is","Falta el sujeto."],["where is","'where' convierte todo en cláusula sin verbo principal."]],
"Para decir que algo existe (o no existe): **there is** almost no light.","Existencia = there is/are. 'It is' es la trampa más común.",
"La idea es 'no hay luz'. ¿Cómo se dice 'hay' en inglés?"),
S("XS5","Aposición","Sacagawea, _____, guided the Lewis and Clark expedition across the Rocky Mountains.",3,[
["was a young Shoshone woman","Daría dos verbos (was, guided) sin conector."],["who a young Shoshone woman","'who' necesita verbo: who was..."],["she was a young Shoshone woman","Oración dentro de la oración."],["a young Shoshone woman",""]],
"Entre comas va una **aposición**: solo un sustantivo que describe a Sacagawea. El verbo principal es guided.","Sujeto, ____, verbo: el hueco entre comas casi siempre es un sustantivo sin verbo.",
"El verbo principal es 'guided'. Lo que va entre comas solo describe a Sacagawea."),
S("XS6","Participio inicial","_____ in 1869, the transcontinental railroad reduced the trip across the United States from months to about a week.",1,[
["Completing","Activo: diría que el ferrocarril completó algo."],["Completed",""],["It was completed","Dos oraciones unidas solo con coma."],["When completing","También activo; el ferrocarril no completa nada."]],
"El ferrocarril **fue completado** (pasiva): participio **Completed**. Describe al sujeto the railroad.","Frase inicial sin sujeto: decide activo (-ing) o pasivo (participio) según el sujeto principal.",
"¿El ferrocarril completó algo o fue completado? Eso decide entre -ing y -ed."),
S("XS7","Comparación con than","Sound travels faster through water _____ through air.",0,[
["than it does",""],["than does it","Inversión incorrecta aquí."],["as it does","Con 'faster' se usa than, no as."],["than it","Falta el verbo auxiliar (does)."]],
"Comparativo (faster) + **than**, y el verbo se repite con does: than it does through air.","faster/more... siempre con than. 'as' es para as...as.",
"'faster' es comparativo: ¿than o as? Luego revisa que la segunda parte tenga verbo."),
S("XS8","Conector de resultado","Pure gold is very soft, _____ it is usually mixed with other metals to make jewelry.",2,[
["or","'or' presenta alternativa, no resultado."],["that","'that' no une dos oraciones completas así."],["so",""],["whether","'whether' introduce duda."]],
"La segunda parte es **resultado** de la primera (es blando, por eso se mezcla): **so**.","Causa, so + resultado. Lee la relación lógica entre las dos ideas.",
"¿La segunda idea es una consecuencia de la primera? Busca el conector de resultado."),
S("XS9","Sustantivo como sujeto","_____ of new medicines often takes more than ten years.",3,[
["To develop","'To develop of' es imposible."],["It develops","Dos sujetos y 'of' sin sentido."],["Developed","Participio: no puede ser sujeto."],["The development",""]],
"El sujeto debe ser un sustantivo: **The development of** new medicines takes...","Antes de 'of' normalmente va un sustantivo, no un verbo.",
"Después del hueco viene 'of'. ¿Qué tipo de palabra va antes de 'of'?"),
S("XS10","That of","The climate of Seattle is milder than _____ of Chicago.",0,[
["that",""],["those","'climate' es singular."],["it","'it of Chicago' no existe."],["the one is","Agrega un verbo que sobra."]],
"Para no repetir 'the climate' se usa **that of**. Singular → that; plural → those.","Comparaciones: compara lo mismo con lo mismo (clima con clima), no clima con ciudad.",
"Se compara el clima de Seattle con el clima de Chicago. ¿Qué palabra reemplaza 'the climate'?"),
S("XS11","Inversión con only","Only after the invention of the telescope _____ observe the moons of Jupiter.",1,[
["astronomers were able to","Falta la inversión obligatoria."],["were astronomers able to",""],["astronomers able to","Falta el verbo."],["were able astronomers to","Orden imposible."]],
"'Only after...' al inicio exige **inversión**: verbo + sujeto → were astronomers able to.","Only/Not until/Hardly/Never/Seldom al inicio = orden de pregunta.",
"La oración empieza con 'Only after'. Eso obliga a un orden especial."),
S("XS12","Whose","Emily Dickinson, _____ poems were mostly published after her death, wrote nearly 1,800 poems.",2,[
["who","'who poems' no tiene sentido."],["which","'which' es para cosas y no indica posesión."],["whose",""],["her","Crearía otra oración sin conector."]],
"Los poemas **de ella**: posesión → **whose** poems.","Relativo + sustantivo directamente después = whose.",
"Después del hueco viene un sustantivo (poems) que le pertenece a ella."),
S("XS13","Because of","Many early settlers on the Great Plains built houses of sod _____ the shortage of trees.",0,[
["because of",""],["because","Después de 'because' va sujeto + verbo."],["since","Igual que because: necesita oración."],["so that","Indica propósito y necesita oración."]],
"Después viene solo un sustantivo (the shortage): **because of** + sustantivo.","because + oración / because of + sustantivo. Mira lo que sigue al hueco.",
"Mira lo que viene después del hueco: ¿es una oración con verbo o solo un sustantivo?"),
S("XS14","Paralelismo","Bats use echolocation to find food, _____, and to communicate with one another.",3,[
["avoiding obstacles","Rompe el paralelismo (to find, to communicate)."],["they avoid obstacles","Oración completa en una lista."],["obstacles are avoided","Cambia a pasiva en medio de la lista."],["to avoid obstacles",""]],
"Lista paralela: to find, **to avoid**, to communicate. Todos con la misma forma.","En listas (A, B, and C) todos los elementos tienen la misma forma.",
"Es una lista de tres cosas. Mira la forma de la primera y la última."),
S("XS15","It + adjetivo","_____ to predict exactly when a volcano will erupt.",1,[
["Difficult is","Orden imposible en inglés."],["It is difficult",""],["It difficult","Falta el verbo is."],["That is difficult","'That' no anticipa el infinitivo."]],
"Sujeto vacío **It** + is + adjetivo + to: It is difficult to predict...","It is + adjetivo + to + verbo. El inglés siempre necesita sujeto.",
"El inglés siempre necesita sujeto y verbo. ¿Cuál opción tiene los dos?"),
S("XS16","Subjuntivo","The law requires that every new building _____ able to withstand strong earthquakes.",2,[
["is","Requires that pide forma base."],["will be","No se usa futuro aquí."],["be",""],["being","No es verbo conjugado."]],
"Después de require/insist/recommend that va el **verbo base**: that every building **be** able.","require/suggest/insist that + verbo base, aunque el sujeto sea singular.",
"'requires that...' es una de esas expresiones que usan la forma base del verbo."),
S("XS17","Participio reducido","Penicillin, _____ by Alexander Fleming in 1928, was the first widely used antibiotic.",0,[
["discovered",""],["was discovered","Dos verbos conjugados: was discovered y was."],["which discovered","Activo: diría que la penicilina descubrió algo."],["it was discovered","Oración dentro de la oración."]],
"Cláusula reducida: (which was) **discovered** by Fleming. El verbo principal es 'was the first'.","Entre comas + by... = participio pasado.",
"El verbo principal ya está (was the first). Lo de entre comas describe, no lleva verbo conjugado."),
S("XS18","Not until","Not until the twentieth century _____ that some stars are billions of years old.",3,[
["scientists realized","Falta la inversión."],["scientists did realize","Orden normal, no invertido."],["realized scientists","Inversión sin auxiliar: incorrecta."],["did scientists realize",""]],
"'Not until' al inicio: auxiliar + sujeto + verbo base → **did scientists realize**.","Inversión en pasado simple = did + sujeto + verbo base.",
"'Not until' al inicio exige orden de pregunta. ¿Cómo se pregunta en pasado?"),
S("XS19","Most / almost","_____ of the energy used in the United States comes from fossil fuels.",1,[
["Almost","'Almost' es adverbio; necesita 'almost all'."],["Most",""],["The most","'The most' es superlativo, no 'la mayoría'."],["Mostly","Adverbio: no puede ser sujeto."]],
"'La mayor parte de' = **Most of**. Sin 'the'.","most of = la mayoría. almost = casi. the most = el/la más.",
"Quieres decir 'la mayor parte de'. Tres opciones se parecen; solo una funciona como sujeto."),
S("XS20","Adverbio comparativo","The cheetah can accelerate _____ than most sports cars.",2,[
["more quick","'accelerate' es verbo: necesita adverbio."],["most quickly","Superlativo con than: incorrecto."],["more quickly",""],["quickly","Falta el comparativo para usar than."]],
"Describe cómo acelera (verbo) → adverbio; con than → comparativo: **more quickly**.","Verbo + adverbio. Than + comparativo.",
"Describe un verbo (accelerate) y hay un 'than'. Necesitas dos cosas a la vez."),
S("XS21","Orden con cláusula","Tornadoes _____ air rises rapidly in a violent thunderstorm.",1,[
["when can form warm","Orden imposible."],["can form when warm",""],["can form warm when","'warm' queda suelto."],["warm can form when","Orden imposible."]],
"Sujeto + verbo + cláusula: Tornadoes **can form when warm** air rises.","Mismas palabras reordenadas: arma primero sujeto + verbo, luego el conector.",
"Primero arma 'Tornadoes + verbo'. Luego 'when + sujeto + verbo'."),
S("XS22","Although + but","Although bamboo looks like a tree, _____ a type of grass.",0,[
["it is actually",""],["but it is actually","Although y but juntos: doble conector."],["actually","Falta sujeto y verbo."],["is actually","Falta el sujeto."]],
"Although ya une las dos partes. La segunda necesita sujeto + verbo: **it is actually**.","Although/because + ..., la otra parte NO lleva but/so.",
"La oración ya empieza con 'Although'. ¿Hace falta otro conector?"),

// ---------- WRITTEN EXPRESSION ----------
W("XW1","Forma de palabra","The {A:discovery} of penicillin was one of the {B:most} {C:importance} medical advances {D:of} the twentieth century.",2,"important",
["Correcto: sustantivo sujeto.","Correcto: superlativo.","","Correcto."],"Antes del sustantivo 'advances' va un adjetivo: most **important**. 'importance' es sustantivo.","most + adjetivo + sustantivo. Revisa terminaciones: -ance/-ence son sustantivos.",
"Antes de 'medical advances' necesitas un adjetivo. Revisa la terminación de cada palabra."),
W("XW2","Plural","Hawaii is made up of {A:eight} main {B:island} and {C:more than} one hundred {D:smaller} ones.",1,"islands",
["Correcto.","","Correcto.","Correcto: comparativo."],"'eight' exige plural: eight main **islands**.","Número mayor que uno + sustantivo singular = error típico.",
"Después de un número mayor que uno, ¿singular o plural?"),
W("XW3","Relativo para cosas","A thermostat is {A:a device} {B:who} {C:automatically} controls the temperature of a room {D:or} building.",1,"that / which",
["Correcto.","","Correcto: adverbio antes del verbo.","Correcto."],"Un aparato es una cosa: **that/which**, no who.","who = personas. which/that = cosas y animales.",
"¿Un termostato es persona o cosa?"),
W("XW4","Orden de palabras","Penguins have {A:feathers waterproof} that {B:keep} them {C:dry} {D:even in} icy water.",0,"waterproof feathers",
["","Correcto: concuerda con feathers.","Correcto: adjetivo después de keep.","Correcto."],"En inglés el adjetivo va antes del sustantivo: **waterproof feathers**.","Adjetivo después del sustantivo = error de orden (muy común en el ITP).",
"Lee cada parte subrayada: ¿alguna tiene el adjetivo en el lugar del español?"),
W("XW5","Paralelismo","Earthworms improve soil by {A:breaking down} dead plants, {B:mixing} the layers, and {C:creation} tunnels for air {D:and} water.",2,"creating",
["Correcto.","Correcto.","","Correcto."],"Lista paralela: breaking, mixing, **creating**. 'creation' es sustantivo.","En listas, todas las partes con la misma forma (-ing, -ing, -ing).",
"Hay una lista de tres acciones. ¿Todas tienen la misma forma?"),
W("XW6","Preposición","The human skeleton {A:consists in} more than two hundred bones {B:that} {C:support} the body and {D:protect} its organs.",0,"consists of",
["","Correcto.","Correcto: plural (bones).","Correcto: paralelo a support."],"'Estar formado por' = **consist of**.","Verbos con preposición fija: consist of, depend on, result in.",
"Revisa la preposición que acompaña a 'consist'."),
W("XW7","Participio inicial","{A:Building} in the twelfth century, the cathedral {B:still} attracts {C:thousands of} visitors {D:every} year.",0,"Built",
["","Correcto.","Correcto.","Correcto."],"La catedral **fue construida**: pasiva → **Built**.","Frase inicial: -ing = el sujeto hace la acción; -ed = la recibe.",
"¿La catedral construyó algo o fue construida?"),
W("XW8","Despite vs although","Many people fear sharks, {A:despite} {B:attacks} on humans {C:are} {D:extremely} rare.",0,"although",
["","Correcto.","Correcto: plural.","Correcto: adverbio + adjetivo."],"Después viene una oración (attacks are rare): **although**. 'despite' va con sustantivo.","despite + sustantivo / although + oración.",
"Mira lo que sigue a 'despite': ¿hay sujeto y verbo?"),
W("XW9","Preposición sobrante","Some stars are so far away {A:that} their light takes {B:millions of} years {C:to reach} {D:to} Earth.",3,"(quitar 'to')",
["Correcto: so...that.","Correcto.","Correcto.",""],"'reach' no lleva preposición: to reach **Earth**.","reach, enter, discuss, marry: verbos sin preposición.",
"Uno de los verbos ya no necesita preposición."),
W("XW10","Adverbio","After gold {A:was discovered} in the {B:nearby} hills, the population of the city grew {C:rapid} {D:within} a few years.",2,"rapidly",
["Correcto: pasiva.","Correcto.","","Correcto."],"Describe cómo creció (verbo): adverbio **rapidly**.","Verbo + adverbio (-ly). Sustantivo + adjetivo.",
"¿La palabra describe un verbo o un sustantivo?"),
W("XW11","Concordancia","Sea otters are {A:among} the few mammals that {B:uses} tools, {C:such as} rocks, to open {D:shellfish}.",1,"use",
["Correcto.","","Correcto.","Correcto."],"'that' se refiere a 'mammals' (plural): that **use**.","El verbo de una relativa concuerda con el sustantivo al que se refiere.",
"¿A qué palabra se refiere 'that'? Revisa si es singular o plural."),
W("XW12","Thousands of","The Amazon River carries more water than {A:any} other river and {B:is} home to {C:thousand} of species {D:of} plants and animals.",2,"thousands",
["Correcto: any other + singular.","Correcto.","","Correcto."],"'De miles de' = **thousands of** (plural). 'thousand' sin -s solo va con un número: two thousand.","thousands of / millions of + plural. two thousand / three million sin -s.",
"Revisa la cantidad: ¿se dice 'thousand of' o 'thousands of'?"),
W("XW13","Forma de palabra","The {A:invent} of the printing press {B:made} books {C:far} more {D:widely} available.",0,"invention",
["","Correcto.","Correcto: far + comparativo.","Correcto: adverbio."],"Después de 'The' y antes de 'of' va un sustantivo: **invention**.","The + ___ + of = sustantivo.",
"Entre 'The' y 'of' debe ir un tipo de palabra específico."),
W("XW14","Pronombre","Each of the planets {A:in} our solar system {B:travels} around the Sun in {C:their} own {D:orbit}.",2,"its",
["Correcto.","Correcto: each = singular.","","Correcto."],"'Each' es singular: **its** own orbit.","Each/every = singular: verbo con -s y pronombre its/his/her.",
"El sujeto real es 'Each'. ¿Singular o plural?"),
W("XW15","Superlativo","No other {A:natural} substance {B:is} as hard as diamond, {C:which} makes it the {D:most hard} material for cutting tools.",3,"hardest",
["Correcto.","Correcto.","Correcto.",""],"'hard' es un adjetivo corto: superlativo **the hardest**.","Adjetivo de una sílaba: -er/-est, nunca more/most.",
"Revisa cómo se forma el superlativo de un adjetivo corto."),
W("XW16","Gerundio tras preposición","Scientists must {A:identify} the virus that causes a disease {B:before} {C:to develop} a vaccine {D:against} it.",2,"developing",
["Correcto: modal + base.","Correcto.","","Correcto."],"'Before' es preposición: va con -ing → before **developing**.","Preposición + verbo = -ing (before, after, without, by).",
"'before' es preposición. ¿Qué forma del verbo va después?"),
W("XW17","Like / alike","Crocodiles are cold-blooded, {A:which} means they {B:depend} on the sun {C:for} warmth, {D:alike} other reptiles.",3,"like",
["Correcto.","Correcto.","Correcto.",""],"'Como otros reptiles' = **like** other reptiles. 'alike' va al final (they are alike).","like + sustantivo / alike al final o después de be.",
"Una palabra se parece a otra pero no se usa antes de un sustantivo."),
W("XW18","Number / amount","The {A:amount} of people who {B:visit} national parks {C:has} grown {D:steadily}.",0,"number",
["","Correcto.","Correcto: the number = singular.","Correcto: adverbio."],"'people' es contable: **number**. 'amount' es para incontables (water, money).","amount + incontable / number + contable plural.",
"'people' se puede contar. ¿amount o number?"),
W("XW19","Pasiva","Coffee {A:is grow} in more than fifty countries, {B:most of} {C:which} are located {D:near} the equator.",0,"is grown",
["","Correcto.","Correcto: most of which.","Correcto."],"Pasiva = be + participio: is **grown**.","be + verbo base = error. be + participio (pasiva) o be + -ing.",
"Después de 'is' el verbo no puede ir en forma base."),
W("XW20","Sujeto doble","The Rocky Mountains {A:they} {B:stretch} more than 4,800 kilometers {C:from} Canada {D:to} New Mexico.",0,"(quitar 'they')",
["","Correcto.","Correcto.","Correcto."],"El sujeto ya es 'The Rocky Mountains'; **they** sobra.","Sujeto + pronombre (The mountains they...) = error.",
"¿Cuántas veces aparece el sujeto?"),
W("XW21","Forma de palabra","The {A:growth} of cities in the nineteenth century {B:led to} serious problems {C:with} {D:sanitary}.",3,"sanitation",
["Correcto: sustantivo.","Correcto.","Correcto.",""],"Después de la preposición 'with' va un sustantivo: **sanitation**.","Preposición + sustantivo. 'sanitary' es adjetivo.",
"Después de una preposición va un sustantivo. ¿Lo es la última palabra subrayada?"),
W("XW22","Adverbio","Glass, {A:which} is made {B:mostly} from sand, {C:becomes} soft when it is heated {D:sufficient}.",3,"sufficiently",
["Correcto.","Correcto: adverbio.","Correcto: concuerda con glass.",""],"Modifica 'heated' (verbo): adverbio **sufficiently**.","Adjetivo donde debería ir adverbio: la trampa más repetida.",
"¿Qué describe la última palabra: un sustantivo o una acción?"),
W("XW23","Concordancia","{A:Every} spring, the river {B:floods} the valley and {C:leave} behind {D:a layer of} rich soil.",2,"leaves",
["Correcto.","Correcto.","","Correcto."],"Mismo sujeto (the river) para los dos verbos: floods and **leaves**.","Dos verbos unidos con and comparten sujeto: ambos con -s.",
"Hay dos verbos para 'the river'. ¿Los dos concuerdan?"),
W("XW24","For / since","Scientists have {A:studied} the giant panda {B:since} more than fifty years, {C:but} much about its behavior {D:remains} unknown.",1,"for",
["Correcto: present perfect.","","Correcto.","Correcto: much = singular."],"Duración (fifty years) = **for**. 'since' va con un momento (since 1970).","for + duración / since + punto en el tiempo.",
"'more than fifty years' es una duración, no una fecha."),
W("XW25","Whose","The Great Wall of China, {A:which} construction {B:began} more than two thousand years ago, {C:stretches} across {D:northern} China.",0,"whose",
["","Correcto.","Correcto.","Correcto."],"La construcción **de la muralla**: posesión → **whose** construction.","Relativo + sustantivo = whose.",
"Después del relativo viene un sustantivo (construction) que pertenece a la muralla."),
W("XW26","Lie / lay","Sea turtles return to the beach {A:where} they were born to {B:lie} {C:their} eggs in the {D:sand}.",1,"lay",
["Correcto.","","Correcto.","Correcto."],"Poner huevos = **lay** eggs (lay tiene objeto). 'lie' = estar acostado.","lay + objeto / lie sin objeto.",
"Uno de los verbos se confunde con otro muy parecido."),
W("XW27","Forma de palabra","Honeybees perform a dance to tell {A:other} bees the {B:direct} and distance {C:of} a {D:food source}.",1,"direction",
["Correcto.","","Correcto.","Correcto."],"Paralelo con 'distance' (sustantivo): **direction**.","the + ___ + and + sustantivo: ambos sustantivos.",
"Se unen dos palabras con 'and'. ¿Son del mismo tipo?"),
W("XW28","Tiempo verbal","The discovery of gold in California {A:brought} {B:tens of thousands of} people to the West {C:in search of} wealth, and the population of San Francisco {D:grows} rapidly in 1849.",3,"grew",
["Correcto: pasado.","Correcto.","Correcto.",""],"'In 1849' es pasado: **grew**.","Fecha pasada + presente = error.",
"La oración tiene una fecha. ¿Todos los verbos están en el mismo tiempo?"),
W("XW29","Superlativo","Rising nearly 8,850 meters {A:above} sea level, Mount Everest {B:is} the {C:world's} {D:higher} peak.",3,"highest",
["Correcto.","Correcto.","Correcto: posesivo.",""],"'the world's ... peak' compara con todos: superlativo **highest**.","the + ___ + in/of el grupo = superlativo.",
"Se compara con todas las montañas del mundo."),
W("XW30","Incontables","Archaeologists have found {A:strong} {B:evidence} that early humans {C:used} fire, although {D:there are} little information about how they controlled it.",3,"there is",
["Correcto.","Correcto: incontable.","Correcto.",""],"'information' es incontable: **there is** little information.","Incontables (evidence, information, research) = singular.",
"¿'information' se puede contar en inglés? Revisa el verbo."),

// ---------- LISTENING PART A ----------
L("XL1","Idiom de acuerdo",[["W","I can't believe how much reading the professor assigned for this weekend."],["M","Tell me about it. I'll be in the library until Sunday night."]],"What does the man mean?",1,[
["He wants the woman to describe the assignment.","Trampa: interpreta 'tell me about it' literalmente."],["He also has a lot of work to do.",""],["He will meet the professor in the library.","Mezcla palabras oídas."],["He has already finished the reading.","Contradice 'until Sunday night'."]],
"'Tell me about it' = **ya lo sé, a mí también me pasa**.","Los idioms casi nunca significan lo literal.","'Tell me about it' no es una petición. Escucha lo que dice después."),
L("XL2","Consejo indirecto",[["M","Do you think I should take the job at the bank?"],["W","I'd think twice if I were you. The hours are pretty long."]],"What does the woman mean?",2,[
["He should apply at two banks.","Trampa con 'twice'."],["She wants to work at the bank too.","No lo dice."],["He should consider the decision carefully.",""],["He should accept the job right away.","Lo contrario."]],
"'I'd think twice' = **piénsalo bien, tengo dudas**.","think twice = reconsiderar.","'If I were you' introduce un consejo. ¿Es a favor o en contra?"),
L("XL3","Condicional irreal",[["W","Did you finish the chemistry lab report?"],["M","I would have if my computer hadn't crashed."]],"What does the man mean?",0,[
["He was not able to finish the report.",""],["He finished it on a different computer.","No lo dice."],["His computer is working well now.","Lo contrario."],["He doesn't have a report to write.","Sí lo tiene."]],
"'I would have (finished) if...hadn't' = **no lo terminó**.","would have + if hadn't = lo contrario pasó.","Condicional en pasado: dice lo que NO pasó."),
L("XL4","Rechazo formal",[["M","Professor Lee, could I turn in my paper on Monday instead of Friday?"],["W","I'm afraid that's out of the question."]],"What does the professor mean?",3,[
["She has a question about his paper.","Trampa con 'question'."],["She is afraid he won't finish it.","Trampa con 'afraid'."],["He may turn it in on Monday.","Lo contrario."],["She won't accept the paper late.",""]],
"'Out of the question' = **imposible**.","Los distractores repiten palabras que oíste (question, afraid).","'out of the question' es una forma educada de decir no."),
L("XL5","Queja implícita",[["W","The cafeteria is serving pizza again."],["M","That's the third time this week. I'm starting to get tired of it."]],"What does the man imply?",1,[
["He is too tired to eat.","Trampa con 'tired'."],["He would like the cafeteria to serve something else.",""],["He has eaten pizza only once this week.","Contradice 'third time'."],["He goes to the cafeteria three times a day.","Mezcla números."]],
"'Get tired of' = **aburrirse de algo**. Quiere otra comida.","tired of ≠ tired. Una palabra puede cambiar el sentido.","'tired of' no es lo mismo que cansado."),
L("XL6","Plan cancelado",[["M","I heard you're moving off campus next semester."],["W","That was the plan, but the rent turned out to be more than I could afford."]],"What can be inferred about the woman?",0,[
["She will probably stay on campus.",""],["She has already found an apartment.","No lo dice."],["She is moving next semester.","Era el plan, ya no."],["Her campus housing became more expensive.","Habla del alquiler fuera del campus."]],
"'That was the plan, but...' = **ya no lo hará**.","'That was the plan' / 'I was going to' = no va a pasar.","'That was the plan' está en pasado. ¿Sigue en pie?"),
L("XL7","Rechazo con razón",[["W","Can you give me a ride to the airport tomorrow morning?"],["M","I'd be glad to, but my car is in the shop until Thursday."]],"What does the man mean?",2,[
["He is going shopping on Thursday.","Trampa: 'in the shop' = en el taller."],["He will take her to the airport.","Lo que dice después de 'but' lo niega."],["He can't drive her to the airport.",""],["He works at a car repair shop.","No lo dice."]],
"'In the shop' = **en el taller**. No tiene coche.","Lo importante viene después de 'but'.","Escucha lo que viene después de 'but'."),
L("XL8","Elogio con negación",[["M","How did your interview go?"],["W","I couldn't have asked for a better one."]],"What does the woman mean?",3,[
["She didn't ask any questions.","Trampa con 'asked'."],["She wanted a better interview.","Lo contrario."],["She will have another interview.","No lo dice."],["The interview went very well.",""]],
"'Couldn't have asked for better' = **fue perfecto**.","Negativo + comparativo (couldn't be better) = lo máximo.","Una negación con 'better' puede ser muy positiva."),
L("XL9","So did I",[["W","I thought you were going to the conference in Chicago."],["M","So did I, until my flight was canceled."]],"What does the man mean?",1,[
["He is flying to Chicago tonight.","Su vuelo se canceló."],["He didn't go to the conference.",""],["The conference was canceled.","Se canceló el vuelo, no la conferencia."],["He thought the woman was going.","Trampa con 'so did I'."]],
"'So did I (think so), until...' = **pensaba ir, pero no fue**.","Distingue qué se canceló: el vuelo, no la conferencia.","'So did I' = yo también lo pensaba. ¿Qué cambió?"),
L("XL10","Inferencia sobre tercero",[["M","This is the last time I lend Steve my notes."],["W","Did he lose them again?"]],"What can be inferred about Steve?",0,[
["He has lost the man's notes before.",""],["He lends his notes to the woman.","Al revés."],["He takes very good notes.","No se dice."],["He will return the notes soon.","Contradice 'lose'."]],
"'Again' revela que **ya había pasado antes**.","Palabras como again, still, already esconden la inferencia.","Una sola palabra de la mujer revela la historia."),
L("XL11","Necesidad",[["W","Are you coming to the review session tonight?"],["M","I've got no choice. I'm way behind in that class."]],"What does the man mean?",2,[
["He can't come because he's behind schedule.","Lo contrario."],["He doesn't have to choose a class.","Trampa con 'choice'."],["He has to attend because he needs help.",""],["He has already reviewed the material.","Dice que va atrasado."]],
"'No choice' + 'way behind' = **tiene que ir porque va atrasado**.","way behind = muy atrasado.","Une las dos ideas: no tiene opción + va atrasado."),
L("XL12","Sugerencia",[["M","The bookstore is out of the textbook for our biology class."],["W","Why don't you check the library's reserve desk?"]],"What does the woman suggest the man do?",1,[
["Buy the book at another bookstore.","No lo sugiere."],["Look for the book at the library.",""],["Take a different biology class.","No lo sugiere."],["Ask the professor for a copy.","No lo sugiere."]],
"'Why don't you...?' = **sugerencia**: buscarlo en la biblioteca.","Why don't you / How about / You might = sugerencia.","'Why don't you...' no es una pregunta real."),
L("XL13","Escepticismo",[["W","Jack said he'd help us paint the apartment this weekend."],["M","I'll believe it when I see it."]],"What does the man mean?",3,[
["He will see Jack this weekend.","Trampa literal."],["He believes Jack paints well.","Trampa con 'believe'."],["He wants to see the apartment.","Trampa con 'see'."],["He doubts that Jack will help.",""]],
"'I'll believe it when I see it' = **no lo creo**.","Frases de duda: I'll believe it when I see it / That'll be the day.","Es una frase hecha de duda."),
L("XL14","Cambio de fecha",[["M","Wasn't the history exam supposed to be today?"],["W","Didn't you get the e-mail? Professor Grant pushed it back a week."]],"What does the woman mean?",0,[
["The exam has been postponed.",""],["The professor sent the exam by e-mail.","Envió un aviso, no el examen."],["The exam was last week.","'pushed back' = más tarde."],["The man sent the professor an e-mail.","No lo dice."]],
"'Push back' = **posponer**.","push back = posponer. move up = adelantar.","'pushed it back' es un phrasal verb de tiempo."),
L("XL15","Inferencia de aburrimiento",[["W","I'm going to need more than one cup of coffee to get through this lecture."],["M","It's not that bad. Professor Hill just has a quiet voice."]],"What does the woman imply?",2,[
["She wants to buy the man coffee.","Trampa con 'coffee'."],["The professor speaks too loudly.","Él dice que habla bajo."],["She finds the lecture boring.",""],["She will leave the lecture early.","Al contrario: piensa quedarse."]],
"Necesitar mucho café para aguantar = **la clase le parece aburrida**.","Lo que la persona necesita revela cómo se siente.","¿Para qué necesitaría tanto café en una clase?"),
L("XL16","No sabe",[["M","Do you know where the meeting is?"],["W","Your guess is as good as mine."]],"What does the woman mean?",1,[
["The man should guess the room.","Trampa literal."],["She doesn't know either.",""],["The man's guess is correct.","No lo dice."],["The meeting is at her place.","Trampa con 'mine'."]],
"'Your guess is as good as mine' = **yo tampoco sé**.","Idioms de ignorancia: beats me / your guess is as good as mine.","Es una forma de decir 'no tengo idea'."),
L("XL17","Opinión negativa suave",[["W","Did you enjoy the play?"],["M","Let's just say I'm glad it wasn't any longer."]],"What does the man mean?",3,[
["He wishes the play had been longer.","Lo contrario."],["The play was very short.","No habla de la duración real."],["He wants to discuss the play later.","Trampa con 'let's say'."],["He didn't enjoy the play.",""]],
"Alegrarse de que no durara más = **no le gustó**.","'Let's just say...' introduce una opinión negativa educada.","¿Por qué alguien se alegraría de que algo no durara más?"),
L("XL18","Qué hará después",[["M","Do you want to study together for the statistics test?"],["W","I'd love to, but I've already made plans with Maria. Why don't you join us?"]],"What will the man probably do?",0,[
["Study with the woman and Maria.",""],["Study alone for the test.","Ella lo invita."],["Make plans with Maria.","Trampa con palabras oídas."],["Take the test with Maria.","No se habla de eso."]],
"'Why don't you join us?' = **estudiar con ellas**.","La última frase suele resolver la pregunta 'what will...do'.","La última frase cambia la respuesta: escucha la invitación."),
L("XL19","Inferencia",[["W","You look exhausted."],["M","I am. I was up all night finishing my project, and it isn't even due until Friday."]],"What can be inferred about the man?",2,[
["His project is due today.","Es el viernes."],["He slept well last night.","Lo contrario."],["He didn't need to finish the project so soon.",""],["He forgot about the project.","No lo dice."]],
"'Isn't even due until Friday' = **no tenía que hacerlo todavía**.","'even' marca lo innecesario o sorprendente.","La palabra 'even' te da la pista."),
L("XL20","No wonder",[["M","The new student center is huge."],["W","No wonder it took them three years to build."]],"What does the woman mean?",1,[
["She wonders why it is so big.","Trampa con 'wonder'."],["She isn't surprised that it took so long.",""],["The center will be finished in three years.","Ya está construido."],["She thinks the center is too small.","Lo contrario."]],
"'No wonder' = **con razón / no me sorprende**.","No wonder ≠ I wonder.","'No wonder' expresa que algo tiene sentido."),

// ---------- READING: The Dust Bowl ----------
R("XR1","Idea principal","dustbowl",0,"What does the passage mainly discuss?",1,[
["The way farmers plowed up the native grasslands of the plains", "Es la causa (p2), no todo el texto."], ["The causes, effects, and eventual control of an environmental disaster", ""], ["Federal programs that paid farmers to adopt new methods", "Solo es la respuesta del gobierno (p4)."], ["The migration of families from the plains to the West", "Es una consecuencia del p3."]],
"El texto explica **qué fue, por qué pasó y cómo se resolvió** el Dust Bowl.","La idea principal cubre todos los párrafos; los distractores toman uno solo.","Resume cada párrafo en 3 palabras. ¿Qué opción cubre los cuatro?"),
R("XR2","Vocabulario","dustbowl",1,"The word \"trigger\" in paragraph 1 is closest in meaning to",2,[
["result", "Es lo contrario: el trigger va ANTES del desastre."], ["sign", "La sequía no anunció el desastre: lo provocó."], ["cause", ""], ["aspect", "Encaja en la oración, pero no expresa que la sequía lo provocara."]],
"'Drought was the immediate trigger' = la sequía fue la **causa inmediata**; las raíces eran más antiguas.","Sustituye cada opción en la oración y lee el contraste (Although...).","La oración contrasta la causa inmediata con causas más antiguas."),
R("XR3","Vocabulario (frase)","dustbowl",1,"The phrase \"had its roots in\" in paragraph 1 is closest in meaning to",0,[
["originated in", ""], ["was made worse by", "Tentador, pero 'roots' = origen, no algo que lo empeoró."], ["was predicted by", "Nadie predijo el desastre con esas decisiones."], ["was hidden by", "Que pasara desapercibido es otra idea (p2)."]],
"'Have its roots in' = **tener su origen en**.","Las metáforas (roots = raíces) suelen significar origen.","Raíces = el origen de algo."),
R("XR4","Detalle","dustbowl",2,"According to paragraph 2, why did farmers plow up the native grassland?",3,[
["Unusually wet years had made the soil too moist for grass.", "Los años lluviosos atrajeron colonos; no dañaron el pasto."], ["Inexpensive land had attracted large numbers of settlers.", "Es verdad (p2), pero explica por qué llegaron, no por qué araron."], ["The prairie grasses no longer held moisture during dry periods.", "Lo contrario: el pasto retenía la humedad."], ["High wheat prices made planting wheat attractive.", ""]],
"'Encouraged by high wheat prices' → **precios altos del trigo**.","Busca la palabra clave (plowed) y lee la oración completa.","Encuentra 'plowed' en el párrafo 2 y lee qué los animó."),
R("XR5","Referencia","dustbowl",2,"The phrase \"this vulnerability\" in paragraph 2 refers to",1,[
["the farmers' dependence on high wheat prices", "Se menciona antes, pero no es la debilidad del suelo."], ["the lack of anything to hold the topsoil in place", ""], ["the region's tendency toward long droughts", "Mientras llovía no había sequía."], ["the removal of the prairie grasses", "Tentador: es la CAUSA de la vulnerabilidad, no la vulnerabilidad."]],
"La oración anterior: 'little remained to anchor the topsoil' → **el suelo sin sujeción**.","Las referencias apuntan casi siempre a la oración inmediatamente anterior.","Lee la oración justo antes de 'this vulnerability'."),
R("XR6","Inferencia","dustbowl",2,"It can be inferred from paragraph 2 that the years before 1931 were",0,[
["wetter than was typical for the region", ""], ["a period when wheat prices began to fall", "Los precios eran altos."], ["a time when the grasslands were still unplowed", "Ya se araban millones de acres."], ["when dust storms first began to appear", "Las tormentas empezaron en 1931, cuando fallaron las lluvias."]],
"'Unusually wet years' y 'As long as the rains continued' → **más lluviosos de lo normal**.","Inferencia = algo que el texto implica claramente, no una suposición tuya.","Busca 'unusually wet' y 'the rains continued'."),
R("XR7","Vocabulario","dustbowl",3,"The word \"futile\" in paragraph 3 is closest in meaning to",3,[
["desperate", "Trampa: encaja con la situación, pero futile = inútil."], ["determined", "Describe el esfuerzo, no el resultado."], ["temporary", "Plausible, pero no dice que fracasara."], ["unsuccessful", ""]],
"El polvo entraba igual: el intento fue **inútil**.","El distractor más peligroso es el que encaja con el tema pero no con la palabra.","¿Lograron mantener el polvo afuera?"),
R("XR8","Propósito","dustbowl",1,"Why does the author mention Chicago and New York in paragraph 1?",2,[
["To contrast conditions in cities with those on the farms", "No hay contraste: es un ejemplo de distancia."], ["To identify where families moved after leaving their farms", "Se fueron al oeste, no al este."], ["To illustrate how far the dust storms reached", ""], ["To show that the drought affected the entire country", "Habla del polvo, no de la sequía."]],
"'As distant as Chicago and New York' = ejemplo de **qué tan lejos llegó el polvo**.","Pregunta de propósito: '¿para qué lo menciona?', no '¿qué dice?'.","¿Qué idea apoya mencionar ciudades tan lejanas?"),
R("XR9","EXCEPT","dustbowl",4,"Paragraph 4 mentions all of the following as measures used to restore the land EXCEPT",1,[
["plowing along the natural contours of the land", "Sí se menciona."], ["leaving fields unplowed so the grass could grow back", ""], ["rotating crops", "Sí se menciona."], ["planting long rows of trees", "Sí se menciona."]],
"Dejar campos sin arar **no aparece**, aunque suena lógico. Las otras tres sí.","EXCEPT: tacha las que encuentres; la que queda es la respuesta.","Busca cada opción en el párrafo 4 y tacha las que aparecen."),
R("XR10","Organización","dustbowl",0,"Which of the following best describes the organization of the passage?",0,[
["A disaster is described, its causes are explained, and the response to it is discussed.", ""], ["The causes of a disaster are listed in order of their importance.", "Solo el p2 trata causas, y no las ordena."], ["A disaster is described, and several explanations for it are compared.", "No compara explicaciones: da una."], ["The effects of a disaster on different states are compared.", "Los estados se mencionan, pero no se comparan."]],
"P1 problema, P2 causas, P3 consecuencias, P4 respuesta: **problema → causas → solución**.","Para organización, resume la función de cada párrafo.","¿Qué hace cada párrafo? Problema, causa, solución..."),

// ---------- READING: Bird navigation ----------
R("XR11","Idea principal","birdnav",0,"What is the passage mainly about?",3,[
["The ways birds use the Sun and the stars to navigate", "Incompleta: deja fuera el magnetismo."], ["Experiments that changed the direction of caged birds", "Los experimentos son la evidencia, no el tema."], ["The reasons some birds migrate at night", "Detalle del p3."], ["The various mechanisms that help birds navigate during migration", ""]],
"Todo el texto trata de **cómo se orientan las aves** (Sol, estrellas, magnetismo).","Una opción demasiado específica (un párrafo) no es idea principal.","El último párrafo menciona 'several sources'. ¿Cuál es el tema de todo?"),
R("XR12","Vocabulario","birdnav",1,"The word \"feats\" in paragraph 1 is closest in meaning to",0,[
["accomplishments", ""], ["journeys", "Trampa: encaja con migración, pero feats = logros."], ["skills", "Cercana, pero feat es el logro, no la habilidad."], ["patterns", "Encaja en la oración, pero no es el significado."]],
"'Feats of navigation' = **logros** de navegación.","Cuidado con la opción que encaja con el tema pero no con la palabra.","Feat = algo difícil que alguien logra."),
R("XR13","Vocabulario","birdnav",2,"The word \"restless\" in paragraph 2 is closest in meaning to",1,[
["alert", "Encaja, pero alert = atento, no inquieto."], ["unable to stay still", ""], ["confused", "No se dice que estuvieran desorientados."], ["noisy", "Encaja con aves enjauladas, pero no es el significado."]],
"Restless = **inquieto**, no puede quedarse quieto (ganas de migrar).","Prefijos y sufijos ayudan: rest + less = sin descanso.","Divide la palabra: rest + less."),
R("XR14","Detalle","birdnav",2,"According to paragraph 2, what happened when mirrors were used?",2,[
["The birds became confused and stopped orienting themselves.", "Siguieron orientándose, pero hacia otro lado."], ["The birds oriented themselves using the stars instead.", "Eso es otro experimento (p3)."], ["The birds changed the direction they faced.", ""], ["The birds kept facing their original migratory direction.", "Lo contrario: 'shifted their orientation accordingly'."]],
"'The birds shifted their orientation accordingly' = **cambiaron su dirección**.","Paráfrasis: shifted orientation = changed direction.","Busca 'mirrors' y lee la oración completa."),
R("XR15","Inferencia","birdnav",2,"It can be inferred from paragraph 2 that a bird using the Sun to navigate",0,[
["must adjust for the time of day", ""], ["can navigate only around noon", "No se dice."], ["cannot also use the Earth's magnetic field", "Contradice p4: combinan fuentes."], ["needs to see the Sun itself, not a reflection", "Lo contrario: las aves siguieron el reflejo del espejo."]],
"El Sol se mueve, así que el ave necesita **sentido del tiempo**.","Las inferencias se apoyan en una frase concreta (internal sense of time).","Lee la última oración del párrafo 2."),
R("XR16","Referencia","birdnav",3,"The phrase \"that star\" in paragraph 3 refers to",3,[
["the North Star", "Trampa: es la estrella real; aquí la referencia es otra."], ["the brightest star in the planetarium", "No se menciona el brillo."], ["a star near the North Star", "Los buntings normales usan esas estrellas; no es esta."], ["the star around which the artificial sky rotated", ""]],
"'Rotated around a different star... used that star' → **la estrella del cielo artificial**.","La referencia está en la misma oración, justo antes.","Lee la oración completa: ¿alrededor de qué estrella giraba ese cielo?"),
R("XR17","Detalle / conclusión","birdnav",3,"What does the experiment with indigo buntings suggest?",1,[
["Buntings inherit the ability to recognize the North Star.", "Lo contrario: 'not inherited but learned'."], ["Young birds learn which part of the sky to use as a reference.", ""], ["Buntings raised in a planetarium cannot migrate normally.", "No se dice."], ["The star compass becomes less reliable as birds grow older.", "No se dice; solo que se aprende de joven."]],
"'Not inherited but learned' → **se aprende** de jóvenes.","Busca expresiones de conclusión: suggests, shows, indicates.","Busca 'This finding suggests'."),
R("XR18","Vocabulario","birdnav",4,"The word \"overcast\" in paragraph 4 is closest in meaning to",2,[
["cold", "No es el significado."], ["stormy", "Tentador: puede haber tormenta, pero overcast solo significa nublado."], ["cloudy", ""], ["moonless", "Trampa: explicaría la oscuridad, pero overcast = nublado."]],
"Overcast = **nublado**: no se ven Sol ni estrellas.","El contexto ayuda: 'neither the Sun nor the stars are visible'.","Lee lo que sigue: ¿por qué no se verían el Sol ni las estrellas?"),
R("XR19","Propósito","birdnav",4,"Why does the author mention overcast nights in paragraph 4?",0,[
["To support the idea that birds have another way to find direction", ""], ["To explain why many birds prefer to migrate during the day", "No se dice."], ["To show that bad weather can confuse migrating birds", "Lo contrario: siguen volando bien."], ["To point out a weakness in the planetarium studies", "No conecta con el planetario."]],
"Si vuelan bien sin Sol ni estrellas, **debe haber otro sistema** (magnetismo).","Propósito = qué idea apoya el ejemplo.","¿Qué demuestra que vuelen bien cuando no ven nada?"),
R("XR20","Opinión del autor","birdnav",4,"Which of the following statements would the author most likely agree with?",3,[
["The magnetic field is the most important guide for most birds.", "No se dice cuál es el más importante."], ["Scientists now understand how birds sense magnetism.", "Contradice 'still debate'."], ["Birds that migrate at night rely only on the stars.", "Contradice p4 (noches nubladas)."], ["Birds probably use different methods in different conditions.", ""]],
"Última oración: combinan fuentes y usan **la más confiable según las condiciones**.","Las opciones con only, never, fully suelen ser incorrectas.","Lee la última oración del texto."),
];

window.BANK_Q=(window.BANK_Q||[]).concat(Q);
window.HINT=Object.assign(window.HINT||{},Object.fromEntries(Q.map(q=>[q.id,q.hint])));
})();

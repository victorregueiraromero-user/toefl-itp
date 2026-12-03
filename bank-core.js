// Banco base del drill: 54 preguntas y 2 textos (antes estaban dentro de index.html). Se carga primero.
(function(){
const P={
monarch:{t:"The Monarch Migration",p:[
"Every autumn, millions of monarch butterflies leave Canada and the northern United States and fly south. Their journey can be more than 4,000 kilometers long. They travel to the mountains of central Mexico, where they spend the winter in forests of tall fir trees. Thousands of butterflies often rest on a single tree, and the branches look orange instead of green.",
"The butterflies that make this trip are different from the ones born in early summer. A summer monarch lives only two to six weeks. However, the monarchs that migrate can live up to eight months. They do not lay eggs right away, so they can save their energy for the long flight.",
"Scientists are still studying how monarchs find their way. One important tool is the sun. The butterflies use its position in the sky, together with an internal clock, to keep flying in the correct direction. This is remarkable because no single butterfly has ever made the trip before.",
"In spring, the monarchs fly north again. On the way, they stop to lay eggs on milkweed, the only plant their caterpillars can eat. The new generation continues the journey. In this way, it takes several generations to complete the return trip."]},
sleep:{t:"Why We Sleep",p:[
"Most people spend about one third of their lives asleep. For a long time, scientists thought that sleep was simply a time when the body and the brain rested. Today, we know that the brain stays very active during the night.",
"One of the most important jobs of sleep is to help us remember. During the day, we receive a huge amount of new information. While we sleep, the brain sorts this information. It keeps what is useful and moves it into long-term memory. This is why students who sleep well after studying often remember more than students who stay up all night.",
"Sleep also helps the body. During deep sleep, the body repairs muscles and produces important hormones. People who do not get enough sleep are more likely to get sick, because their immune system becomes weaker.",
"Experts recommend that most adults sleep seven to nine hours each night, while teenagers need even more. Unfortunately, many people use their phones late at night. The light from screens can make it harder to fall asleep."]}
};

const CONV=[["W","Hi, Mr. Lopez. I want to take the biology lab this semester, but the online system says the class is full."],["M","Yes, that lab fills up quickly. But there is a waiting list. If a student drops the class in the first week, the next person on the list gets the place."],["W","How many people are on the list now?"],["M","Three. You would be number four."],["W","Hmm. Is there any other option?"],["M","There's a new evening section on Thursdays. It just opened, so it still has space."],["W","Thursdays work for me. My job ends at five."],["M","Great. The lab starts at six thirty, so you'll have time. I can register you right now."]];
const TALK=[["P","Today we're going to talk about how honeybees communicate. When a worker bee finds a good group of flowers, she returns to the hive and performs a special movement called the waggle dance. The direction of the dance tells the other bees which way to fly, using the sun as a reference. The length of the dance shows how far away the flowers are. A longer dance means a longer distance. Amazingly, the other bees can find the flowers without ever seeing them first."]];

const Q=[
// ---------- LISTENING ----------
{id:"L1",sec:"L",part:"Part A",diff:"Fácil",topic:"Rechazo amable",lines:[["W","Do you want to go to the movies tonight?"],["M","I wish I could, but I have a chemistry exam tomorrow morning."]],q:"What does the man mean?",a:1,o:[
["He will go to the movies with her.","'I wish I could' significa que NO puede ir."],
["He needs to prepare for a test.",""],
["He doesn't enjoy movies.","Nunca dice que no le gusten; dice que no puede."],
["His exam was this morning.","Dice 'tomorrow morning', no hoy."]],
why:"'I wish I could, but...' es un **rechazo amable**: le gustaría ir, pero tiene examen mañana, así que debe estudiar.",trap:"I wish I could = no puedo. Aparece mucho en Part A."},
{id:"L2",sec:"L",part:"Part A",diff:"Fácil",topic:"Inferencia",lines:[["M","Have you finished the report for Professor Hall?"],["W","Not yet, but I'm almost done."]],q:"What does the woman mean?",a:1,o:[
["She hasn't started the report.","'Not yet' solo indica que aún no termina; 'almost done' dice que ya casi."],
["She will finish the report soon.",""],
["She finished it yesterday.","Contradice 'Not yet'."],
["She doesn't want to write it.","No expresa ninguna opinión negativa."]],
why:"'Almost done' = **casi terminado**. La idea es que lo termina pronto.",trap:"Las respuestas correctas suelen parafrasear (almost done = finish soon), no repetir palabras."},
{id:"L3",sec:"L",part:"Part A",diff:"Media",topic:"Idiom de acuerdo",lines:[["W","This soup is way too salty."],["M","You can say that again."]],q:"What does the man mean?",a:1,o:[
["He wants her to repeat what she said.","Trampa literal: suena a 'repítelo', pero es una expresión idiomática."],
["He agrees that the soup is too salty.",""],
["He didn't hear her.","No hay nada que indique que no escuchó."],
["He thinks the soup needs more salt.","Es lo contrario: está de acuerdo en que tiene demasiada."]],
why:"'You can say that again' es una expresión de **acuerdo total**: 'tienes toda la razón'.",trap:"Idioms de acuerdo frecuentes: You can say that again, Tell me about it, You said it, I'll say."},
{id:"L4",sec:"L",part:"Part A",diff:"Fácil",topic:"Sugerencia",lines:[["M","I can't find my keys anywhere."],["W","Have you looked in your jacket pocket?"]],q:"What does the woman suggest?",a:2,o:[
["Buying new keys","Ella no menciona comprar nada."],
["Asking a friend for help","No habla de amigos."],
["Checking his jacket",""],
["Looking under the table","Nunca menciona la mesa."]],
why:"Una pregunta como 'Have you looked in...?' funciona como **sugerencia**: revisa tu chaqueta.",trap:"Preguntas con 'Have you tried...?', 'Why don't you...?', 'How about...?' son sugerencias."},
{id:"L5",sec:"L",part:"Part A",diff:"Media",topic:"Idiom de sorpresa",lines:[["W","Did you hear? Professor Smith canceled today's class."],["M","Really? That's news to me."]],q:"What does the man mean?",a:1,o:[
["He read about it in the news.","Trampa de palabra: 'news' aquí no es el noticiero."],
["He didn't know the class was canceled.",""],
["He already knew about it.","Es lo contrario de lo que dice."],
["He will call Professor Smith.","No lo menciona."]],
why:"'That's news to me' = **no lo sabía**, me entero ahora.",trap:"Si una opción repite una palabra exacta del audio (news), sospecha."},
{id:"L6",sec:"L",part:"Part A",diff:"Media",topic:"Inferencia",lines:[["M","Should I take the bus to the art museum?"],["W","Why bother? It's only two blocks from here."]],q:"What does the woman imply?",a:3,o:[
["The bus is faster.","Ella no compara velocidades."],
["The museum is closed.","No dice nada del horario."],
["She will drive him there.","No ofrece llevarlo."],
["The man should walk.",""]],
why:"'Why bother?' = **no vale la pena**. Si está a dos cuadras, la implicación es que puede ir caminando.",trap:"'Imply' = la respuesta no se dice directamente; debes deducirla."},
{id:"L7",sec:"L",part:"Part A",diff:"Fácil",topic:"Contraste con but",lines:[["W","How was the new restaurant?"],["M","The food was excellent, but I won't be going back. The waiters ignored us for almost an hour."]],q:"What does the man mean?",a:0,o:[
["He didn't like the service.",""],
["The food was bad.","Dijo que la comida fue 'excellent'."],
["He will return soon.","Dijo 'I won't be going back'."],
["The restaurant was empty.","No lo menciona."]],
why:"Lo importante viene **después de 'but'**: los meseros los ignoraron, así que el problema fue el servicio.",trap:"En Part A, la información clave suele estar después de but, however o actually."},
{id:"L8",sec:"L",part:"Part A",diff:"Media",topic:"Condicional",lines:[["M","Could I borrow your notes from yesterday's lecture?"],["W","I would if I could. I missed it too."]],q:"What does the woman mean?",a:2,o:[
["She will lend him her notes.","'I would if I could' significa que no puede."],
["She doesn't want to help him.","Sí quiere ('I would'), pero no puede."],
["She doesn't have notes because she was absent.",""],
["The lecture was canceled.","Ella faltó; la clase sí ocurrió."]],
why:"'I missed it too' = **ella también faltó**, por eso no tiene apuntes.",trap:"I would if I could / I wish I could = negativa por imposibilidad, no por falta de ganas."},
{id:"L9",sec:"L",part:"Part A",diff:"Fácil",topic:"Petición",lines:[["W","I'm heading to the library. Do you need anything?"],["M","Now that you mention it, could you return this book for me?"]],q:"What does the man want the woman to do?",a:1,o:[
["Buy him a book","'Return' es devolver, no comprar."],
["Take a book back to the library",""],
["Study with him","No lo pide."],
["Mention his name to the librarian","Trampa: repite 'mention' del audio."]],
why:"'Return this book' = **devolver el libro** a la biblioteca.",trap:"return = devolver; take back = devolver. Es una paráfrasis típica."},
{id:"L10",sec:"L",part:"Part A",diff:"Media",topic:"Idiom",lines:[["M","Are you going to Mark's party on Saturday?"],["W","I wouldn't miss it for the world."]],q:"What does the woman mean?",a:0,o:[
["She will definitely go.",""],
["She will miss the party.","Trampa: escuchas 'miss' pero la frase es negativa: no se la perdería."],
["She is traveling around the world.","Trampa: repite 'world'."],
["She doesn't know Mark.","No lo dice."]],
why:"'I wouldn't miss it for the world' = **no me lo perdería por nada**. Irá seguro.",trap:"Cuando una opción repite palabras del audio (miss, world), casi siempre es incorrecta."},
{id:"L11",sec:"L",part:"Part B",diff:"Media",topic:"Problema principal",lines:CONV,q:"What is the woman's problem?",a:1,o:[
["She can't find the biology building.","No habla de ubicación."],
["The lab she wants is full.",""],
["She failed her biology class.","No menciona calificaciones."],
["She has to work on Thursdays.","Dice que los jueves SÍ le funcionan."]],
why:"Al inicio dice: 'the online system says the class is full'. El **problema** casi siempre aparece en las primeras líneas.",trap:"Pregunta de 'problem' o 'main topic': concéntrate en el principio de la conversación."},
{id:"L12",sec:"L",part:"Part B",diff:"Media",topic:"Detalle",lines:CONV,q:"According to the advisor, what happens if a student drops the class?",a:3,o:[
["The class is canceled.","No se dice."],
["The woman becomes number three.","Ella sería la número cuatro; el número no cambia por eso."],
["The lab moves to Thursday.","La sección del jueves es otra, nueva."],
["The next student on the waiting list gets the place.",""]],
why:"El asesor dice: 'the next person on the list gets the place'.",trap:"'According to' = respuesta literal (parafraseada) del audio. No infieras."},
{id:"L13",sec:"L",part:"Part B",diff:"Media",topic:"Qué hará después",lines:CONV,q:"What will the woman probably do next?",a:2,o:[
["Wait for someone to drop the class","Hay tres personas antes que ella; acepta otra opción."],
["Change her work schedule","Su trabajo termina a las 5 y el lab empieza a las 6:30; no necesita cambiarlo."],
["Register for the Thursday evening lab",""],
["Take biology next year","No lo menciona."]],
why:"Dice 'Thursdays work for me' y el asesor ofrece 'I can register you right now'. Lo más probable es que se **inscriba en la sección del jueves**.",trap:"Preguntas de 'do next': la respuesta está en las últimas líneas."},
{id:"L14",sec:"L",part:"Part C",diff:"Media",topic:"Idea principal",lines:TALK,q:"What is the talk mainly about?",a:1,o:[
["How bees make honey","Nunca habla de miel."],
["How bees tell other bees where food is",""],
["Why bees are in danger","No menciona peligros."],
["How flowers grow","Las flores solo son el destino."]],
why:"Desde la primera frase: 'how honeybees communicate'. Todo explica cómo el baile indica **dónde están las flores**.",trap:"La primera oración de una charla (Part C) casi siempre anuncia el tema."},
{id:"L15",sec:"L",part:"Part C",diff:"Difícil",topic:"Detalle",lines:TALK,q:"According to the professor, what does the length of the dance show?",a:0,o:[
["How far away the flowers are",""],
["Which direction to fly","Eso lo indica la dirección del baile, no su duración."],
["How many flowers there are","No se dice."],
["What time of day it is","El sol es la referencia de dirección, no de hora."]],
why:"'The length of the dance shows how far away the flowers are. A longer dance means a longer distance.'",trap:"Dos datos parecidos en el audio (dirección vs. duración) = el examen preguntará por uno y pondrá el otro como trampa."},

// ---------- STRUCTURE ----------
{id:"S1",sec:"S",part:"Structure",diff:"Media",topic:"Aposición",q:"Jupiter, _____ planet in the solar system, is made mostly of hydrogen and helium.",a:0,o:[
["the largest",""],
["it is the largest","Agrega sujeto y verbo: quedan dos oraciones pegadas sin conector."],
["is the largest","Agrega un segundo verbo; la oración ya tiene 'is made'."],
["which the largest","'which' necesita verbo: 'which is the largest'."]],
why:"Entre comas va una **aposición**: un sustantivo que describe a Jupiter. La oración ya tiene sujeto (Jupiter) y verbo (is made).",trap:"Si la oración ya tiene sujeto + verbo, lo que va entre comas suele ser una aposición o una cláusula reducida."},
{id:"S2",sec:"S",part:"Structure",diff:"Fácil",topic:"Voz pasiva",q:"Coffee _____ to Europe in the seventeenth century.",a:1,o:[
["introduced","Activa: diría que el café introdujo algo."],
["was introduced",""],
["it was introduced","'it' repite el sujeto (Coffee it was...)."],
["introducing","Una forma -ing sola no es verbo principal."]],
why:"Falta el verbo principal. El café no introduce: **fue introducido**. Voz pasiva: was + participio.",trap:"Pregúntate: ¿el sujeto hace la acción o la recibe? Si la recibe, pasiva."},
{id:"S3",sec:"S",part:"Structure",diff:"Difícil",topic:"Inversión",q:"Not only _____ flowers, but they also eat insects that damage crops.",a:1,o:[
["bats pollinate","Orden normal; después de 'Not only' al inicio no se permite."],
["do bats pollinate",""],
["bats do pollinate","El auxiliar va antes del sujeto, no después."],
["pollinate bats","Cambia el significado: 'polinizan murciélagos'."]],
why:"Con **Not only** al inicio hay **inversión**, como en una pregunta: auxiliar + sujeto + verbo (do bats pollinate).",trap:"Not only, Never, Rarely, Seldom, Hardly al inicio = orden de pregunta."},
{id:"S4",sec:"S",part:"Structure",diff:"Media",topic:"Doble comparativo",q:"The more you practice listening, _____ it becomes.",a:1,o:[
["easier","Falta 'the'."],
["the easier",""],
["the more easy","'easy' hace 'easier', no 'more easy'."],
["easiest","Superlativo; aquí se describe un cambio proporcional."]],
why:"Estructura: **The + comparativo..., the + comparativo**. Si empieza con 'The more', la segunda parte también lleva 'the'.",trap:"'The more... the more', 'The bigger... the better'. Siempre en pareja."},
{id:"S5",sec:"S",part:"Structure",diff:"Fácil",topic:"Conectores",q:"_____ water freezes, it expands.",a:0,o:[
["When",""],
["It is when","Agrega sujeto y verbo extra; la oración se rompe."],
["Because of","Va con sustantivo (because of the cold), no con cláusula."],
["During","También va con sustantivo (during the winter)."]],
why:"Hay dos cláusulas (water freezes / it expands). Necesitas un **conector de cláusulas** como When.",trap:"Cláusula (sujeto + verbo): because, when, although. Sustantivo: because of, during, despite."},
{id:"S6",sec:"S",part:"Structure",diff:"Media",topic:"Cláusula con that",q:"Most scientists agree _____ birds evolved from dinosaurs.",a:1,o:[
["what","'what' se usa cuando a la cláusula le falta algo (what they found). Aquí está completa."],
["that",""],
["which","'which' describe un sustantivo anterior; aquí no hay."],
["it","'agree it birds...' no es gramatical."]],
why:"Después de agree, believe, think, say, una oración completa se introduce con **that**.",trap:"Lo que sigue está completo: that. Le falta sujeto u objeto: what."},
{id:"S7",sec:"S",part:"Structure",diff:"Difícil",topic:"Inversión",q:"Rarely _____ snow in Miami.",a:1,o:[
["there is","Orden normal, no permitido después de Rarely al inicio."],
["is there",""],
["there has","'there has snow' no existe; sería 'there has been'."],
["it is","'it is snow' significa 'eso es nieve'."]],
why:"**Rarely** al inicio exige inversión: 'there is' se convierte en 'is there'.",trap:"Misma familia que Not only: palabras negativas al inicio invierten."},
{id:"S8",sec:"S",part:"Structure",diff:"Media",topic:"Cláusula reducida",q:"The book _____ on the table belongs to my teacher.",a:1,o:[
["lies","Dos verbos conjugados sin conector (lies... belongs)."],
["lying",""],
["is lying","'is lying' y 'belongs' compiten como verbo principal."],
["it lies","Agrega sujeto y verbo."]],
why:"El verbo principal es **belongs**. El hueco describe al libro: the book that is lying → the book **lying**.",trap:"Cuenta los verbos conjugados: una cláusula, un verbo. Si el principal ya está, el hueco va con -ing o participio."},
{id:"S9",sec:"S",part:"Structure",diff:"Fácil",topic:"Pronombre relativo",q:"Penguins are birds _____ cannot fly.",a:2,o:[
["they","Crea dos oraciones sin conector."],
["who","'who' es para personas."],
["that",""],
["what","'what' nunca va justo después de un sustantivo."]],
why:"Cláusula relativa que describe 'birds' (animales): **that** o which.",trap:"who = personas; which / that = cosas y animales."},
{id:"S10",sec:"S",part:"Structure",diff:"Fácil",topic:"Superlativo",q:"Mount Everest is _____ mountain in the world.",a:1,o:[
["higher","Comparativo: es para comparar dos cosas."],
["the highest",""],
["the most high","Adjetivo corto: highest, no 'most high'."],
["highest","Falta 'the'."]],
why:"Uno contra todos ('in the world') = **superlativo**: the + -est.",trap:"'in the world', 'of all', 'ever' = superlativo con the."},
{id:"S11",sec:"S",part:"Structure",diff:"Difícil",topic:"Frase participial",q:"_____ in 1876, the telephone changed the way people communicate.",a:0,o:[
["Invented",""],
["It was invented","Oración completa antes de la coma, sin conector."],
["Inventing","Activo: el teléfono estaría inventando algo."],
["Was invented","Verbo sin sujeto."]],
why:"Frase participial al inicio. El sujeto (the telephone) **fue inventado**: significado pasivo, participio 'Invented'.",trap:"El sujeto después de la coma hace o recibe la acción de la frase inicial. Si la recibe: -ed."},
{id:"S12",sec:"S",part:"Structure",diff:"Media",topic:"Tercer condicional",q:"If the students had studied more, they _____ the test.",a:2,o:[
["would pass","Segundo condicional; no combina con 'had studied'."],
["will pass","Primer condicional; situación real o futura."],
["would have passed",""],
["had passed","'had passed' va en la parte del if, no en el resultado."]],
why:"Pasado irreal: **If + had + participio, would have + participio**.",trap:"had studied → would have passed. Memoriza las parejas de condicionales."},
{id:"S13",sec:"S",part:"Structure",diff:"Media",topic:"Despite vs although",q:"Despite _____, the team finished the project on time.",a:1,o:[
["it rained","Es una cláusula; necesitaría 'Although it rained'."],
["the rain",""],
["of the rain","'Despite of' es un error clásico; es 'despite' o 'in spite of'."],
["although rain","Mezcla dos conectores."]],
why:"**Despite** va seguido de sustantivo o de -ing, nunca de una cláusula.",trap:"Despite / in spite of + sustantivo. Although / though + cláusula."},
{id:"S14",sec:"S",part:"Structure",diff:"Media",topic:"Which con comas",q:"The museum, _____ opened in 1990, attracts thousands of visitors every year.",a:1,o:[
["that","'that' no se usa entre comas."],
["which",""],
["it","Crea otra oración dentro de la oración."],
["what","'what' no describe un sustantivo."]],
why:"Con comas es una cláusula **no restrictiva** (información extra). Se usa which, nunca that.",trap:"Coma + that = casi siempre incorrecto en el TOEFL."},
{id:"S15",sec:"S",part:"Structure",diff:"Media",topic:"Paralelismo",q:"Honey is sweet, thick, and _____.",a:1,o:[
["it lasts long","Cláusula completa en una lista de adjetivos."],
["long-lasting",""],
["lasting for long time","Frase verbal y además falta 'a' (for a long time)."],
["lasts a long time","Verbo en una lista de adjetivos."]],
why:"**Paralelismo**: en una lista, todo tiene la misma forma. sweet y thick son adjetivos, entonces long-lasting.",trap:"En listas con 'and', iguala la forma: adjetivo, adjetivo, adjetivo."},

// ---------- WRITTEN EXPRESSION ----------
{id:"W1",sec:"W",part:"Written Expression",diff:"Fácil",topic:"Concordancia",q:"The {A:children} {B:was} playing {C:in} the park {D:yesterday} afternoon.",a:1,fix:"were",n:["Correcto: plural irregular de child.","","Correcto: 'in the park'.","Correcto."],
why:"**children** es plural, así que el verbo debe ser **were**.",trap:"Plurales irregulares: children, people, men, women, feet, teeth. Verbo en plural."},
{id:"W2",sec:"W",part:"Written Expression",diff:"Fácil",topic:"for vs since",q:"She {A:has lived} in Mexico City {B:since} {C:five} {D:years}.",a:1,fix:"for",n:["Correcto: presente perfecto para algo que continúa.","","Correcto.","Correcto."],
why:"Con una **duración** (five years) se usa **for**. 'since' va con un punto de inicio (since 2019).",trap:"for + duración; since + momento."},
{id:"W3",sec:"W",part:"Written Expression",diff:"Fácil",topic:"Superlativo",q:"Elephants {A:are} {B:the most large} land animals {C:on} {D:Earth}.",a:1,fix:"the largest",n:["Correcto: sujeto plural.","","Correcto: 'on Earth'.","Correcto."],
why:"large es corto: el superlativo es **the largest**.",trap:"1 sílaba (o 2 terminadas en -y): -est. 2+ sílabas: most."},
{id:"W4",sec:"W",part:"Written Expression",diff:"Media",topic:"Concordancia",q:"Each of the students {A:have} {B:a} different {C:schedule} {D:this} semester.",a:0,fix:"has",n:["","Correcto: 'a different'.","Correcto.","Correcto."],
why:"El sujeto real es **Each** (singular), no 'students'. Each of + plural lleva verbo singular: **has**.",trap:"Each, every, one of, either, neither = singular."},
{id:"W5",sec:"W",part:"Written Expression",diff:"Media",topic:"Forma de palabra",q:"The scientist {A:made} {B:an} important {C:discover} {D:in} 1928.",a:2,fix:"discovery",n:["Correcto: 'make a discovery'.","Correcto: 'an' antes de vocal (important).","","Correcto: 'in' + año."],
why:"Después de 'an important' (artículo + adjetivo) necesitas un **sustantivo**: discovery. 'discover' es verbo.",trap:"Mira lo que va antes: artículo o adjetivo pide sustantivo."},
{id:"W6",sec:"W",part:"Written Expression",diff:"Media",topic:"Paralelismo",q:"Bees {A:collect} nectar, {B:make} honey, and {C:pollinating} flowers {D:at the same time}.",a:2,fix:"pollinate",n:["Correcto.","Correcto.","","Correcto."],
why:"Paralelismo: collect, make, **pollinate**. Los tres verbos van en la misma forma.",trap:"En una lista, si dos elementos son iguales y uno es distinto, ese es el error."},
{id:"W7",sec:"W",part:"Written Expression",diff:"Media",topic:"Conectores dobles",q:"{A:Although} the weather was cold, {B:but} we {C:went} {D:swimming}.",a:1,fix:"(eliminar 'but')",n:["Correcto.","","Correcto: pasado simple.","Correcto: 'go swimming'."],
why:"'Although' ya conecta las dos cláusulas. En inglés no se usa **although... but** juntos (en español coloquial sí: 'aunque... pero').",trap:"Interferencia del español: although/because + but/so en la misma oración es error."},
{id:"W8",sec:"W",part:"Written Expression",diff:"Fácil",topic:"One of the + plural",q:"Tokyo is one of the {A:biggest} {B:city} {C:in} the {D:world}.",a:1,fix:"cities",n:["Correcto: superlativo.","","Correcto.","Correcto."],
why:"**one of the** + superlativo + **sustantivo plural**: one of the biggest cities.",trap:"one of the... siempre termina en plural."},
{id:"W9",sec:"W",part:"Written Expression",diff:"Fácil",topic:"Verbo base",q:"My brother {A:doesn't} {B:likes} {C:to} eat {D:vegetables}.",a:1,fix:"like",n:["Correcto: tercera persona.","","Correcto: 'like to eat'.","Correcto."],
why:"Después de un auxiliar (doesn't) el verbo va en **forma base**: doesn't like.",trap:"does / doesn't / did / didn't + verbo sin -s ni -ed."},
{id:"W10",sec:"W",part:"Written Expression",diff:"Difícil",topic:"Sujeto oculto",q:"The information {A:in} these books {B:are} {C:very} {D:useful}.",a:1,fix:"is",n:["Correcto.","","Correcto.","Correcto: adjetivo después de 'be'."],
why:"El sujeto es **information** (incontable, singular). 'these books' está dentro de una frase preposicional y no cuenta.",trap:"Tacha las frases preposicionales (in these books) para encontrar el sujeto real."},
{id:"W11",sec:"W",part:"Written Expression",diff:"Media",topic:"Gerundio",q:"He {A:enjoys} {B:to read} novels {C:during} his {D:free} time.",a:1,fix:"reading",n:["Correcto: tercera persona.","","Correcto: during + sustantivo.","Correcto."],
why:"**enjoy** va seguido de -ing: enjoys reading.",trap:"enjoy, finish, avoid, mind, suggest, keep + -ing."},
{id:"W12",sec:"W",part:"Written Expression",diff:"Fácil",topic:"Verbo irregular",q:"The museum {A:was} {B:builded} {C:in} the {D:early} 1900s.",a:1,fix:"built",n:["Correcto: pasiva en pasado.","","Correcto.","Correcto."],
why:"build es irregular: build, **built**, built.",trap:"Repasa la lista de verbos irregulares: aparecen en casi todos los exámenes."},

// ---------- READING ----------
{id:"R1",sec:"R",part:"Reading",diff:"Fácil",topic:"Idea principal",ctx:"monarch",q:"What is the passage mainly about?",a:1,o:[
["Where monarch butterflies spend the winter","Es solo el p1."],
["The long migration of monarch butterflies",""],
["How long different kinds of monarchs live","Es solo el p2."],
["How monarchs use the sun to find their way","Es solo el p3."]],
why:"Todos los párrafos hablan del **viaje**: a dónde van, quién viaja, cómo se orientan y cómo regresan.",trap:"Las opciones de idea principal incorrectas suelen ser detalles reales del texto, pero muy pequeños."},
{id:"R2",sec:"R",part:"Reading",diff:"Fácil",topic:"Detalle",ctx:"monarch",hl:2,q:"According to paragraph 2, how long can a migrating monarch live?",a:2,o:[
["Two to six weeks","Esa es la vida de una mariposa de verano."],
["Until it lays its eggs","Tentador: no ponen huevos enseguida, pero eso no dice cuánto viven."],
["Up to eight months",""],
["Long enough to make the whole round trip","Lo contrario: el regreso toma varias generaciones."]],
why:"'the monarchs that migrate can live up to **eight months**'.",trap:"El texto da dos cifras parecidas; el examen pone la del otro grupo como trampa."},
{id:"R3",sec:"R",part:"Reading",diff:"Media",topic:"Vocabulario",ctx:"monarch",hl:3,q:"The word 'remarkable' in paragraph 3 is closest in meaning to",a:0,o:[
["amazing",""],
["difficult","Encaja (el viaje es difícil), pero no es el significado."],
["mysterious","Encaja porque los científicos aún lo estudian, pero no es el significado."],
["natural","Lo contrario: el texto lo presenta como algo sorprendente."]],
why:"Es **sorprendente** que encuentren el camino si ninguna mariposa ha hecho el viaje antes. remarkable = amazing, impressive.",trap:"Sustituye cada opción en la oración y lee: la correcta conserva el sentido."},
{id:"R4",sec:"R",part:"Reading",diff:"Media",topic:"Referencia",ctx:"monarch",hl:3,q:"The word 'its' in paragraph 3 refers to",a:1,o:[
["the butterflies","'its' es singular y 'butterflies' es plural."],
["the sun",""],
["the sky","No puede ser la posición del cielo dentro del cielo."],
["the correct direction","Aparece después del pronombre."]],
why:"'One important tool is **the sun**. The butterflies use **its** position in the sky'. La posición en el cielo es la del sol.",trap:"Busca el sustantivo singular anterior más lógico y sustitúyelo en la frase."},
{id:"R5",sec:"R",part:"Reading",diff:"Difícil",topic:"Inferencia",ctx:"monarch",hl:4,q:"It can be inferred from paragraph 4 that",a:3,o:[
["the same butterflies that went to Mexico arrive back in Canada","El texto dice que toma varias generaciones."],
["monarchs prefer spring to autumn","No se compara ninguna preferencia."],
["caterpillars eat fir leaves","Dice que solo comen milkweed."],
["without milkweed, monarchs could not complete the return trip",""]],
why:"Las orugas solo comen **milkweed** y la nueva generación es la que continúa el viaje. Sin milkweed no hay nueva generación.",trap:"Inferencia = conclusión lógica de lo que dice el texto, no información nueva."},
{id:"R6",sec:"R",part:"Reading",diff:"Media",topic:"EXCEPT",ctx:"monarch",q:"All of the following are true about monarchs EXCEPT:",a:2,o:[
["They rest in fir trees in Mexico.","Verdadero: p1."],
["They use the sun and an internal clock to navigate.","Verdadero: p3."],
["Summer monarchs live longer than migrating monarchs.",""],
["No single butterfly makes the whole return trip.","Verdadero: p4, toma varias generaciones."]],
why:"Es al revés: las de verano viven **2 a 6 semanas** y las migratorias **hasta 8 meses**.",trap:"En preguntas EXCEPT / NOT buscas la opción falsa. Ve marcando las verdaderas."},
{id:"R7",sec:"R",part:"Reading",diff:"Fácil",topic:"Propósito",ctx:"sleep",q:"What is the author's main purpose?",a:0,o:[
["To explain why sleep is important",""],
["To describe what happens in the brain at night","Es parte del texto (p2), no el propósito de todo."],
["To warn people about using phones at night","Solo aparece al final (p4)."],
["To show that teenagers need more sleep than adults","Se menciona en p4, pero no es el propósito."]],
why:"El texto explica qué hace el sueño por la memoria y por el cuerpo: **por qué es importante**.",trap:"Purpose: explain, describe, compare, argue. Elige el verbo que encaja con todo el texto."},
{id:"R8",sec:"R",part:"Reading",diff:"Fácil",topic:"Detalle",ctx:"sleep",hl:2,q:"According to paragraph 2, what does the brain do during sleep?",a:3,o:[
["It rests completely until the morning.","Lo contrario: el p1 dice que se mantiene muy activo."],
["It receives a large amount of new information.","Eso pasa durante el DÍA."],
["It removes all the information from the day.","Guarda lo útil; no dice que borre todo."],
["It keeps useful information and stores it.",""]],
why:"'It keeps what is useful and moves it into long-term memory.'",trap:"Una opción que contradice otro párrafo (rests completely) o que describe el día en vez de la noche es trampa frecuente."},
{id:"R9",sec:"R",part:"Reading",diff:"Media",topic:"Vocabulario",ctx:"sleep",hl:2,q:"The word 'sorts' in paragraph 2 is closest in meaning to",a:0,o:[
["organizes",""],
["receives","Eso pasa durante el día."],
["remembers","Tentador, pero 'sort' es clasificar; recordar es el resultado."],
["reduces","Encaja en la oración, pero no es el significado."]],
why:"El cerebro **clasifica** la información: decide qué guardar. sort = organize.",trap:"La oración siguiente casi siempre aclara el significado de la palabra."},
{id:"R10",sec:"R",part:"Reading",diff:"Media",topic:"Inferencia",ctx:"sleep",hl:2,q:"Which student would probably remember the most on a test?",a:1,o:[
["One who studied all day and then stayed up all night reviewing","El texto dice que quienes se desvelan recuerdan menos."],
["One who studied and then slept well",""],
["One who slept ten hours but studied very little","Dormir guarda lo estudiado; si casi no estudió, hay poco que guardar."],
["One who studied late at night using a bright phone screen","La luz de la pantalla dificulta dormir."]],
why:"El párrafo 2 dice que los que **duermen bien después de estudiar** recuerdan más.",trap:"Aplica la regla del texto a un caso nuevo."},
{id:"R11",sec:"R",part:"Reading",diff:"Media",topic:"Referencia",ctx:"sleep",hl:3,q:"The word 'their' in paragraph 3 refers to",a:2,o:[
["muscles","El sistema inmune es de las personas, no de los músculos."],
["hormones","Se mencionan antes, pero no tienen sistema inmune."],
["people who do not get enough sleep",""],
["the body","Tentador, pero es singular y 'their' necesita un plural."]],
why:"'People who do not get enough sleep are more likely to get sick, because **their** immune system becomes weaker.'",trap:"El referente suele estar en la misma oración, antes del pronombre."},
{id:"R12",sec:"R",part:"Reading",diff:"Fácil",topic:"Ubicación",ctx:"sleep",q:"Where does the author mention a habit that makes it difficult to fall asleep?",a:3,o:[
["Paragraph 1","Habla de cuánto dormimos."],
["Paragraph 2","Habla de memoria."],
["Paragraph 3","Habla del cuerpo."],
["Paragraph 4",""]],
why:"Párrafo 4: usar el **teléfono** de noche; la luz de la pantalla dificulta dormir.",trap:"Lee la primera oración de cada párrafo para ubicar temas rápido."}
];
window.BANK_P=Object.assign(P,window.BANK_P||{});
window.BANK_Q=Q.concat(window.BANK_Q||[]);
})();

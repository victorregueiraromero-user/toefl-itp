(function(){
const D="Difícil";
const A=(id,topic,lines,q,a,o,why,trap)=>({id,sec:"L",part:"Part A",diff:D,topic,lines,q,a,o,why,trap});
const C=(id,topic,lines,q,a,o,why,trap)=>({id,sec:"L",part:"Part C",diff:D,topic,lines,q,a,o,why,trap});
const S=(id,topic,q,a,o,why,trap)=>({id,sec:"S",part:"Structure",diff:D,topic,q,a,o,why,trap});
const W=(id,topic,q,a,fix,n,why,trap)=>({id,sec:"W",part:"Written Expression",diff:D,topic,q,a,fix,n,why,trap});
const R=(id,topic,ctx,hl,q,a,o,why,trap)=>({id,sec:"R",part:"Reading",diff:D,topic,ctx,hl,q,a,o,why,trap});
const RAIL=[["P","In today's lecture, we'll look at one of the biggest engineering projects of the nineteenth century: the first transcontinental railroad in the United States. Before it was built, traveling from the East Coast to California could take several months, either by wagon across the continent or by ship around South America. In 1863, two companies began building toward each other. The Central Pacific started in Sacramento, California, and built east through the steep Sierra Nevada mountains. Much of this difficult work was done by thousands of Chinese immigrant workers. Meanwhile, the Union Pacific built west from Nebraska across the Great Plains. In May 1869, the two lines finally met at Promontory Summit, in Utah. After that, a trip across the country took only about a week. The railroad helped settle the West, but it also brought serious problems for Native American communities, whose lands it crossed."]];
const DUST=[["P","Let's turn now to the Dust Bowl, a disaster that hit the southern Great Plains of the United States during the 1930s. For years, farmers in the region had plowed up the native grasses to plant wheat. Those grasses had deep roots that held the soil in place. When a long drought arrived, the crops died, and nothing was left to protect the dry soil. Strong winds picked it up and created enormous dust storms. People called them black blizzards, because they could turn day into night. Thousands of families lost their farms, and many moved west to California looking for work. In response, the federal government created the Soil Conservation Service in 1935. It taught farmers new methods, such as rotating crops and planting rows of trees to slow the wind. These practices are still used today."]];
window.BANK_P=Object.assign(window.BANK_P||{},{
pony:{t:"The Pony Express",p:[
"In April 1860, a new mail service began carrying letters between St. Joseph, Missouri, and Sacramento, California. At the time, neither the railroad nor the telegraph reached the West Coast, and a letter sent by stagecoach could take more than three weeks to cross the continent. The founders of the Pony Express promised to cut that time to about ten days.",
"To keep that promise, the company built a chain of more than one hundred stations along a route of roughly 3,000 kilometers. Riders, most of them young and light, galloped at full speed from one station to the next, where they quickly jumped onto a fresh horse. After covering a long section of the route, a rider handed the mail pouch to a new rider, and the relay continued day and night, in all kinds of weather.",
"The work was dangerous. Riders crossed deserts, mountains, and rivers, often alone. Nevertheless, the service was remarkably reliable; in its entire history, only one mail pouch is said to have been lost.",
"Despite its fame, the Pony Express was a financial failure. Sending a letter was extremely expensive, and the company never earned enough to cover its costs. Its end came quickly. In October 1861, the transcontinental telegraph line was completed, and messages that had taken days could now cross the country in seconds. Two days later, the Pony Express announced that it would close. It had operated for only about eighteen months, yet it remains one of the most famous symbols of the American West."]},
wegener:{t:"Continental Drift",p:[
"In 1912, the German scientist Alfred Wegener proposed a bold idea. He suggested that the continents, which appear fixed in place, had once been joined together in a single enormous landmass. Over millions of years, he argued, this supercontinent, which he called Pangaea, had broken apart, and its pieces had slowly drifted to their present positions.",
"Wegener supported his theory with several kinds of evidence. First, he noted that the coastlines of South America and Africa fit together like pieces of a puzzle. Second, fossils of the same ancient plants and animals had been found on continents that are now separated by wide oceans. A small freshwater reptile called Mesosaurus, for example, has been found in both Brazil and southern Africa, yet it could not possibly have swum across the Atlantic. Third, similar rock layers and mountain chains appeared on opposite sides of the ocean.",
"Despite this evidence, most geologists rejected Wegener's ideas. The main objection was that he could not explain what force was strong enough to move entire continents. Without a convincing mechanism, the theory seemed impossible to many experts, and some even ridiculed it.",
"Wegener died in 1930 during an expedition in Greenland, long before his ideas were accepted. In the 1950s and 1960s, however, new studies of the ocean floor revealed that new crust is constantly forming along underwater mountain ranges and spreading outward. This discovery provided the missing mechanism. Wegener's continental drift became part of a broader theory known as plate tectonics, which is now the foundation of modern geology."]}
});
window.BANK_Q=(window.BANK_Q||[]).concat([
// ---------- LISTENING PART A ----------
A("L62","Doble negativo",[["W","I don't think the bookstore will still be open this late."],["M","It's not unusual for it to stay open until ten."]],"What does the man mean?",2,[
["The bookstore is usually closed by now.","Es lo contrario: 'not unusual' = normal."],
["The bookstore has unusual hours.","Trampa: repite 'unusual'."],
["The bookstore is probably still open.",""],
["The bookstore will open at ten.","Dice que cierra a las diez, no que abre."]],
"'**Not unusual**' = normal, común. Es normal que cierre a las diez, así que **probablemente sigue abierta**.","Doble negativo (not + un-, not + never) = idea positiva. Muy típico del ITP."),
A("L63","Wish (irreal)",[["W","How is your biology class going?"],["M","I wish I had signed up for the morning section of biology."]],"What does the man mean?",1,[
["He is in the morning section.","'I wish I had...' significa que NO lo hizo."],
["He didn't register for the morning section.",""],
["He will sign up for biology tomorrow.","Habla del pasado."],
["He doesn't like biology.","Le gusta lo suficiente para querer otra sección."]],
"'I wish I had + participio' = **lamento sobre el pasado**: no se inscribió en la sección de la mañana.","wish + had done = no lo hizo. wish + did = no lo hace ahora."),
A("L64","Condicional irreal",[["M","Are you ready for the quiz?"],["W","If I had known the quiz was today, I would have studied last night."]],"What does the woman mean?",0,[
["She didn't know about the quiz.",""],
["She studied last night.","'would have studied' = no estudió."],
["The quiz was canceled.","No lo dice."],
["She will study tonight.","No lo dice."]],
"Tercer condicional = **lo contrario ocurrió**: no sabía del quiz y no estudió.","If + had + participio: invierte ambas partes para saber qué pasó en realidad."),
A("L65","Acuerdo con neither",[["M","I can't stand waiting in long lines."],["W","Neither can I."]],"What does the woman mean?",3,[
["She doesn't mind waiting.","Es lo contrario."],
["She can't stand up.","Trampa literal: 'can't stand' = no soportar."],
["She disagrees with the man.","'Neither can I' es acuerdo."],
["She also dislikes waiting in lines.",""]],
"'Neither can I' = **yo tampoco** (puedo soportarlo). Está de acuerdo.","So do I / So am I = yo también. Neither do I / Neither can I = yo tampoco."),
A("L66","Sorpresa",[["W","Did you know that Jack got an A on the physics exam?"],["M","Jack? He hardly ever comes to class."]],"What does the man imply?",1,[
["Jack always comes to class.","'hardly ever' = casi nunca."],
["He is surprised that Jack did so well.",""],
["Jack failed the exam.","La mujer dice que sacó A."],
["He didn't take the physics exam.","No lo dice."]],
"Si Jack casi nunca va a clase, al hombre le **sorprende** que haya sacado A.","Repetir un nombre con tono de pregunta (Jack?) = sorpresa."),
A("L67","Casi negativo",[["M","Were there many people at the guest lecture?"],["W","Hardly anyone came."]],"What does the woman mean?",2,[
["The lecture was very crowded.","Es lo contrario."],
["It was hard to get to the lecture.","Trampa: 'hardly' no significa 'difícil'."],
["Very few people attended.",""],
["Nobody knew about the lecture.","No da la razón."]],
"'**Hardly anyone**' = casi nadie.","hardly, scarcely, barely = casi no. No significan 'difícilmente' en el sentido de esfuerzo."),
A("L68","Causativo",[["W","Your car looks great."],["M","Thanks. I had it painted last week."]],"What does the man mean?",0,[
["Someone painted his car for him.",""],
["He painted the car himself.","'had it painted' = otra persona lo hizo."],
["He is going to paint the car.","Ya está hecho: last week."],
["He bought a new car.","No lo dice."]],
"'**Have something done**' = pagar o pedir a alguien que lo haga.","I had my hair cut / my car fixed = otra persona lo hizo."),
A("L69","Expectativa",[["M","I thought the play would be boring."],["W","So did I, but it turned out to be wonderful."]],"What does the woman mean?",3,[
["She found the play boring.","'turned out to be wonderful' = resultó maravillosa."],
["She didn't see the play.","Sí la vio."],
["She disagrees with the man's opinion before the play.","'So did I' = ella pensaba lo mismo."],
["She was surprised that she enjoyed the play.",""]],
"'So did I' = yo también pensé que sería aburrida. 'But it turned out...' = **resultó** buena: fue una sorpresa.","turn out = resultar. Expectativa vs. realidad."),
A("L70","Idiom",[["M","You look upset."],["W","My roommate left dirty dishes in the sink again. That's the last straw!"]],"What does the woman mean?",1,[
["She will wash the dishes.","No lo dice."],
["She won't tolerate the situation anymore.",""],
["She needs a straw for her drink.","Trampa literal."],
["Her roommate is very clean.","Es lo contrario."]],
"'**That's the last straw**' = es el colmo, ya no lo soporto.","Idioms de enojo: the last straw, I've had it, I'm fed up."),
A("L71","Comparativo negativo",[["M","How was your vacation in Oaxaca?"],["W","It couldn't have been better."]],"What does the woman mean?",0,[
["Her vacation was excellent.",""],
["Her vacation could have been better.","Trampa: suena igual, pero 'couldn't' = imposible mejorar."],
["She couldn't go on vacation.","Sí fue."],
["The weather was bad.","No lo dice."]],
"'**It couldn't have been better**' = imposible que fuera mejor: fue excelente.","couldn't be better / couldn't agree more = máximo positivo."),
A("L72","Not until",[["W","Has Professor Kim graded our essays yet?"],["M","Not until the end of the week."]],"What does the man mean?",2,[
["The essays are already graded.","'Not until' = todavía no."],
["The professor won't grade the essays.","Sí los calificará, más tarde."],
["The essays will be graded later.",""],
["The essays are due at the end of the week.","Trampa: la fecha es de la calificación, no de la entrega."]],
"'Not until the end of the week' = **no antes del fin de semana**: los calificará después.","Not until X = no antes de X."),
A("L73","Otherwise",[["M","Should we take a taxi to the airport?"],["W","We'd never make it on time otherwise."]],"What does the woman mean?",3,[
["They have plenty of time.","Es lo contrario."],
["The taxi will be too slow.","Es lo contrario."],
["They already missed the flight.","No lo dice."],
["They should take a taxi.",""]],
"'Otherwise' = si no (tomamos el taxi). Sin taxi no llegan: **sí deben tomarlo**.","otherwise = de lo contrario. Reconstruye la condición completa."),

// ---------- LISTENING PART C ----------
C("L74","Tema principal",RAIL,"What is the lecture mainly about?",1,[
["The history of Chinese immigration","Es un detalle de la construcción."],
["The building of the first transcontinental railroad",""],
["Life on the Great Plains","Solo se menciona como ruta."],
["Travel by ship around South America","Es el contexto anterior al tren."]],
"'We'll look at... **the first transcontinental railroad**.'","Las opciones incorrectas suelen ser detalles verdaderos de la charla."),
C("L75","Detalle",RAIL,"Where did the two railroad lines meet?",3,[
["In Sacramento","Ahí empezó la Central Pacific."],
["In Nebraska","Ahí empezó la Union Pacific."],
["In the Sierra Nevada","Es por donde construyó la Central Pacific."],
["In Utah",""]],
"'The two lines finally met at Promontory Summit, **in Utah**.'","Varios lugares en el audio: anota cada uno con su función."),
C("L76","Detalle",RAIL,"According to the professor, who did much of the work for the Central Pacific?",0,[
["Chinese immigrant workers",""],
["Native American communities","Fueron afectados, no trabajadores."],
["Farmers from Nebraska","No lo dice."],
["Soldiers","No lo dice."]],
"'Much of this difficult work was done by thousands of **Chinese immigrant workers**.'","Relaciona cada grupo con lo que hizo o lo que le pasó."),
C("L77","Efecto",RAIL,"According to the professor, how did the railroad change travel across the country?",2,[
["It made travel more expensive.","No lo dice."],
["It replaced ships to Europe.","No lo dice."],
["It reduced the trip from months to about a week.",""],
["It made the trip slightly faster.","Fue un cambio enorme, no ligero."]],
"Antes: 'several months'. Después: 'only **about a week**'.","Preguntas de cambio: compara el antes y el después."),
C("L78","Tema principal",DUST,"What is the main topic of the talk?",2,[
["How to grow wheat","Solo es un detalle."],
["Life in California in the 1930s","Solo se menciona la migración."],
["The causes and effects of the Dust Bowl",""],
["The history of the federal government","Solo menciona una agencia."]],
"Explica por qué ocurrió (pastos arados + sequía), qué pasó y cómo se respondió.","Causa + efecto + solución = tema 'causes and effects'."),
C("L79","Causa",DUST,"According to the professor, why was the soil easily blown away?",0,[
["The native grasses that held it had been removed.",""],
["There was too much rain.","Hubo sequía, no lluvia."],
["Too many trees had been planted.","Los árboles fueron la solución."],
["The wheat roots were too deep.","Las raíces profundas eran de los pastos nativos."]],
"Los pastos nativos con **raíces profundas** sostenían el suelo; al ararlos y llegar la sequía, el suelo quedó desprotegido.","Cuidado con opciones que cambian de lugar un dato (deep roots)."),
C("L80","Vocabulario en contexto",DUST,"Why were the storms called 'black blizzards'?",3,[
["They happened in winter.","No lo dice."],
["They brought snow.","Trampa: blizzard normalmente es tormenta de nieve."],
["They happened only at night.","Dice que convertían el día en noche."],
["They were so dark they could turn day into night.",""]],
"'They could **turn day into night**': por eso 'black'.","El hablante explica el nombre justo después: escucha el 'because'."),
C("L81","Detalle",DUST,"What did the Soil Conservation Service teach farmers to do?",1,[
["Move to California","Eso hicieron muchas familias, no fue una enseñanza."],
["Rotate crops and plant trees",""],
["Plow more land","Eso causó el problema."],
["Stop growing food","No lo dice."]],
"'New methods, such as **rotating crops** and **planting rows of trees** to slow the wind.'","such as = la respuesta viene en forma de ejemplos."),

// ---------- STRUCTURE ----------
S("S56","Participio inicial","_____ by the ancient Maya, the calendar was remarkably accurate.",0,[
["Developed",""],
["Developing","Activo: el calendario estaría desarrollando algo."],
["It was developed","Oración completa antes de la coma, sin conector."],
["Was developed","Verbo sin sujeto."]],
"El calendario **fue desarrollado** por los mayas: participio pasado (significado pasivo).","by + agente = pista de pasiva."),
S("S57","Reducción","The saguaro cactus, _____ in the Sonoran Desert, can live for more than 150 years.",1,[
["is found only","Segundo verbo conjugado; el principal es 'can live'."],
["found only",""],
["it is found only","Crea otra oración."],
["which found only","Sin 'is', 'which found' significa que el cactus encontró algo."]],
"Cláusula reducida: which is found only → **found only**.","Entre comas + participio = cláusula relativa reducida."),
S("S58","Scarcely ... when","Scarcely had the experiment begun _____ the equipment failed.",0,[
["when",""],
["than","'than' va con 'No sooner'."],
["that","No forma la pareja."],
["then","No forma la pareja."]],
"Pareja fija: **Scarcely / Hardly ... when**.","Hardly / Scarcely ... when. No sooner ... than."),
S("S59","No sooner ... than","No sooner had the concert started _____ it began to rain.",2,[
["when","'when' va con Hardly / Scarcely."],
["that","No forma la pareja."],
["than",""],
["then","Error de ortografía frecuente: then ≠ than."]],
"Pareja fija: **No sooner ... than**.","No sooner es comparativo: por eso lleva than."),
S("S60","Subjuntivo","It is essential that every applicant _____ a copy of the form.",3,[
["submits","Con 'It is essential that' se usa la forma base."],
["will submit","No se usa will."],
["submitted","No se usa el pasado."],
["submit",""]],
"Después de **It is essential / important / necessary that** el verbo va en forma base (subjuntivo).","essential, vital, important, necessary, recommend, suggest + that + verbo base."),
S("S61","Inversión","Not only _____ the first woman to fly solo across the Atlantic, but she also wrote several books.",0,[
["was Amelia Earhart",""],
["Amelia Earhart was","Sin inversión."],
["Amelia Earhart","Falta el verbo."],
["was she Amelia Earhart","Repite el sujeto."]],
"Not only al inicio: **was + sujeto**.","Con el verbo 'be', la inversión es simplemente be + sujeto."),
S("S62","As ... so","_____ the population of Mexico City has grown, so has the demand for water.",1,[
["Because of","Va con sustantivo."],
["As",""],
["Despite","Va con sustantivo y es contraste."],
["Even","No es conector de cláusulas."]],
"**As** = a medida que. 'As X has grown, so has Y' = dos cambios paralelos.","As ... so + auxiliar + sujeto = 'a medida que... también'."),
S("S63","Along with","The professor, along with her students, _____ to the conference next week.",2,[
["are going","'along with her students' no cambia el sujeto."],
["going","Falta el auxiliar."],
["is going",""],
["were go","No es gramatical."]],
"El sujeto es **The professor** (singular). 'along with...' es información extra.","along with, as well as, together with, accompanied by: no cambian el número del sujeto."),

// ---------- WRITTEN EXPRESSION ----------
W("W53","Sujeto oculto","The {A:population} of the {B:largest} cities {C:are} growing {D:rapidly}.",2,"is",["Correcto.","Correcto.","","Correcto."],
"El sujeto es **The population** (singular), no 'cities'.","Tacha 'of the largest cities' y lee: The population are growing (mal)."),
W("W54","Neither ... nor","Neither the manager {A:nor} the employees {B:was} {C:aware} of the {D:problem}.",1,"were",["Correcto.","","Correcto.","Correcto."],
"Con neither...nor el verbo concuerda con el sujeto más cercano: **the employees were**.","Regla de proximidad."),
W("W55","Sujeto duplicado","Mount Kilimanjaro, {A:the} highest mountain in Africa, {B:it} {C:is} located in {D:Tanzania}.",1,"(eliminar 'it')",["Correcto.","","Correcto.","Correcto."],
"El sujeto ya es Mount Kilimanjaro. **it** lo repite.","Después de una aposición entre comas, no repitas el sujeto con un pronombre."),
W("W56","Forma de palabra","The {A:discover} of gold in California in 1848 {B:led} to a {C:rapid} {D:increase} in population.",0,"discovery",["","Correcto: pasado de lead.","Correcto: adjetivo.","Correcto: sustantivo."],
"Después de 'The' se necesita un sustantivo: **discovery**.","The + ___ + of = sustantivo."),
W("W57","Although vs despite","{A:Although} its small size, the hummingbird {B:can} {C:fly} {D:long} distances.",0,"Despite",["","Correcto.","Correcto.","Correcto."],
"'its small size' es un sustantivo, no una cláusula: **Despite** its small size.","Although + cláusula; Despite + sustantivo."),
W("W58","Forma de palabra","The {A:alike} between the two languages {B:makes} them {C:easy} to {D:learn}.",0,"similarity",["","Correcto: singular.","Correcto.","Correcto."],
"Como sujeto después de 'The' se necesita un sustantivo: **similarity**. 'alike' es adjetivo o adverbio.","alike / like / likeness / similarity: revisa la función en la oración."),
W("W59","Subjuntivo negativo","It is recommended that the patient {A:does not} {B:eat} anything {C:before} the {D:surgery}.",0,"not",["","Correcto: forma base.","Correcto.","Correcto."],
"Subjuntivo negativo: **not + verbo base**, sin do / does.","recommend that someone not eat (sin does)."),
W("W60","Scarcely ... when","Scarcely {A:had} the meeting {B:begun} {C:than} the fire alarm {D:rang}.",2,"when",["Correcto: inversión.","Correcto.","","Correcto."],
"Scarcely va con **when**. 'than' solo va con No sooner.","Scarcely / Hardly ... when; No sooner ... than."),

// ---------- READING ----------
R("R53","Idea principal","pony",0,"What does the passage mainly discuss?",2,[
["The dangers of riding horses in the West","Solo es el párrafo 3."],
["The invention of the telegraph","Solo explica el final del servicio."],
["The purpose, operation, and end of the Pony Express",""],
["The life of a famous rider","No menciona ningún jinete en particular."]],
"P1: por qué se creó. P2: cómo funcionaba. P3: los riesgos. P4: por qué terminó.","La idea principal cubre todo el texto, no solo un párrafo."),
R("R54","Detalle","pony",1,"According to paragraph 1, why was the Pony Express created?",0,[
["To deliver mail faster than stagecoaches",""],
["To replace the railroad","El tren aún no llegaba al oeste."],
["To carry passengers to California","Llevaba correo, no pasajeros."],
["To build the telegraph","El telégrafo fue lo que lo reemplazó."]],
"Por diligencia tardaba más de tres semanas; prometieron **unos diez días**.","Busca la comparación: antes vs. la promesa."),
R("R55","Vocabulario","pony",2,"The word 'relay' in paragraph 2 is closest in meaning to",3,[
["race between riders","No competían."],
["break for rest","Es lo contrario: continuaba día y noche."],
["delivery to a single city","No es el significado."],
["system of passing something from one person to the next",""]],
"Un jinete entregaba la bolsa al siguiente: eso es un **relevo**.","La oración describe el proceso que la palabra nombra."),
R("R56","Detalle","pony",2,"What happened at each station?",1,[
["Riders slept for the night.","Seguía día y noche."],
["Riders changed to a fresh horse.",""],
["Letters were sorted and delivered.","No lo dice."],
["The company sold tickets.","No lo dice."]],
"'Galloped... to the next [station], where they quickly jumped onto **a fresh horse**.'","where = el detalle sobre el lugar viene después."),
R("R57","Vocabulario","pony",3,"The word 'Nevertheless' in paragraph 3 is closest in meaning to",2,[
["Therefore","Indica consecuencia, no contraste."],
["For example","Indica ejemplo."],
["However",""],
["Finally","Indica orden."]],
"El trabajo era peligroso; **sin embargo**, el servicio era confiable. Es un contraste.","Conectores: nevertheless = however = even so."),
R("R58","Actitud del autor","pony",3,"The author's attitude toward the reliability of the Pony Express can best be described as",0,[
["impressed",""],
["doubtful","Usa 'remarkably reliable', que es positivo."],
["angry","No hay tono negativo."],
["uninterested","Destaca el dato a propósito."]],
"'**Remarkably** reliable' muestra que al autor le **impresiona** su confiabilidad.","Los adverbios (remarkably, surprisingly, unfortunately) revelan la actitud."),
R("R59","Inferencia","pony",4,"It can be inferred from paragraph 4 that the Pony Express closed mainly because",3,[
["too many riders were injured","No lo menciona como causa."],
["the railroad reached California in 1861","El texto habla del telégrafo."],
["it lost too many mail pouches","Solo se perdió una."],
["the telegraph made its service unnecessary",""]],
"El telégrafo se completó y **dos días después** anunció su cierre: la relación temporal muestra la causa.","Dos hechos muy cercanos en el tiempo suelen tener relación causa-efecto."),
R("R60","Paráfrasis","pony",4,"Which of the following best expresses the essential information in the last sentence of the passage?",1,[
["The Pony Express operated for many years in the American West.","Operó solo unos 18 meses."],
["Although it lasted a short time, the Pony Express is still very famous.",""],
["The Pony Express was famous only during its eighteen months.","Dice que sigue siendo famoso."],
["The American West has many symbols besides the Pony Express.","Cambia el enfoque."]],
"'Only about eighteen months, **yet** it remains... famous' = duró poco, **pero** sigue siendo famoso.","yet = but. La paráfrasis correcta conserva ambas ideas y su relación."),
R("R61","Idea principal","wegener",0,"What is the passage mainly about?",0,[
["Wegener's theory, the evidence for it, and how it was eventually accepted",""],
["The life of Alfred Wegener in Greenland","Solo se menciona su muerte."],
["Fossils found in Brazil and Africa","Es evidencia, un detalle."],
["How mountains are formed","No es el tema."]],
"Teoría (P1), evidencia (P2), rechazo (P3) y aceptación (P4).","La idea principal resume la historia completa de una idea."),
R("R62","Vocabulario","wegener",1,"The word 'bold' in paragraph 1 is closest in meaning to",2,[
["simple","No transmite lo novedoso."],
["popular","Fue rechazada."],
["daring",""],
["ancient","No tiene relación."]],
"Una idea que contradecía lo aceptado: **audaz**. bold = daring.","El contexto (la reacción de los expertos) confirma el sentido."),
R("R63","EXCEPT","wegener",2,"Wegener used all of the following as evidence EXCEPT",3,[
["the shapes of coastlines","Mencionado: 'like pieces of a puzzle'."],
["fossils found on separate continents","Mencionado: Mesosaurus."],
["similar rock layers","Mencionado."],
["measurements of continents moving today",""]],
"El texto menciona costas, fósiles y rocas. **No menciona mediciones actuales**.","EXCEPT: First, Second, Third te dan la lista completa."),
R("R64","Propósito del autor","wegener",2,"Why does the author mention Mesosaurus?",1,[
["To show that reptiles could swim across oceans","Dice lo contrario."],
["To give an example of fossil evidence supporting Wegener's theory",""],
["To explain why Wegener was rejected","Esto es evidencia a favor."],
["To describe life in Brazil","No es el propósito."]],
"'**For example**': ilustra la evidencia fósil. No pudo cruzar el Atlántico, así que los continentes estaban unidos.","for example = el autor da un ejemplo de la idea anterior."),
R("R65","Detalle","wegener",3,"According to paragraph 3, what was the main reason geologists rejected Wegener's theory?",0,[
["He could not explain what moved the continents.",""],
["His fossils were fake.","No lo dice."],
["He was not a scientist.","Era científico."],
["The coastlines did not match.","Sí coincidían."]],
"'The main objection was that he **could not explain what force** was strong enough.'","'The main objection' marca la respuesta exacta."),
R("R66","Vocabulario","wegener",3,"The word 'ridiculed' in paragraph 3 is closest in meaning to",2,[
["supported","Es lo contrario."],
["tested","No transmite la burla."],
["made fun of",""],
["ignored","No es lo mismo."]],
"'Some **even** ridiculed it': algo peor que rechazar, **burlarse**.","even = intensifica: la palabra es más fuerte que la anterior (rejected)."),
R("R67","Referencia","wegener",4,"The word 'which' in the last sentence of the passage refers to",1,[
["continental drift","Pasó a formar parte de algo más grande."],
["plate tectonics",""],
["the ocean floor","No tiene sentido."],
["modern geology","Es de lo que es la base."]],
"'A broader theory known as **plate tectonics**, which is now the foundation...'","', which' se refiere normalmente al sustantivo justo antes de la coma."),
R("R68","Inferencia","wegener",4,"It can be inferred from the passage that Wegener",3,[
["discovered seafloor spreading","Fue descubierto en los años 50 y 60."],
["changed his theory before he died","No lo dice."],
["explained the force that moves continents","Esa era su gran falla."],
["never saw his theory become widely accepted",""]],
"Murió en 1930, 'long before his ideas were accepted' en los 50 y 60.","Fechas + 'long before' = inferencia sobre lo que alguien vivió o no.")
]);
})();

(function(){
const A=(id,diff,topic,lines,q,a,o,why,trap)=>({id,sec:"L",part:"Part A",diff,topic,lines,q,a,o,why,trap});
const CONV2=[["M","Hey Ana, I heard you got a job at the campus bookstore."],["W","Yes, I started last Monday. I work there on Tuesday and Thursday afternoons."],["M","Do you like it?"],["W","Mostly. The pay isn't great, but the hours are flexible, so I can still go to all my classes."],["M","I'm looking for a job too. Are they hiring?"],["W","I think so. At the beginning of every semester they need extra people, because so many students are buying books."],["M","How did you apply?"],["W","I filled out a form on the university website. Then I had a short interview with the manager."],["M","Great. I'll apply tonight."]];
const CONV3=[["W","Professor Grant, do you have a minute? It's about the history paper."],["M","Sure, Emily. What's the problem?"],["W","I've been sick with the flu for a week, and I couldn't go to the library. I'm worried I won't finish by Friday."],["M","I'm sorry to hear that. Do you have a note from the health center?"],["W","Yes, I have it right here."],["M","All right. You can turn it in next Wednesday instead. But I'd like to see an outline of your paper by Monday, so I know you're on track."],["W","Thank you so much. I'll email it to you over the weekend."]];
const TALK2=[["P","Good morning. Today I want to explain why the ocean has tides. Tides are the regular rise and fall of the sea level. They are caused mainly by the gravity of the Moon, which pulls on the Earth's oceans. Because the Earth rotates, most coastal places have two high tides and two low tides about every day. The Sun also affects the tides, but less than the Moon, because it is so much farther away. When the Sun and the Moon line up, during the new moon and the full moon, their forces combine. This produces especially high tides, called spring tides. Interestingly, spring tides have nothing to do with the season of spring."]];
const TALK3=[["W","Welcome to the museum's chocolate exhibit. Chocolate comes from the seeds of the cacao tree, which grows in tropical regions. Long before Europeans arrived, the Maya and the Aztecs in Mexico and Central America were already using cacao. However, they did not eat it as a sweet bar. Instead, they made a bitter drink, sometimes adding chili peppers. Cacao seeds were so valuable that the Aztecs even used them as money. In the sixteenth century, the Spanish brought cacao to Europe, where people began adding sugar to make it sweeter. Solid chocolate bars, like the ones we eat today, came much later, in the eighteen hundreds."]];
const B=(id,diff,topic,lines,part,q,a,o,why,trap)=>({id,sec:"L",part,diff,topic,lines,q,a,o,why,trap});
window.BANK_Q=(window.BANK_Q||[]).concat([
A("L16","Fácil","Expresión común",[["W","I'm going to the store. Do you want anything?"],["M","No thanks, I'm all set."]],"What does the man mean?",2,[
["He wants to go to the store with her.","No pide acompañarla."],
["He needs to set the table.","Trampa: repite 'set' de forma literal."],
["He doesn't need anything.",""],
["He is ready to leave.","'all set' aquí responde a 'Do you want anything?'."]],
"'I'm all set' = **ya tengo todo / no necesito nada**.","all set = listo, no necesito nada."),
A("L17","Fácil","Comparación",[["M","Did you like the movie?"],["W","It was better than I expected."]],"What does the woman mean?",0,[
["She enjoyed the movie more than she thought she would.",""],
["She didn't like the movie.","Dice que fue mejor de lo que esperaba."],
["She expected the movie to be excellent.","Es al revés: esperaba menos."],
["She hasn't seen the movie yet.","Ya la vio."]],
"'Better than I expected' = **le gustó más de lo que pensaba**.","better / worse than I expected: compara la expectativa con el resultado."),
A("L18","Media","Sugerencia implícita",[["W","I can't believe how much this book cost."],["M","Why didn't you borrow it from the library?"]],"What does the man imply?",3,[
["The library is closed.","No lo dice."],
["The book was cheap.","Ella dice que fue caro."],
["She should sell the book.","No lo sugiere."],
["She could have gotten the book for free.",""]],
"'Why didn't you borrow it...?' implica que **pudo conseguirlo gratis** en la biblioteca.","Why didn't you...? = crítica o sugerencia sobre el pasado."),
A("L19","Media","Idiom",[["M","Are you coming to the meeting this afternoon?"],["W","I'm afraid I'm tied up all afternoon."]],"What does the woman mean?",1,[
["She is afraid of the meeting.","'I'm afraid' aquí es una forma amable de dar una mala noticia."],
["She is too busy to attend.",""],
["She will arrive late.","No dice eso."],
["She has to tie something.","Trampa literal: 'tied up' = ocupada."]],
"'Tied up' = **muy ocupado**. 'I'm afraid' = lo siento, lamentablemente.","I'm afraid... = lo siento, no tiene que ver con miedo."),
A("L20","Fácil","Ofrecimiento",[["W","This math homework is impossible."],["M","Let me take a look. Maybe I can help."]],"What does the man offer to do?",2,[
["Do the homework for her","Ofrece ayudar, no hacerla por ella."],
["Take a math class","No lo menciona."],
["Look at the problems with her",""],
["Find her a tutor","No lo menciona."]],
"'Let me take a look' = **déjame ver**, ofrece revisar y ayudar.","Let me... = ofrecimiento."),
A("L21","Fácil","Rechazo",[["M","How about going for a run this afternoon?"],["W","I'd rather not. It's way too hot."]],"What does the woman mean?",0,[
["She doesn't want to run today.",""],
["She prefers to run in the afternoon.","Trampa: 'I'd rather' sugiere preferencia, pero aquí es 'I'd rather not'."],
["She likes hot weather.","Dice que hace demasiado calor."],
["She will run later.","No lo dice."]],
"'I'd rather not' = **prefiero no hacerlo**.","I'd rather not = no, gracias."),
A("L22","Fácil","Idiom",[["M","How did the chemistry exam go?"],["W","It was a piece of cake."]],"What does the woman mean?",3,[
["She ate cake after the exam.","Trampa literal."],
["The exam was very difficult.","Es lo contrario."],
["She didn't take the exam.","Sí lo presentó."],
["The exam was easy.",""]],
"'A piece of cake' = **muy fácil**.","Idioms de facilidad: a piece of cake, a breeze, no sweat."),
A("L23","Media","Consejo",[["M","I think I'm going to quit the chess club."],["W","Don't give up so easily."]],"What does the woman mean?",1,[
["The man should join a different club.","No lo sugiere."],
["The man should continue in the club.",""],
["Chess is an easy game.","Trampa: repite 'easily'."],
["She will quit the club too.","No lo dice."]],
"'Don't give up' = **no te rindas**: quiere que siga.","give up = rendirse, dejar de intentar."),
A("L24","Media","Inferencia",[["W","Did you get the job?"],["M","They said they'd let me know next week."]],"What does the man mean?",2,[
["He got the job.","Todavía no sabe."],
["He didn't get the job.","Todavía no sabe."],
["He doesn't know the result yet.",""],
["He will start working next week.","Next week le darán la respuesta, no empezará."]],
"'They'd let me know next week' = **le avisarán** la próxima semana. Aún no sabe.","let someone know = avisar."),
A("L25","Media","Inferencia",[["M","Excuse me, is this seat taken?"],["W","My friend just stepped out for a minute."]],"What does the woman imply?",0,[
["The seat is not available.",""],
["The man can sit there.","Implica lo contrario."],
["Her friend is not coming back.","Dice 'for a minute': regresa pronto."],
["She will leave soon.","No lo dice."]],
"Su amigo salió un momento y va a volver: **el asiento está ocupado**.","Part A rara vez responde con sí o no: tienes que deducir."),
A("L26","Media","Inferencia",[["W","I hear the new cafeteria is finally open."],["M","Yes, but you'd better get there early. The line is out the door by noon."]],"What does the man imply about the cafeteria?",3,[
["It closes at noon.","Trampa: 'by noon' habla de la fila."],
["It is not open yet.","Él confirma que está abierta."],
["The food is not good.","No habla de la comida."],
["It is very popular.",""]],
"Una fila que llega hasta la puerta = **mucha gente**, es muy popular.","you'd better = deberías (consejo)."),
A("L27","Fácil","Expresión común",[["M","Should I bring anything to the picnic?"],["W","Just yourself."]],"What does the woman mean?",1,[
["The man should bring a friend.","Dice 'yourself', no un amigo."],
["The man doesn't need to bring anything.",""],
["The picnic is canceled.","No lo dice."],
["The man should cook something.","Es lo contrario."]],
"'Just yourself' = **solo trae tu persona**, no hace falta nada más.","Respuestas cortas e idiomáticas: busca el sentido, no las palabras."),
A("L28","Media","Opinión",[["W","Your presentation was great."],["M","Thanks, but I think I could have done better."]],"What does the man mean?",2,[
["He didn't give a presentation.","Sí la dio."],
["He thinks the presentation was perfect.","Es lo contrario."],
["He is not completely satisfied with his work.",""],
["He will give the presentation again.","No lo dice."]],
"'I could have done better' = **pudo hacerlo mejor**: no está del todo satisfecho.","could have + participio = posibilidad en el pasado que no ocurrió."),
A("L29","Fácil","Sugerencia",[["M","I missed the bus again this morning!"],["W","Maybe you should leave home a little earlier."]],"What does the woman suggest?",0,[
["Leaving home earlier",""],
["Taking a taxi","No lo menciona."],
["Buying a car","No lo menciona."],
["Missing class","Trampa: repite 'missed'."]],
"'Maybe you should...' = **sugerencia**: salir más temprano.","Maybe you should / Why don't you / You'd better = sugerencias."),
A("L30","Fácil","Inferencia",[["W","Do you know where Tom is?"],["M","He hasn't come back from lunch yet."]],"What does the man mean?",3,[
["Tom went home.","No lo dice."],
["Tom is in the office.","Todavía no regresa."],
["Tom never eats lunch.","Es lo contrario."],
["Tom is still at lunch.",""]],
"'Hasn't come back yet' = **todavía no regresa** del almuerzo.","yet en negativo = todavía no."),
A("L31","Fácil","Sugerencia",[["M","I've been studying for six hours straight."],["W","Why don't you take a break?"]],"What does the woman suggest?",1,[
["Studying for six more hours","Es lo contrario."],
["Resting for a while",""],
["Breaking something","Trampa literal: 'break' = descanso."],
["Taking a class","No lo menciona."]],
"'Take a break' = **descansar** un rato.","take a break = tomar un descanso."),
A("L32","Fácil","Reacción",[["W","Could you turn down the music, please?"],["M","Oh, sorry. I didn't realize it was so loud."]],"What will the man probably do?",2,[
["Turn the music up","Es lo contrario."],
["Leave the room","No lo dice."],
["Make the music quieter",""],
["Change the song","No lo dice."]],
"'Turn down' = **bajar el volumen**. Él se disculpa, así que lo bajará.","turn down = bajar; turn up = subir."),
A("L33","Media","Idiom de acuerdo",[["M","That lecture was so long."],["W","I'll say! I almost fell asleep."]],"What does the woman mean?",0,[
["She agrees with the man.",""],
["She wants to speak to the class.","Trampa: 'I'll say' no significa que vaya a hablar."],
["She enjoyed the lecture.","Casi se duerme."],
["She slept during the whole lecture.","Dice 'almost'."]],
"'I'll say!' = **totalmente de acuerdo**.","I'll say / You can say that again / Tell me about it = acuerdo."),
A("L34","Difícil","Idiom",[["W","Did you finish reading the novel I lent you?"],["M","I couldn't put it down."]],"What does the man mean?",3,[
["He couldn't find the book.","No dice eso."],
["The book was too heavy.","Trampa literal."],
["He didn't like the book.","Es lo contrario."],
["He found the book very exciting.",""]],
"'I couldn't put it down' = **no podía dejar de leerlo**, le encantó.","Las expresiones idiomáticas casi nunca significan lo literal."),
A("L35","Difícil","Idiom",[["M","Do you think it's going to snow this weekend?"],["W","I wouldn't count on it."]],"What does the woman mean?",1,[
["She will count the days until the weekend.","Trampa literal: 'count'."],
["It probably won't snow.",""],
["She hopes it will snow.","No expresa deseo."],
["It will definitely snow.","Es lo contrario."]],
"'I wouldn't count on it' = **yo no contaría con eso**: es poco probable.","count on = contar con, depender de."),
A("L36","Media","Duda",[["W","I'm thinking about taking five classes next semester."],["M","Are you sure you can handle that?"]],"What does the man imply?",2,[
["Five classes are not enough.","Es lo contrario."],
["He will take five classes too.","No lo dice."],
["Five classes might be too many.",""],
["She should take the classes next year.","No lo dice."]],
"La pregunta 'Are you sure...?' expresa **duda**: cree que puede ser demasiado.","Are you sure...? / Do you really think...? = duda."),
A("L37","Fácil","Información",[["M","The printer is out of paper again."],["W","There's a box in the supply closet."]],"What does the woman mean?",0,[
["The man can get more paper from the closet.",""],
["The printer is broken.","Solo no tiene papel."],
["She will buy more paper.","No lo dice."],
["The closet is locked.","No lo dice."]],
"Le dice **dónde encontrar papel**.","Respuesta indirecta: da la solución sin decir 've por papel'."),
A("L38","Difícil","Idiom",[["W","Jim said he'd help us move on Saturday."],["M","Don't hold your breath."]],"What does the man mean?",3,[
["Jim will definitely help.","Es lo contrario."],
["They should move quickly.","No lo dice."],
["The woman is breathing too fast.","Trampa literal."],
["Jim will probably not help.",""]],
"'Don't hold your breath' = **no esperes que pase**. Jim probablemente no ayudará.","Idioms de duda: don't hold your breath, I wouldn't count on it."),
A("L39","Fácil","Sugerencia",[["M","I think I lost my phone at the concert."],["W","Have you checked with the lost and found?"]],"What does the woman suggest?",1,[
["Buying a new phone","No lo dice."],
["Asking at the place for lost items",""],
["Going to another concert","No lo dice."],
["Calling the police","No lo dice."]],
"'Lost and found' = **objetos perdidos**. Le sugiere preguntar ahí.","Have you checked / tried...? = sugerencia."),
A("L40","Fácil","Contraste",[["W","How do you like your new apartment?"],["M","It's nice, but it's a long way from campus."]],"What does the man say about the apartment?",2,[
["It is very small.","No lo dice."],
["It is close to campus.","Es lo contrario."],
["It is far from the university.",""],
["He doesn't like it at all.","Dice que es bonito."]],
"Después de 'but': **está lejos** del campus.","La información importante sigue a but."),
A("L41","Media","Idiom",[["M","Can you believe it's already December?"],["W","Time flies, doesn't it?"]],"What does the woman mean?",0,[
["Time seems to pass quickly.",""],
["She is going to take a plane.","Trampa literal: 'flies'."],
["She doesn't believe it's December.","Está de acuerdo con él."],
["She has no time.","No dice eso."]],
"'Time flies' = **el tiempo pasa volando**.","Las tag questions (doesn't it?) suelen indicar acuerdo."),
A("L42","Difícil","Condición",[["W","Is Professor Davis's class difficult?"],["M","Not if you keep up with the reading."]],"What does the man mean?",1,[
["The class is always very difficult.","Dice 'not if...'."],
["The class is manageable if you read regularly.",""],
["There is no reading in the class.","Sí hay lecturas."],
["He never did the reading.","No lo dice."]],
"'Not if you keep up' = **no es difícil si vas al día** con las lecturas.","keep up with = mantenerse al día."),
A("L43","Media","Inferencia",[["M","Did Sarah enjoy her trip to Peru?"],["W","She hasn't stopped talking about it."]],"What does the woman imply?",3,[
["Sarah talks too much.","Trampa: interpreta mal la intención."],
["Sarah hasn't gone to Peru.","Ya fue."],
["Sarah didn't like the trip.","Es lo contrario."],
["Sarah loved the trip.",""]],
"Si no deja de hablar del viaje, **le encantó**.","Inferencia: la emoción se muestra con acciones, no con palabras directas."),
A("L44","Fácil","Inferencia",[["W","You look exhausted."],["M","I was up all night finishing my paper."]],"What does the man mean?",2,[
["He woke up early.","Trampa: 'up' aquí es 'despierto'."],
["He didn't finish his paper.","Lo estaba terminando."],
["He didn't sleep last night.",""],
["He is going to sleep now.","No lo dice."]],
"'Up all night' = **despierto toda la noche**.","be up = estar despierto."),
A("L45","Media","Idiom",[["M","I'm going to call the restaurant to make a reservation."],["W","Don't bother. They don't take reservations."]],"What does the woman mean?",0,[
["It is not possible to reserve a table.",""],
["The man is bothering her.","Trampa literal: 'bother'."],
["The restaurant is closed.","No lo dice."],
["She already made a reservation.","No lo dice."]],
"'Don't bother' = **no te molestes**, no hace falta: no aceptan reservaciones.","Don't bother / Why bother? = no vale la pena."),

B("L46","Media","Tema principal",CONV2,"Part B","What is the conversation mainly about?",1,[
["Buying books for class","Los libros solo explican por qué contratan."],
["The woman's job at the bookstore",""],
["How to talk to a manager","Es un detalle."],
["The man's class schedule","No lo mencionan."]],
"Todo gira en torno al **trabajo de Ana** en la librería y cómo conseguirlo.","Tema principal = lo que se discute en toda la conversación."),
B("L47","Media","Detalle",CONV2,"Part B","What does the woman like most about her job?",3,[
["The good pay","Dice 'the pay isn't great'."],
["Working with books","No lo menciona."],
["Her manager","No lo menciona."],
["The flexible hours",""]],
"'The hours are flexible, so I can still go to all my classes.'","Cuando alguien dice 'X isn't great, but Y...', lo positivo es Y."),
B("L48","Media","Causa",CONV2,"Part B","Why does the bookstore need extra workers at the beginning of the semester?",0,[
["Many students are buying books.",""],
["Many workers quit.","No lo dice."],
["The store opens longer hours.","No lo dice."],
["The manager is on vacation.","No lo dice."]],
"'They need extra people, because so many students are buying books.'","Preguntas con why: busca because en el audio."),
B("L49","Fácil","Qué hará",CONV2,"Part B","What will the man probably do tonight?",2,[
["Talk to the manager","La entrevista viene después."],
["Buy his books","No lo dice."],
["Fill out an application online",""],
["Visit the bookstore","No lo dice."]],
"Ella explica que llenó un formulario en la web y él dice 'I'll apply tonight'.","La última línea suele responder 'What will he do?'."),
B("L50","Media","Propósito",CONV3,"Part B","Why did the woman go to see the professor?",1,[
["To ask about her grade","No lo menciona."],
["To ask for more time for her paper",""],
["To return a library book","No lo menciona."],
["To change her topic","No lo menciona."]],
"Le preocupa no terminar el viernes: pide **más tiempo**.","Propósito de la visita: suele estar en las primeras líneas."),
B("L51","Fácil","Causa",CONV3,"Part B","Why couldn't the woman work on her paper?",3,[
["She lost her notes.","No lo dice."],
["The library was closed.","Ella no pudo ir; la biblioteca no estaba cerrada."],
["She had too many exams.","No lo dice."],
["She was sick.",""]],
"'I've been sick with the flu for a week.'","Cuidado con opciones que mezclan palabras reales del audio (library)."),
B("L52","Media","Detalle",CONV3,"Part B","What does the professor want the woman to send him by Monday?",0,[
["An outline of her paper",""],
["The complete paper","El trabajo completo es para el miércoles."],
["A note from the health center","Ya se la mostró."],
["A list of library books","No lo pide."]],
"'I'd like to see an **outline** of your paper by Monday.'","Hay dos fechas (Monday / Wednesday): relaciona cada una con su tarea."),
B("L53","Difícil","Detalle",CONV3,"Part B","When is the woman's paper now due?",2,[
["This Friday","Era la fecha original."],
["Next Monday","Es la fecha del outline."],
["Next Wednesday",""],
["Over the weekend","Es cuando enviará el outline."]],
"'You can turn it in **next Wednesday** instead.'","turn in = entregar."),
B("L54","Fácil","Tema principal",TALK2,"Part C","What is the talk mainly about?",1,[
["The seasons of the year","Solo se menciona para aclarar 'spring tides'."],
["What causes ocean tides",""],
["How the Moon was formed","No lo menciona."],
["Dangerous ocean waves","No lo menciona."]],
"'Today I want to explain **why the ocean has tides**.'","La primera oración anuncia el tema."),
B("L55","Media","Detalle",TALK2,"Part C","According to the professor, what is the main cause of tides?",3,[
["The wind","No lo menciona."],
["The Sun's heat","El Sol influye por gravedad, no por calor, y menos que la Luna."],
["The Earth's rotation","Explica cuántas mareas hay, no la causa principal."],
["The Moon's gravity",""]],
"'They are caused mainly by the **gravity of the Moon**.'","mainly = principalmente. Hay otras causas, pero esta es la principal."),
B("L56","Media","Causa",TALK2,"Part C","Why does the Sun have a smaller effect on tides than the Moon?",0,[
["It is much farther from the Earth.",""],
["It is smaller than the Moon.","Es falso: el Sol es mucho más grande."],
["It only affects the tides in spring.","Trampa: confunde 'spring tides'."],
["It rotates more slowly.","No lo dice."]],
"'less than the Moon, **because it is so much farther away**.'","Why = busca because en el audio."),
B("L57","Difícil","Detalle",TALK2,"Part C","What does the professor say about spring tides?",2,[
["They only happen in spring.","Dice que no tienen nada que ver con la estación."],
["They are the lowest tides of the year.","Son especialmente altas."],
["They happen when the Sun and Moon line up.",""],
["They are caused by the wind.","No lo menciona."]],
"Cuando el Sol y la Luna **se alinean** (luna nueva y llena), sus fuerzas se suman.","El profesor aclara un malentendido común: es una pista de pregunta."),
B("L58","Fácil","Propósito",TALK3,"Part C","What is the purpose of the talk?",1,[
["To teach how to make chocolate","No da instrucciones."],
["To introduce an exhibit about the history of chocolate",""],
["To sell chocolate bars","No vende nada."],
["To compare Mexican and European food","Solo menciona cómo cambió el chocolate."]],
"'Welcome to the museum's chocolate exhibit' y luego cuenta su **historia**.","Quién habla y dónde (museum, tour) ayuda a deducir el propósito."),
B("L59","Media","Detalle",TALK3,"Part C","How did the Maya and Aztecs consume cacao?",3,[
["As a sweet bar","Dice 'they did not eat it as a sweet bar'."],
["Mixed with sugar","El azúcar se agregó en Europa."],
["Only as medicine","No lo dice."],
["As a bitter drink",""]],
"'They made a **bitter drink**, sometimes adding chili peppers.'","Cuidado con opciones que mezclan periodos distintos (Europa vs. Mesoamérica)."),
B("L60","Media","Detalle",TALK3,"Part C","According to the speaker, what did the Aztecs use cacao seeds for?",0,[
["As money",""],
["To make bread","No lo dice."],
["As decoration","No lo dice."],
["To plant in Europe","No lo dice."]],
"'The Aztecs even used them **as money**.'","Detalles curiosos (even...) suelen aparecer en las preguntas."),
B("L61","Difícil","Cambio",TALK3,"Part C","What change did Europeans make to chocolate?",2,[
["They added chili peppers.","Eso hacían los Maya y Aztecas."],
["They made solid bars immediately.","Las barras llegaron mucho después (1800s)."],
["They added sugar.",""],
["They stopped drinking it.","No lo dice."]],
"'In Europe, people began **adding sugar** to make it sweeter.'","Relaciona cada cambio con su lugar y su época.")
]);
})();

// Estrategias de examen por tipo de pregunta (Listening y Reading).
window.STRAT=(function(){
const R=[
[/idea principal/i,"Idea principal",[
"No leas el texto completo con calma al principio. Dale 1 minuto: lee la primera oración de cada párrafo y la última del texto.",
"Descarta las opciones demasiado específicas (un solo párrafo, un nombre, un número o un ejemplo) y las demasiado generales (un tema enorme que el texto no cubre).",
"La correcta cubre TODOS los párrafos. Prueba: ¿cada párrafo cabe dentro de esa opción? Si uno queda fuera, no es.",
"Si dudas, déjala para el final. Después de contestar las otras preguntas del texto ya lo conoces mejor."]],
[/vocabulario/i,"Vocabulario en contexto",[
"No necesitas conocer la palabra. Lee la oración completa y la siguiente: el texto casi siempre da una pista.",
"Busca pistas: una definición después de coma, 'or', 'that is'; un contraste con 'but' o 'unlike'; ejemplos con 'such as'.",
"Sustituye cada opción en la oración. La que mantiene el mismo sentido es la respuesta.",
"Cuidado con el significado más común de la palabra: a veces es la trampa. El examen pide lo que significa en ESA oración."]],
[/referencia/i,"Referencia (it, they, this, which)",[
"Busca hacia atrás: el referente casi siempre está antes del pronombre, en la misma oración o en la anterior.",
"Descarta por número: 'it/its/this' = singular, 'they/them/these' = plural.",
"Con frecuencia el referente es el sujeto de la oración anterior.",
"Comprueba: pon la opción en lugar del pronombre y lee. Si tiene sentido, es esa."]],
[/except|not\b/i,"EXCEPT / NOT",[
"Cambia el chip: buscas la opción que NO dice el texto o que es falsa.",
"Busca cada opción en el texto y táchala cuando la encuentres. La que quede es la respuesta.",
"Las listas suelen estar en un solo párrafo, marcadas con first, also, in addition, another.",
"Son lentas. Si pasas de 1 minuto, elige la mejor que tengas y sigue: todas valen lo mismo."]],
[/inferencia/i,"Inferencia",[
"La respuesta NO está escrita tal cual, pero se deduce con seguridad de una o dos oraciones. No uses lo que sabes del tema; solo el texto.",
"Señales en la pregunta: infer, imply, suggest, most likely, probably.",
"Descarta las opciones extremas (always, never, all, only, completely). El ITP prefiere respuestas moderadas.",
"Si para aceptar una opción tienes que imaginar algo que el texto no dice, es incorrecta."]],
[/actitud/i,"Actitud del autor",[
"Busca adjetivos y adverbios con opinión: remarkably, unfortunately, surprisingly, clearly.",
"En el ITP los autores suelen ser neutrales u objetivos, a veces un poco positivos o críticos.",
"Descarta emociones fuertes (angry, outraged, indifferent): casi nunca son la respuesta en un texto académico."]],
[/prop[oó]sito/i,"Propósito del autor",[
"'Why does the author mention X?': la respuesta es la idea que X demuestra, normalmente la oración anterior.",
"for example, such as, like = X es un ejemplo de una idea general. Elige la opción que nombra esa idea, no el ejemplo.",
"Si la pregunta es sobre el texto completo, mira el primer párrafo: ahí se anuncia el propósito (explicar, comparar, describir un proceso)."]],
[/organizaci/i,"Organización del texto",[
"Los conectores revelan la estructura: fechas y siglos = cronológico; first, second = lista; however, but = contraste; because, as a result = causa y efecto.",
"'What will the next paragraph discuss?': lee la última oración. Lo que introduce es lo que sigue."]],
[/par[aá]frasis/i,"Paráfrasis",[
"La correcta dice lo mismo con otras palabras y no agrega ni quita información importante.",
"Revisa que se conserve la relación: contraste (but, yet), causa (because), negación (not, never).",
"Una opción que copia muchas palabras del texto pero cambia la relación es la trampa típica."]],
[/causa|efecto/i,"Causa y efecto",[
"Busca el conector: because, since, due to, as a result, therefore, for this reason.",
"La respuesta está al otro lado del conector. 'For this reason' o 'Because of this' = la causa está en la oración anterior.",
"Cuidado con opciones que invierten causa y efecto: usan las mismas palabras, pero al revés."]],
[/./,"Detalle",[
"Toma la palabra clave de la pregunta (un nombre, número o término) y búscala en el texto. No releas todo.",
"Las preguntas siguen el orden del texto: la respuesta de esta pregunta está después de la anterior.",
"La correcta es una paráfrasis: otras palabras, mismo significado. Si una opción copia palabras exactas pero cambia el dato, es trampa.",
"Descarta opciones verdaderas según el texto que no responden a lo que se pregunta."]]];

const A_GEN=[
"La respuesta casi siempre está en lo que dice la SEGUNDA persona.",
"Desconfía de opciones que repiten palabras o sonidos del audio. La correcta suele decir lo mismo con otras palabras.",
"Lee las 4 opciones mientras habla el narrador de la pregunta anterior. Así anticipas el tema.",
"Contesta en pocos segundos y pasa a leer las siguientes opciones. No te quedes pensando en la anterior."];
const A=[
[/acuerdo/i,"Acuerdo","Expresiones fijas de acuerdo: You can say that again, Tell me about it, I'll say, So do I, Neither do I."],
[/sorpresa|duda/i,"Sorpresa o duda","El tono es la pista: repetir una palabra como pregunta = sorpresa. Are you sure? / Really? = duda."],
[/idiom|expresi/i,"Expresiones idiomáticas","El sentido NO es literal. Si una opción interpreta el idiom palabra por palabra, es la trampa."],
[/sugerencia|consejo|petici|ofrecimiento/i,"Función del mensaje","Identifica qué hace la frase: Why don't you / How about / You'd better = sugerencia; Could you / Would you mind = petición; Let me / Shall I = ofrecimiento."],
[/rechazo/i,"Rechazo amable","Nadie dice 'no' directo. 'I wish I could', 'I'd rather not', 'I'd love to, but...' = no. Busca la opción que dice que NO lo hará."],
[/wish|condicional|irreal|otherwise/i,"Situaciones irreales","wish e if + pasado dicen lo contrario de la realidad. Invierte: 'If I had known' = no lo sabía. 'I wish I had time' = no tiene tiempo."],
[/negativ|not until/i,"Negativos","Dos negativos = positivo (not unusual = normal). hardly, barely, scarcely = casi no. Not until = solo después de."],
[/contraste/i,"Contraste","Lo importante viene después de but, however o actually. Ignora lo que va antes."],
[/./,"Inferencia","Pregúntate: ¿qué quiere decir realmente? La respuesta casi nunca es sí o no directo; se deduce del contexto."]];

const BC_GEN=[
"Antes del audio, lee rápido las opciones: te dicen de qué tratará y qué escuchar.",
"Las preguntas siguen el orden del audio. En el ITP no se permite tomar notas: concéntrate en lo que se repite o se enfatiza.",
"Lo que el hablante subraya (It's important, Remember, Actually, In fact) casi siempre se pregunta."];
const BC=[
[/tema|idea principal|problema/i,"Tema o problema principal","Está en las primeras 1 o 2 oraciones. Descarta opciones que son detalles verdaderos pero mencionados solo una vez."],
[/qu[eé] har/i,"Qué hará después","La respuesta está en las últimas líneas: I think I'll, I'm going to, Let's. Escucha el final con más atención."],
[/prop[oó]sito/i,"Propósito","Quién habla, dónde y por qué se dice al principio (a tour, an advisor, a professor). Úsalo para deducir el propósito."],
[/causa|efecto|cambio/i,"Causa, efecto y cambio","Escucha because, so, that's why, as a result. En preguntas de cambio compara el antes y el después."],
[/vocabulario/i,"Vocabulario en contexto","El hablante explica el término justo después: which means, is called, in other words."],
[/./,"Detalle","La correcta parafrasea el audio. Si una opción mezcla dos datos reales (un lugar con la fecha de otro), es trampa."]];

const pick=(list,t)=>list.find(([re])=>re.test(t));
const SW={
S:["Structure",["Antes de mirar las opciones, encuentra el **sujeto** y el **verbo principal** de la oración. La mayoría de las respuestas se decide con esto.",
"Si ya hay sujeto y verbo, lo que falta NO puede llevar otro verbo conjugado (piensa en -ing, participio, sustantivo o una cláusula con which/who).",
"Si falta el verbo, busca uno conjugado que concuerde con el sujeto. Si falta el sujeto, busca solo un sustantivo.",
"Revisa palabras pareja: both/and, either/or, not only/but also, so/that, the more/the more.",
"Cuidado con las opciones largas con palabras de más (it, that, there): casi siempre son incorrectas."]],
W:["Written Expression",["Encuentra el sujeto y el verbo principal y revisa que concuerden (singular/plural, tiempo verbal).",
"Revisa las cuatro partes subrayadas una por una con preguntas fijas: ¿forma correcta? (sustantivo, adjetivo, adverbio), ¿singular o plural?, ¿preposición correcta?",
"Las partes no subrayadas siempre están bien: úsalas como pistas (palabras de tiempo como yesterday, since, last).",
"Errores más comunes en el ITP: concordancia, forma de la palabra, paralelismo en listas, verbo después de modal o auxiliar, y palabras duplicadas.",
"Si no encuentras el error en 30 segundos, elige la sospechosa y sigue."]]};
return function(q){
  if(SW[q.sec])return {t:SW[q.sec][0],s:SW[q.sec][1]};
  if(q.sec==="R"){const [,t,s]=pick(R,q.topic);return {t,s}}
  if(q.sec!=="L")return null;
  if(q.part==="Part A"){const [,t,s]=pick(A,q.topic);return {t:"Part A: "+t,s:[s,...A_GEN]}}
  const [,t,s]=pick(BC,q.topic);return {t:q.part+": "+t,s:[s,...BC_GEN]};
};
})();

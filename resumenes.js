/* Lecturas de cada taller, elaboradas a partir de la transcripción de la sesión.
   Una sola fuente: la usan la página del taller (index.html) y el generador del PDF (tools/lectura-pdf.js).
   Texto: **negrita**. Tipos de elemento: p, h (subtítulo), ul/ol (items:[{b,x}]), caja (t,x,v:"azul"|"crema"), tabla (cols, filas). */
(function(){
function e(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];});}
function t(s){return e(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");}
function items(a){return a.map(function(i){return "<li>"+(i.b?"<b>"+e(i.b)+"</b> ":"")+t(i.x)+"</li>";}).join("");}
function el(x){
  if(x.tipo==="p") return "<p>"+t(x.x)+"</p>";
  if(x.tipo==="h") return '<h4 class="lc-h">'+e(x.x)+"</h4>";
  if(x.tipo==="ul") return '<ul class="lc-ul">'+items(x.items)+"</ul>";
  if(x.tipo==="ol") return '<ol class="lc-ol">'+items(x.items)+"</ol>";
  if(x.tipo==="caja") return '<div class="lc-caja '+(x.v||"azul")+'"><p><b>'+e(x.t)+"</b> "+t(x.x)+"</p></div>";
  if(x.tipo==="tabla") return '<div class="lc-tabla"><table><thead><tr>'+x.cols.map(function(c){return "<th>"+e(c)+"</th>";}).join("")+"</tr></thead><tbody>"+x.filas.map(function(f){return "<tr>"+f.map(function(c,i){return (i===0?'<td class="k">':"<td>")+t(c)+"</td>";}).join("")+"</tr>";}).join("")+"</tbody></table></div>";
  return "";
}
window.lecturaHTML=function(R){
  return '<div class="lc">'+R.secciones.map(function(s){
    var cls=s.estilo==="tareas"?" lc-tareas":(s.estilo==="pensar"?" lc-pensar":(s.estilo==="nota"?" lc-nota":""));
    var tit=s.t?'<h3 class="lc-t'+(s.n?"":" sin")+'">'+(s.n?'<span class="lc-n">'+s.n+"</span>":"")+e(s.t)+"</h3>":"";
    return '<section class="lc-s'+cls+'">'+tit+s.c.map(el).join("")+"</section>";
  }).join("")+"</div>";
};
window.RESUMENES={};
window.RESUMENES[1]={
 sesion:1, programa:"Diseña tu 2027", titulo:"Sesión 1", subtitulo:"Foco: dónde estoy al cerrar 2026",
 bajada:"Mirar el año desde el reconocimiento y no desde el castigo, antes de proyectar el siguiente",
 etiqueta:"Lectura para repasar y reforzar lo trabajado en la sesión",
 fecha:"Sábado 12 de diciembre de 2026", pdf:"assets/lectura-sesion-1.pdf",
 secciones:[
  {t:"Mirar el año antes de proyectar el siguiente", c:[
   {tipo:"p",x:"Esta primera sesión abrió un programa de cuatro encuentros para revisar, reflexionar y planificar el 2027. No lo hacemos con prisa ni con listas de propósitos: lo hacemos sesión a sesión, con ejercicios entre una clase y otra. Hoy el foco estuvo en **dónde estamos**, es decir, en qué nos pasó este año y con qué emoción llegamos a su cierre."},
   {tipo:"caja",v:"crema",t:"Una idea para recordarlo.",x:"Muchas personas cierran el año con el látigo, enumerando lo que no hicieron, y abren el siguiente desde la deuda. Aquí proponemos lo contrario: partir de la gratitud y de lo que sí logramos, y desde ahí revisar con honestidad lo que no nos dejó satisfechas o satisfechos."},
   {tipo:"p",x:"No se trata de ignorar lo difícil ni de quedarse solo con lo bueno. Se trata de que lo que nos estresó o nos preocupó no nuble todo lo demás, y de empezar el año alineadas y alineados con lo que de verdad importa."}
  ]},
  {n:1,t:"Tu 2026 en una frase y en fotos",c:[
   {tipo:"p",x:"Empezamos con una pregunta: **¿cómo describirías tu 2026 en una frase?** Lo primero que te vino a la mente es lo que tienes más presente hoy, y por eso sirve como punto de partida. En el grupo aparecieron frases como «cambio y movimiento», «lleno de sorpresas» o «muy lento al principio, muy rápido al final». Todas valen: lo importante es la emoción con la que te conectas ahora."},
   {tipo:"p",x:"Después recorrimos la galería de fotos del teléfono, de enero de 2026 hacia atrás, con tres preguntas:"},
   {tipo:"ul",items:[{b:"¿Qué tipo de fotos se repiten?",x:"Comida, amistades, entrenamiento, paisajes, trabajo: lo que se repite dice dónde ha estado tu atención."},{b:"¿Qué había olvidado haber vivido?",x:"Muchas personas encontraron momentos que creían de otro año."},{b:"¿Qué es valioso para mí y no aparece?",x:"A veces el teléfono se vuelve un espacio laboral y lo personal queda fuera del registro."}]}
  ]},
  {n:2,t:"Cómo funciona tu memoria",c:[
   {tipo:"p",x:"El ejercicio de las fotos muestra algo importante: no recordamos todo a la vez, y lo que recordamos depende de nuestro estado actual. Tres ideas ayudan a entenderlo."},
   {tipo:"tabla",cols:["Idea","Qué significa","Qué me ayuda a ver"],filas:[
    ["Atención selectiva","Vemos lo que estamos buscando. Es como esperar un carro blanco y de pronto ver carros blancos por todas partes.","Si estoy pasando un momento difícil, lo difícil se roba la atención y parece que todo el año fue así."],
    ["Memoria autobiográfica","No grabamos como una cámara: somos escritores de nuestra memoria y decidimos qué se registra y con cuánto detalle.","Estoy escribiendo mi propia historia cada vez que la recuerdo, y puedo revisar cómo la escribo."],
    ["Emoción y contexto","Lo que más impacto emocional tuvo, sobre todo lo difícil, vuelve con más facilidad.","Cuando la rutina no se registra, el tiempo parece pasar muy rápido y el año se resume en unos pocos picos."]]},
   {tipo:"h",x:"Una práctica sencilla para registrar el día a día"},
   {tipo:"p",x:"No hace falta una hora de meditación. Bastan **cinco minutos al final del día** para cerrar los ojos y repasar lo vivido: ¿cómo estuvo mi día?, ¿qué hice bien y merece una palmadita?, ¿qué haría distinto si se repitiera, no para castigarme sino para aprender? y ¿qué quiero para mañana? También vale la pena volver a saborear momentos bonitos, como una conversación o una frase que me gustó."},
   {tipo:"h",x:"Por qué escribir y no solo pensar"},
   {tipo:"ul",items:[{b:"Focaliza la atención.",x:"Cuando solo pensamos, divagamos."},{b:"Es un acto de conciencia.",x:"Escribir activa varias áreas del cerebro y ayuda a anclar lo emocional."},{b:"Nos obliga a pensar más despacio,",x:"y eso nos hace más reflexivas y reflexivos."},{b:"Deja constancia.",x:"En enero, con las notas de hoy a mano, será más fácil ver qué cambió."}]}
  ]},
  {n:3,t:"El balance del año en tres preguntas",c:[
   {tipo:"p",x:"Antes de pensar en el 2027 hicimos un balance, desde la gratitud, con estas preguntas:"},
   {tipo:"ol",items:[{b:"¿Qué logré este año y agradezco?",x:"Cualquier cosa que te haga sentir orgullo cuenta, desde un título hasta una conversación pendiente que por fin tuviste. No minimices tus logros."},{b:"¿Qué afronté y aprendí?",x:"Hay cosas que no vemos como victorias y que son grandes aprendizajes."},{b:"¿Qué decisiones valoro haber tomado, y cuáles no me he atrevido a tomar?",x:"Anota estas últimas: las necesitaremos en la próxima sesión, cuando trabajemos los miedos."}]},
   {tipo:"caja",v:"azul",t:"Ejemplo de clase.",x:"Hace un año la facilitadora empezó a hacer improvisación teatral, y en julio tuvo su primera muestra. Salió llorando: estaba tan pendiente de hacerlo bien que no lo disfrutó. Pero afrontó algo y aprendió algo, y desde que retomó las clases en octubre las vive desde el disfrute y no desde lo que piensen los demás. Lo que no se ve como victoria hoy puede ser el mayor aprendizaje."},
   {tipo:"p",x:"Por eso conviene **dejar de medir la vida en victorias y fracasos**: cualquier situación, incluso una relación que terminó, puede convertirse en una victoria personal si preguntamos qué nos deja y qué aprendimos."}
  ]},
  {n:4,t:"Lo que está en mi control",c:[
   {tipo:"h",x:"Del «¿y si...?» a «¿qué puedo hacer hoy?»"},
   {tipo:"p",x:"Cuando revisamos el año, lo que nos preocupa aparece con fuerza, y con él el «¿y si pasa esto?». Esa pregunta nos desconecta del presente y nos inquieta antes de que podamos hacer nada. La alternativa es preguntarnos **qué podemos hacer hoy con las herramientas y las posibilidades que tenemos**. Si nos preocupa la salud de alguien cercano: mantener sus controles al día, acompañar el tratamiento y disfrutar el tiempo juntas o juntos. Soltar el resto cada vez que vuelva el pensamiento, porque lo único que está en nuestro espacio de control es lo que hacemos ahora."},
   {tipo:"h",x:"Los límites protegen algo importante"},
   {tipo:"p",x:"Poner un límite no es ser inflexible: es proteger algo que valoro, como mi bienestar, mi salud mental, mi tiempo en familia o mi integridad. Cuando tengo claro qué protege, decir «no» a algo es decir «sí» a eso que cuido. Conviene distinguir entre **preferencias**, donde puedo flexibilizar, y **límites**, donde necesito ser firme. Cuando alguien pasa mis límites, a veces es porque yo se lo permito: por ser excesivamente complaciente o por priorizar siempre las necesidades de los demás. Lo retomaremos al construir el plan de acción, porque sin límites las metas difícilmente se cumplen."},
   {tipo:"h",x:"Reconocerte sin esperar el reconocimiento ajeno"},
   {tipo:"p",x:"Aprende a reconocer tus propios logros, aunque otras personas no los digan. Y cuando alguien opine sobre ti, hazte un filtro: ¿qué de lo que me dice me sirve para aprender?, y lo que no aporta, déjalo ir."}
  ]},
  {n:5,t:"Tus fortalezas son la palanca de tus metas",c:[
   {tipo:"p",x:"Muchas metas de comienzo de año no se cumplen porque están conectadas con factores externos: lo que otros esperan, lo que «debería» hacer según mi edad o mi trabajo. Vamos a conectar tus metas con **tu propósito** y a apoyarlas en **tus fortalezas**."},
   {tipo:"p",x:"Las fortalezas importan sobre todo cuando dudas, que es donde solemos abandonar. No tienes que ser buena o bueno en todo: puedes apoyarte en lo que sí tienes para sostenerte en lo que te cuesta."},
   {tipo:"caja",v:"azul",t:"Ejemplo de clase.",x:"La facilitadora cuenta que es muy mala jugando pádel. Si se quedara en «soy torpe, no sé leer la pelota», habría abandonado a las dos semanas. Pero reconoce la perseverancia entre sus fortalezas, y eso le permite decirse: estoy en un proceso de aprendizaje, hoy no soy buena, pero si sigo voy mejorando."},
   {tipo:"h",x:"El ejercicio: tu inventario de fortalezas"},
   {tipo:"ol",items:[{b:"Escribe hasta ocho fortalezas",x:"(mínimo tres): creatividad, empatía, escucha, lo que quieras."},{b:"Elige las tres",x:"que consideras más importantes."},{b:"Explica por qué",x:"es una fortaleza. Por ejemplo: «creatividad, porque busco soluciones alternativas a cosas que parecen muros»."},{b:"Pregúntate desde dónde la identificas:",x:"si la reconoces tú o porque otras personas te lo dicen."}]}
  ]},
  {n:6,t:"La ventana de Johari",c:[
   {tipo:"p",x:"Es un ejercicio para **vernos desde distintas perspectivas**, cruzando lo que yo veo en mí con lo que ven las personas que me conocen. Tiene cuatro áreas."},
   {tipo:"tabla",cols:["Área","Qué significa","Qué me ayuda a ver"],filas:[
    ["Abierta","Lo que yo veo en mí y los demás también ven.","Probablemente son mis mayores fortalezas."],
    ["Ciega","Lo que otras personas ven en mí y yo no había reconocido.","Fortalezas que no sabía que tenía; basta preguntar para descubrirlas."],
    ["Oculta","Lo que yo veo en mí y los demás aún no ven.","Pueden ser regalos que todavía no estoy compartiendo."],
    ["Desconocida","Lo que ni yo ni los demás conocemos todavía.","Fortalezas potenciales y cosas que me gustaría probar y no he probado."]]},
   {tipo:"caja",v:"crema",t:"Una imagen para recordarlo.",x:"Si veo en mí la creatividad y nadie a mi alrededor me ve como una persona creativa, la pregunta no es «entonces no lo soy», sino **qué estoy mostrando y qué estoy callando**. A lo mejor resuelvo mis problemas en privado, por miedo, y los demás no se enteran."},
   {tipo:"h",x:"Cómo trabajar el área desconocida"},
   {tipo:"p",x:"Esta área se reduce atreviéndonos a explorar: algo que me gustaría probar sin saber si soy buena o bueno, como pintar o bailar, y que no he probado. Quien se anima, por ejemplo, a hacer un solo en el coro y le va bien, convierte esa área en una fortaleza abierta, porque ahora la ven ella y los demás. Al final del ejercicio en la plataforma hay dos preguntas para pensar en eso."},
   {tipo:"h",x:"La mirada de otras personas"},
   {tipo:"p",x:"Pide a **por lo menos tres personas de confianza** que te digan qué fortalezas ven en ti y por qué: tu pareja, una amistad, tus hijos, tu mamá. Mándales el mensaje cuanto antes, para que no se te olvide. Y haz también el gesto contrario: dile a alguien qué valoras de él o ella. Damos por sentados el cariño y el reconocimiento, y dedicamos poco espacio a decírnoslos."}
  ]},
  {n:7,t:"La rueda de la vida",c:[
   {tipo:"p",x:"La rueda explora distintas dimensiones de tu vida y te devuelve una interpretación que usaremos como base de la próxima sesión. Es un ejercicio de autodescubrimiento: puede mostrarte cosas que no esperabas o que incomodan, y eso es útil, porque puede revelar un área que no estabas mirando."},
   {tipo:"ul",items:[{b:"El puntaje no es lo importante;",x:"lo importante es cómo lo interpretas."},{b:"No es posible tener toda la rueda en 100.",x:"Un puntaje bajo en algo que hoy no te importa puede estar bien: alguien puede sacar un 20 en lo social y ser feliz con dos amistades."},{b:"Lo que conviene mirar son tus prioridades.",x:"Si tu salud es una prioridad y sale bajísima, ahí hay algo que atender."}]}
  ]},
  {t:"Tus tareas para antes de la próxima sesión",estilo:"tareas",c:[
   {tipo:"ol",items:[
    {b:"Completar tu rueda de la vida",x:"en la plataforma de la academia. Es la base de lo que trabajaremos en la sesión 2."},
    {b:"Completar tu ventana de Johari",x:"en la plataforma. Escribe tus fortalezas, elige las tres principales, explica por qué lo son y suma la mirada de al menos tres personas de confianza. Puedes completarla en línea y descargarla en PDF."},
    {b:"Guardar tus notas de la sesión:",x:"tu frase del 2026, el balance de tres preguntas y las decisiones que aún no te has atrevido a tomar."}]},
   {tipo:"p",x:"**Próxima sesión: sábado 19 de diciembre, a la misma hora.** Trabajaremos los miedos y empezaremos a estructurar las metas y el propósito. Si algo no te funciona al ingresar a la plataforma, escríbeme por WhatsApp."}
  ]},
  {t:"Para seguir pensando",estilo:"pensar",c:[
   {tipo:"ul",items:[{x:"¿Qué logré este año que todavía no me he reconocido?"},{x:"¿Qué decisión llevo tiempo sin atreverme a tomar, y qué miedo hay detrás?"},{x:"¿Qué límite necesito poner, y qué estoy protegiendo con él?"},{x:"¿Qué fortaleza mía no estoy mostrando a las personas que me rodean?"}]}
  ]},
  {estilo:"nota",c:[
   {tipo:"p",x:"**Nota de rigor.** Esta lectura resume lo trabajado en la sesión del 12 de diciembre a partir de la transcripción de la clase; las ideas son de la facilitadora y de las personas participantes. Los ejemplos marcados como de clase son anécdotas pedagógicas. Las ideas sobre atención selectiva y memoria autobiográfica se presentaron de forma divulgativa. La ventana de Johari es un modelo propuesto por Joseph Luft y Harrington Ingham en 1955 y se usa como ejercicio de autoconocimiento, no como prueba psicológica."}
  ]}
 ]
};
window.GRABACIONES={1:"https://youtube.com/live/MlOtaYT8hEE?feature=share"};
})();

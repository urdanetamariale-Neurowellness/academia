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
window.RESUMENES[2]={
 sesion:2, programa:"Diseña tu 2027", titulo:"Sesión 2", subtitulo:"Mis deseos, mis posibilidades",
 bajada:"Mirar el arrepentimiento desde la responsabilidad, elegir qué quieres trabajar y revisar las creencias que te frenan",
 etiqueta:"Lectura para repasar y reforzar lo trabajado en la sesión",
 fecha:"Sábado 19 de diciembre de 2026", pdf:"assets/lectura-sesion-2.pdf", ilus:"ilus-miedos.jpg",
 secciones:[
  {t:"De dónde partimos", c:[
   {tipo:"p",x:"En la primera sesión miramos el año desde la gratitud y las fortalezas. Hoy dimos un paso más: pasamos de **lo que fue** a **lo que quiero**. Antes de fijar metas, que trabajaremos en la próxima sesión desde la responsabilidad, conviene aclarar qué quiero, por qué lo quiero y qué creencias y miedos pueden estar frenándome."},
   {tipo:"caja",v:"crema",t:"Una idea para recordarlo.",x:"Muchas metas no se cumplen porque no conectan con mi realidad de hoy, porque responden a lo que otras personas quieren o porque hay creencias y miedos que no hemos mirado. Hoy empezamos por ahí."},
   {tipo:"p",x:"Esta sesión usa dos insumos de la anterior: tu **ventana de Johari** y tu **rueda de la vida**. Si todavía no los has hecho, complétalos después de la clase: ahí verás para qué sirven."}
  ]},
  {n:1,t:"El arrepentimiento, visto desde la responsabilidad",c:[
   {tipo:"p",x:"Solemos mirar el arrepentimiento desde dos lugares que no ayudan:"},
   {tipo:"ul",items:[{b:"Desde la culpa.",x:"Me quedo estacionada en lo que no hice bien y me lo atribuyo como si fuera una cualidad mía («no sirvo para esto»)."},{b:"Desde la evasión.",x:"«No me arrepiento de nada, pasé la página». Si no me detengo a pensarlo, es probable que vuelva a tropezar con la misma piedra."}]},
   {tipo:"p",x:"Hay un punto medio: **mirarlo desde la responsabilidad**. Todas las emociones están ahí por una razón, y el arrepentimiento también. Es una señal: algo que hice o dejé de hacer no está alineado con mis valores o con lo que deseo. No es una conciencia castigadora, sino una oportunidad de aprender para que no se repita."},
   {tipo:"caja",v:"azul",t:"Ejemplo de clase.",x:"La facilitadora cuenta que en julio tuvo una muestra de improvisación teatral que no disfrutó, porque estaba pendiente de hacerlo bien. En lugar de castigarse, analizó qué estaba en su control: no el resultado, sino cómo se conecta con lo que hace. En la siguiente muestra se puso un objetivo distinto, jugar y disfrutar, y salió feliz y reconectada."},
   {tipo:"h",x:"Tres preguntas para revisar tu año"},
   {tipo:"ol",items:[{b:"¿Qué me habría gustado hacer o vivir de otra manera este año?",x:"Elige cosas que dependan de ti, no de que los demás cambien."},{b:"¿Por qué esto me importa?",x:"Detrás del arrepentimiento hay un valor o una necesidad."},{b:"¿Qué haría distinto para que no se repita?",x:"Sin buscar culpables fuera ni dentro."}]},
   {tipo:"p",x:"Una técnica útil es **preguntarte «¿por qué?» tres a cinco veces**. Si no llegas al interés de fondo, trabajarás sobre síntomas y no sobre lo que de verdad te importa."},
   {tipo:"caja",v:"crema",t:"Si una meta se repite cada año,",x:"no basta con volver a anotarla: pregúntate por qué no la has cumplido. Entender las razones es lo que te permite cambiar la estrategia."}
  ]},
  {n:2,t:"Tu rueda de la vida es un mapa",c:[
   {tipo:"p",x:"La rueda no es una sentencia: **es un mapa que te muestra dónde estás hoy**. Lo que haces con él depende de ti."},
   {tipo:"ul",items:[{b:"No tienes que tener todo en 100.",x:"Sería inviable."},{b:"Un área baja no siempre es un problema.",x:"Puede estar baja y que te sientas bien así; por ejemplo, tras un año de mucha vida social, quizá prefieras más tiempo para ti."},{b:"Trabaja un área cuando su resultado se vincule con una aspiración o una necesidad que sientes sin resolver.",x:""},{b:"Distingue lo que depende de ti de lo que no.",x:"Si un área baja por una circunstancia que no controlas, pregúntate cómo darle la vuelta dentro de tus posibilidades; por ejemplo, usar la tecnología para estar más cerca de la familia que vive lejos."}]},
   {tipo:"h",x:"Elige dónde trabajar y sé específica"},
   {tipo:"p",x:"Combina lo que te dijo la rueda con lo que acabas de ver en tu arrepentimiento, y elige las áreas que quieres priorizar para redactar tus metas. Así tus metas se conectarán con tu propósito y no con lo que está de moda, lo que le gustaría a tu mamá o lo que te pide tu jefe o jefa."},
   {tipo:"p",x:"Cuanto más específica, mejor. No te quedes en «dinero»: ¿en qué sentido?, ¿cómo estoy gastando, ahorrando o invirtiendo?, ¿qué quiero cambiar y qué quiero mantener?"}
  ]},
  {n:3,t:"Las creencias: las gafas con las que miras",c:[
   {tipo:"p",x:"Tus creencias son como unas **gafas**: los filtros desde los que ves la realidad. Las situaciones suelen ser neutras; lo que las vuelve buenas o malas es la interpretación que hacemos, y esa interpretación depende de nuestras creencias. Aquí no hablamos de religión, sino de pensamientos muy profundos y arraigados."},
   {tipo:"p",x:"Lo que creo condiciona lo que hago, lo que hago produce unos resultados, y esos resultados muchas veces **refuerzan la creencia**. Como muchas situaciones no dependen de nosotras, el lugar donde podemos intervenir es la interpretación."},
   {tipo:"caja",v:"azul",t:"Ejemplo de clase.",x:"Si creo que no soy buena para bailar y una noche no me sacan a bailar, me digo «ves, no sirves para esto». Siento frustración, la próxima vez no voy, y termino diciendo que ni siquiera me gusta bailar. La creencia se convirtió en conducta y la conducta la confirmó."},
   {tipo:"h",x:"Las creencias no se inventan"},
   {tipo:"p",x:"Casi siempre tienen una parte de verdad y un origen: la experiencia propia, lo que vimos o escuchamos, o lo que nos dijeron personas que nos querían y quisieron protegernos. Por eso son tan poderosas. Pueden ser **limitantes** (sobre mí, sobre los demás o sobre mi entorno) o **empoderadoras**."}
  ]},
  {n:4,t:"De creencia limitante a creencia empoderadora, en tres pasos",c:[
   {tipo:"ol",items:[{b:"Identifica la creencia.",x:"Piensa en lo que quieres lograr y en lo que llevas años queriendo hacer sin conseguirlo: ¿qué te dices a ti misma cuando lo vas a hacer? («no tengo disciplina», «no soy capaz», «yo soy así»)."},{b:"Busca su origen.",x:"¿De dónde viene? ¿Qué viviste, viste o escuchaste que la alimentó?"},{b:"Reformúlala.",x:"Dale la vuelta para convertirla en una creencia que te abra puertas."}]},
   {tipo:"caja",v:"crema",t:"Reformular no es negar.",x:"La nueva frase no es una afirmación positiva porque sí. Debe tener **base en la realidad** y darle un contrapeso a la creencia limitante."},
   {tipo:"tabla",cols:["Creencia limitante","Qué hay de verdad","Una forma de reformularla"],filas:[
    ["«Soy torpe para el deporte»","Nunca he practicado deportes; si no he desarrollado una habilidad, hoy no la tengo.","«Estoy en un proceso de aprendizaje; si me expongo, practico y entreno, mejoro.»"],
    ["«Si no estoy delgada, nadie me va a querer»","Viene de mensajes recibidos que se fueron arraigando con el tiempo.","«Soy digna de ser querida. Quiero cuidar mi cuerpo para vivir con salud y bienestar.»"],
    ["«Si me presionan, no funciono»","Bajo presión puede producirse un cortocircuito.","«Hago las cosas porque quiero, no porque debo; me conecto con por qué son importantes para mí.»"]]},
   {tipo:"p",x:"Observa el cambio de fondo: pasar del «tengo que» al «quiero», y de la obligación al sentido. Una meta que nace de la culpa («tengo que adelgazar porque si no no me van a querer») genera miedo y frustración y no deja margen para ajustarla. Conectada con la salud y el bienestar, la meta cambia de sentido."},
   {tipo:"h",x:"Analizar sin quedarte en el látigo"},
   {tipo:"p",x:"Cuando algo sale mal, vale la pena detenerse a analizarlo si es importante, para aprender de ello; y si no lo es, tomar el aprendizaje y seguir. Lo que no ayuda es quedarse en la culpa. Como mencionó una participante, cada error puede ser una oportunidad: de un recorte mal hecho puede salir otra forma."},
   {tipo:"h",x:"Una creencia puede contaminar otras áreas"},
   {tipo:"p",x:"Lo que creo de mí en una zona de mi vida puede trasladarse a otra. Si te sientes baja ante una tarea concreta, revisa si es por esa tarea o si hay otro aspecto de tu vida que te está contaminando. Lo mismo ocurre al revés: lo que sale bien también suma en otras áreas."},
   {tipo:"caja",v:"azul",t:"Ejemplo de clase.",x:"Tras la muestra de improvisación que no salió bien, la facilitadora llegó al día siguiente a un torneo de pádel sin ganas de jugar: el miedo de la noche anterior ya se estaba metiendo en otro ámbito. En diciembre le pasó lo contrario: llegó con euforia, tras una muestra que disfrutó, y se sentía poderosa."}
  ]},
  {n:5,t:"Entrenar para caerte",c:[
   {tipo:"p",x:"La facilitadora comparó el trabajo con los miedos con una clase de patinaje: la primera clase fue aprender a caerse. Si entrenas la caída en un lugar seguro, automatizas la reacción para cuando pierdas el equilibrio de verdad."},
   {tipo:"p",x:"Aplicado a tu vida: **reconoce dónde están tus miedos y lo que te cuesta, y entrena en situaciones seguras** para saber cómo reaccionar cuando llegue el momento difícil. Parte de ello es aprender a tolerar la frustración y el error."}
  ]},
  {n:6,t:"Tus fortalezas, la palanca",c:[
   {tipo:"p",x:"Aquí conectamos con la sesión anterior. Para las áreas que quieres trabajar, pregúntate: **¿qué fortalezas mías me pueden ayudar a alcanzar esa meta?** Así tus fortalezas se vuelven una palanca en los aspectos donde te sientes más débil."},
   {tipo:"ul",items:[{b:"Si quiero cambiar «soy torpe»,",x:"puedo apoyarme en que soy perseverante y luchadora."},{b:"Si quiero priorizar mi entrenamiento,",x:"puedo apoyarme en que tengo un horario flexible y la capacidad de defender lo que quiero, y decir «hoy no puedo, pero mañana sí» con una sonrisa y sin dar largas explicaciones."}]}
  ]},
  {t:"Tus tareas para antes de la próxima sesión",estilo:"tareas",c:[
   {tipo:"ol",items:[
    {b:"Revisar tus creencias y tus miedos",x:"en la plataforma de la academia, con la lectura y el paso a paso que encontrarás: identifica una creencia limitante, revisa qué miedos la mantienen y cuestiónalos."},
    {b:"Escribir tu lista de deseos para 2027.",x:"Es momento de soñar: escribe en grande, sin preguntarte todavía si es viable. Esa lista es el insumo de la próxima sesión."}]},
   {tipo:"p",x:"**Próxima sesión: martes 12 de enero, 6:30 p. m. (hora de Colombia).** Transformaremos tus deseos en metas. Si eres consciente de tus obstáculos, puedes prepararte para ellos: si sabes que siempre te dices que no tienes tiempo o presupuesto, ya no te sorprenderá encontrarlo en el camino, y podrás pensar otra estrategia. Si tienes dudas, escríbeme en el grupo."}
  ]},
  {t:"Para seguir pensando",estilo:"pensar",c:[
   {tipo:"ul",items:[{x:"¿De qué me arrepiento de este año, y qué valor o necesidad hay detrás?"},{x:"¿Qué meta llevo años anotando sin cumplir, y qué me estoy diciendo cuando llega el momento de hacerla?"},{x:"¿De dónde viene esa creencia, y qué parte de ella es cierta?"},{x:"¿Cómo puedo reformularla sin negarla?"},{x:"¿Qué fortaleza mía puedo usar como palanca?"}]}
  ]},
  {estilo:"nota",c:[
   {tipo:"p",x:"**Nota de rigor.** Esta lectura resume lo trabajado en la sesión del 19 de diciembre a partir de la transcripción de la clase. Los ejemplos marcados como de clase son anécdotas de la facilitadora; los de las personas participantes no se incluyen por privacidad."}
  ]}
 ]
};
window.GRABACIONES={1:"https://youtube.com/live/MlOtaYT8hEE?feature=share",2:"https://youtu.be/lYtw2EAmxXg"};
})();

// Genera la versión en inglés (/en/) a partir de los archivos en español.
// Si cambiás un texto en español, actualizá su par acá: el build avisa cuál falta.
import fs from 'node:fs';

const html = [
  // Cabecera
  ['<html lang="es-AR">', '<html lang="en">'],
  ['<link rel="canonical" href="https://jmvarela.dev/" />', '<link rel="canonical" href="https://jmvarela.dev/en/" />'],
  ['property="og:url" content="https://jmvarela.dev/"', 'property="og:url" content="https://jmvarela.dev/en/"'],
  ['content="es_AR"', 'content="en_US"'],
  ['Juan Manuel Varela | Páginas web, automatización, software e IA para empresas', 'Juan Manuel Varela | Websites, automation, software and AI for business'],
  ['Páginas web, tableros, agentes de IA, automatizaciones y sistemas a medida para empresas. Probá las demos en la página y contame qué necesitás.', 'Websites, dashboards, AI agents, automations and custom software for business. Try the live demos and tell me what you need.'],
  ['Juan Manuel Varela, profesional independiente, páginas web, tableros, automatización de procesos, software para empresas, inteligencia artificial, créditos y cobranzas, Python', 'Juan Manuel Varela, freelance developer, websites, dashboards, business process automation, custom software, AI for business, Python'],
  ['Juan Manuel Varela, automatización, software e inteligencia artificial para empresas', 'Juan Manuel Varela, automation, software and artificial intelligence for business'],
  ['"url": "https://jmvarela.dev/",\n      "name": "Juan Manuel Varela",\n      "inLanguage": "es-AR"', '"url": "https://jmvarela.dev/en/",\n      "name": "Juan Manuel Varela",\n      "inLanguage": "en"'],
  ['Profesional independiente en automatización de procesos, software empresarial e inteligencia artificial', 'Independent professional in process automation, business software and artificial intelligence'],
  ['Automatiza procesos administrativos, desarrolla aplicaciones a medida e integra inteligencia artificial en la operación. Más de una década de experiencia en créditos, cobranzas y procesos.', 'Automates business processes, builds custom applications and brings artificial intelligence into daily operations. Over a decade of experience in business processes.'],
  ['"name": "Servicios"', '"name": "Services"'],
  ['Diseño y desarrollo de páginas web', 'Website design and development'],
  ['Tableros y análisis de datos', 'Dashboards and data analysis'],
  ['Automatización de procesos empresariales', 'Business process automation'],
  ['Desarrollo de software empresarial', 'Business software development'],
  ['Inteligencia artificial aplicada a negocios', 'Applied AI for business'],
  ['Gestión de créditos y cobranzas', 'Credit and collections management'],
  ['"Conciliaciones bancarias"', '"Bank reconciliation"'],
  ['Intranet de RRHH', 'HR intranets'],
  // Navegación
  ['Ir al contenido', 'Skip to content'],
  ['href="#inicio" aria-label="JMV, inicio"', 'href="#inicio" aria-label="JMV, home"'],
  ['aria-label="Principal"><a href="#webs">Webs</a><a href="#tableros">Tableros</a><a href="#datos">Datos</a><a href="#ia">IA</a><a href="#automatizacion">Automatización</a><a href="#apps">Apps</a><a href="#proyectos">Proyectos</a><a class="cta" href="#contacto">Contacto</a>', 'aria-label="Main"><a href="#webs">Websites</a><a href="#tableros">Dashboards</a><a href="#datos">Data</a><a href="#ia">AI</a><a href="#automatizacion">Automation</a><a href="#apps">Apps</a><a href="#proyectos">Projects</a><a class="cta" href="#contacto">Contact</a>'],
  ['aria-label="Idioma"', 'aria-label="Language"'],
  ['aria-label="ES, español" aria-current="true"', 'aria-label="ES, español"'],
  ['aria-label="EN, English"', 'aria-label="EN, English" aria-current="true"'],
  ['aria-controls="menu" aria-label="Menú"', 'aria-controls="menu" aria-label="Menu"'],
  ['id="menu" aria-label="Menú"><a href="#webs">Páginas web</a><a href="#tableros">Tableros</a><a href="#datos">Datos</a><a href="#ia">Inteligencia artificial</a><a href="#automatizacion">Automatización</a><a href="#apps">Apps a medida</a><a href="#proyectos">Proyectos</a><a href="#sobre">Quién soy</a><a href="#contacto">Contacto</a>', 'id="menu" aria-label="Menu"><a href="#webs">Websites</a><a href="#tableros">Dashboards</a><a href="#datos">Data</a><a href="#ia">Artificial intelligence</a><a href="#automatizacion">Automation</a><a href="#apps">Custom apps</a><a href="#proyectos">Projects</a><a href="#sobre">About me</a><a href="#contacto">Contact</a>'],
  // Portada
  ['<span>Tu idea,</span> <span>funcionando.</span>', '<span>Your idea,</span> <span>up and running.</span>'],
  ['Soy Juan Manuel Varela. Hago webs, tableros, automatizaciones y sistemas con IA para empresas que quieren trabajar mejor.', "I'm Juan Manuel Varela. I build websites, dashboards, automations and AI-powered systems for companies that want to work better."],
  ['Probar las demos', 'Try the demos'],
  ['¿Qué necesitás? Elegí y mirá cómo se arma.', 'What do you need? Pick one and watch it take shape.'],
  ['>Una web<', '>A website<'], ['aria-pressed="false">Un tablero<', 'aria-pressed="false">A dashboard<'], ['>Ordenar datos<', '>Clean up data<'], ['aria-pressed="false">Un agente de IA<', 'aria-pressed="false">An AI agent<'], ['>Automatizar<', '>Automate<'], ['aria-pressed="false">Una app<', 'aria-pressed="false">An app<'],
  // Datos
  ['Planillas desordenadas, datos que sirven', 'Messy spreadsheets in, useful data out'],
  ['Cinco archivos, cinco formatos y filas repetidas. Entran así y salen como una sola planilla. Esta no es una simulación: probala con un archivo tuyo.', "Five files, five formats and repeated rows go in. One clean sheet comes out. This one isn't a simulation: try it with a file of your own."],
  ['Ordenar una planilla', 'Clean up a spreadsheet'], ['<h3>Entra así</h3>', '<h3>What goes in</h3>'], ['<h3>Sale así</h3>', '<h3>What comes out</h3>'],
  ['aria-label="Archivos"', 'aria-label="Files"'], ['aria-label="Contenido del archivo"', 'aria-label="File contents"'],
  ['Sacar las filas repetidas', 'Remove repeated rows'], ['type="button">Ordenar</button>', 'type="button">Clean up</button>'], ['Usar mi planilla', 'Use my spreadsheet'], ['Volver al ejemplo', 'Back to the sample'],
  ['CSV o Excel. Tu archivo no sale de tu navegador: no me llega a mí ni a nadie.', "CSV or Excel. Your file never leaves your browser: it doesn't reach me or anyone else."],
  ['Los archivos de ejemplo tienen datos inventados.', 'The sample files contain made-up data.'],
  ['Contame tu idea', 'Tell me your idea'],
  // Webs
  ['Páginas web con carácter', 'Websites with character'],
  ['Sitios, landings y tiendas que se parecen a tu negocio y no a una plantilla. Cambiá de marca y mirá cómo cambia todo.', 'Sites, landing pages and stores that look like your business, not like a template. Switch brands and watch everything change.'],
  ['Ver cuatro estilos', 'See four styles'],
  ['aria-label="Marca"', 'aria-label="Brand"'],
  ['>Panadería<', '>Bakery<'], ['>Turismo<', '>Travel<'], ['>Gimnasio<', '>Gym<'], ['>Inmobiliaria<', '>Real estate<'],
  ['aria-label="Pantalla"', 'aria-label="Screen"'], ['>Computadora<', '>Desktop<'], ['>Celular<', '>Phone<'],
  ['aria-label="Sitio de ejemplo"', 'aria-label="Sample site"'],
  ['Marcas ficticias, creadas como demostración.', 'Fictional brands, created as demos.'],
  // Tableros
  ['Tableros que se entienden de un vistazo', 'Dashboards you get at a glance'],
  ['Ventas, stock, finanzas o lo que midas, en una pantalla que contesta cuando la tocás. En la web o en Power BI.', 'Sales, stock, finance or whatever you measure, on a screen that answers when you touch it. On the web or in Power BI.'],
  ['Usar el tablero', 'Use the dashboard'],
  ['Ventas de la distribuidora', 'Distributor sales'],
  ['aria-label="Zona"', 'aria-label="Region"'], ['aria-label="Período"', 'aria-label="Period"'],
  ['12 meses', '12 months'], ['6 meses', '6 months'], ['3 meses', '3 months'],
  ['Ventas por mes, en millones de pesos', 'Monthly sales, in millions of dollars'],
  ['</i>Este año', '</i>This year'], ['</i>Año anterior', '</i>Last year'],
  ['Por rubro. Tocá uno para filtrar', 'By category. Tap one to filter'],
  ['Ver los números en tabla', 'See the numbers as a table'],
  ['Datos inventados para la demostración.', 'Made-up data for this demo.'],
  // IA
  ['IA que atiende y resuelve', 'AI that answers and gets things done'],
  ['Agentes que contestan consultas, buscan en tus sistemas y saben cuándo pasarle la charla a una persona.', 'Agents that answer questions, look things up in your systems and know when to hand over to a person.'],
  ['Hablar con el agente', 'Talk to the agent'],
  ['Ferretería El Tornillo', 'Copper & Oak Hardware'], ['Agente de ventas', 'Sales agent'],
  ['Tu mensaje', 'Your message'], ['Escribile algo', 'Type something'], ['>Enviar<', '>Send<'],
  ['Lo que hace por detrás', 'What happens behind the scenes'],
  ['Mandale un mensaje y vas a ver cada paso acá.', 'Send a message and every step shows up here.'],
  ['Simulación con respuestas preparadas y un comercio ficticio. El tuyo se conecta a un modelo de IA y a tus datos.', 'Simulation with scripted answers and a fictional store. Yours would connect to an AI model and to your data.'],
  // Automatización
  ['Automatizaciones que no se cansan', 'Automations that never get tired'],
  ['Lo que hoy se copia y pega entre mails, planillas y sistemas, corriendo solo. Lo dudoso queda aparte para que lo vea alguien.', 'What gets copied and pasted today between emails, spreadsheets and systems, running on its own. Anything doubtful is set aside for a person to check.'],
  ['Ponerla a correr', 'Set it running'],
  ['Facturas que llegan por mail', 'Invoices that arrive by email'],
  ['Correr la automatización', 'Run the automation'],
  ['Ocho facturas esperando.', 'Eight invoices waiting.'],
  ['Simulación con proveedores y montos inventados.', 'Simulation with made-up suppliers and amounts.'],
  // Apps
  ['Apps a la medida de tu día', 'Apps that fit the way you work'],
  ['Turnos, pedidos, inspecciones, portales internos. Tus clientes usan una pantalla, tu equipo ve otra, y las dos hablan entre sí.', 'Bookings, orders, inspections, internal portals. Your customers use one screen, your team sees another, and the two talk to each other.'],
  ['Sacar un turno', 'Book an appointment'],
  ['Barbería Nudo', 'Knot Barbershop'], ['Corte y barba, 45 minutos', 'Cut and beard, 45 minutes'],
  ['Elegí el día', 'Pick a day'], ['<h4>Elegí la hora</h4>', '<h4>Pick a time</h4>'], ['disabled>Elegí una hora<', 'disabled>Pick a time<'],
  ['Así lo ve el negocio. Reservá en el teléfono y aparece acá. Barbería y clientes ficticios.', 'This is what the business sees. Book on the phone and it shows up here. Fictional barbershop and customers.'],
  // Proyectos
  ['Todo junto, para que elijas', 'All in one place, take your pick'],
  ['Sistemas que se usan todos los días, productos propios, código abierto y demos. Cada uno dice qué es.', 'Systems in daily use, my own products, open code and demos. Each one says what it is.'],
  ['aria-label="Filtrar proyectos"', 'aria-label="Filter projects"'],
  // Recorrido
  ['De la charla a la puesta en marcha', 'From first chat to launch'],
  ['>Me contás<', '>You tell me<'], ['Qué necesitás, para quién es y qué te está trabando hoy.', "What you need, who it's for and what's holding you back today."],
  ['>Lo definimos<', '>We define it<'], ['Objetivo, alcance y tecnología, por escrito y antes de empezar.', 'Goal, scope and technology, in writing and before we start.'],
  ['>Lo ves crecer<', '>You watch it grow<'], ['Construyo, pruebo y te muestro avances para ajustar a tiempo.', 'I build, test and show you progress, so we can adjust in time.'],
  ['>Queda andando<', '>It goes live<'], ['Lo pongo en marcha, lo documento y acompaño a quienes lo usan.', 'I launch it, document it and support the people who use it.'],
  // Quién soy
  ['Primero viví el problema. Después aprendí a programarlo.', 'First I lived the problem. Then I learned to code the solution.'],
  ['Pasé más de diez años en empresas, entre planillas, sistemas de gestión e informes que dependían de demasiado trabajo manual. Con el tiempo empecé a construir las herramientas que me hubiera gustado tener.', 'I spent over ten years inside companies, among spreadsheets, management systems and reports that relied on far too much manual work. Over time I started building the tools I wished I had.'],
  ['<b>Independiente</b><span>Software, automatización e IA</span><span>2024 a hoy</span>', '<b>Independent</b><span>Software, automation and AI</span><span>2024 to today</span>'],
  ['Analista senior, operación LATAM</span><span>2025 a 2026', 'Senior analyst, LATAM operations</span><span>2025 to 2026'],
  ['Analista senior de cartera y datos</span><span>2018 a 2024', 'Senior portfolio and data analyst</span><span>2018 to 2024'],
  ['Analista de procesos y cuentas</span><span>2016 a 2018', 'Process and accounts analyst</span><span>2016 to 2018'],
  ['Analista de reportes</span><span>2014 a 2016', 'Reporting analyst</span><span>2014 to 2016'],
  ['Excel y VBA, SAP, Odoo, Claude y Gemini. Administración de Empresas en la UAI (tesis en elaboración), Python en la UTN, cursos de Anthropic Academy y Google. Inglés B2.', 'Excel and VBA, SAP, Odoo, Claude and Gemini. Business Administration at UAI (coursework complete, thesis in progress), Python at UTN, courses from Anthropic Academy and Google. Native Spanish, B2 English.'],
  ['Ver el video', 'Watch the video (in Spanish)'],
  ['<a class="txt" href="/cv-juan-manuel-varela.pdf" download="CV-Juan-Manuel-Varela.pdf">Descargar CV</a><a class="txt" href="/cv-juan-manuel-varela-en.pdf" download="CV-Juan-Manuel-Varela-EN.pdf" lang="en">CV in English</a>', '<a class="txt" href="/cv-juan-manuel-varela-en.pdf" download="CV-Juan-Manuel-Varela-EN.pdf">Download CV</a>'],
  // Contacto
  ['¿Qué armamos?', "Let's build it"],
  ['aria-label="Qué necesitás"', 'aria-label="What you need"'],
  ['>Una página web<', '>A website<'], ['>Automatizar algo<', '>Automate something<'], ['>Todavía no sé<', '>Not sure yet<'],
  ['Empecemos por una sola cosa que te quite tiempo. Me mostrás cómo la hacen hoy, definimos el alcance y recién ahí construyo.', "Let's start with one thing that eats up your time. You show me how it's done today, we agree on the scope, and only then I build."],
  ['aria-label="Quitar referencia"', 'aria-label="Remove reference"'],
  ['¿Qué necesitás resolver?', 'What do you need to solve?'], ['for="cn">Nombre<', 'for="cn">Name<'], ['for="ce">Mail<', 'for="ce">Email<'], ['>Enviar mensaje<', '>Send message<'],
  ['Tengo un negocio de… y necesito…', 'I run a… and I need…'],
  ['Mandarlo por WhatsApp', 'Send it on WhatsApp'],
  ['Buenos Aires, trabajo remoto', 'Buenos Aires, working remotely'],
  ['aria-label="Video de presentación"', 'aria-label="Introduction video"'],
  ['aria-label="Cerrar"', 'aria-label="Close"'],
  ['src="/demos.js"', 'src="/en/demos.js"'], ['src="/proyectos.js"', 'src="/en/proyectos.js"'],
];

const noscript = `<noscript>
      <article>
        <h2>Your idea, up and running.</h2>
        <p>Juan Manuel Varela, independent professional. Websites, dashboards, process automation, business software and applied AI. Buenos Aires, Argentina. Working remotely.</p>
        <p>Contact: juan@jmvarela.dev, +54 9 11 3069-1984</p>
        <h2>Projects</h2>
        <p>AscenSort: incident tracking for elevators and escalators, with an AI audit agent. Built for RB&amp;LCA.</p>
        <p>Portal Comunidad: HR self-service intranet for leave, salary advances, announcements and support tickets.</p>
        <p>CoopMora: daily credit risk monitoring over public sources, with an email report.</p>
        <p>CUBO and CUBO INSPECTA: my own products for collections and for inspections.</p>
        <p>Bank reconciliation engine: matched 97.2% of the credit amount automatically on a test statement.</p>
      </article>
    </noscript>`;

const demos = [
  ["'$ '+Math.round(n).toLocaleString('es-AR')", "'$'+(n/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})"],
  // Panadería
  ['<span class="x">Panes</span><span class="x">Talleres</span><span class="cart" aria-live="polite">Tu pedido:', '<span class="x">Breads</span><span class="x">Workshops</span><span class="cart" aria-live="polite">Your order:'],
  ['Pan con calle y corteza.', 'Bread with a crust and a story.'],
  ['Masa madre de la casa, horno a las cinco de la mañana. Pedí hoy y pasás mañana.', 'House sourdough, ovens on at five in the morning. Order today, pick up tomorrow.'],
  ["['Hogaza de campo',6500,'Miga abierta, 1 kilo'],['Ciabatta',3200,'Para el sándwich perfecto'],['Rollo de canela',2800,'Los sábados vuelan']", "['Country loaf',850,'Open crumb, two pounds'],['Ciabatta',420,'For the perfect sandwich'],['Cinnamon roll',380,'Gone early on Saturdays']"],
  ['>Agregar</button>', '>Add</button>'], ["n+' por '+pesos(t)", "n+' for '+pesos(t)"], ["b.textContent='Agregado'", "b.textContent='Added'"], ["'Agregar otro'", "'Add another'"],
  // Turismo
  ['<span class="x">Destinos</span><span class="x">Guías</span><span>Reservar</span>', '<span class="x">Destinations</span><span class="x">Guides</span><span>Book</span>'],
  ['El sur cambia. Vos también.', 'The south changes. So will you.'],
  ['Viajes chicos, con guías que nacieron ahí. Elegí la estación.', 'Small trips, with guides who were born there. Pick a season.'],
  ['>Verano<', '>Summer<'], ['>Otoño<', '>Autumn<'], ['>Invierno<', '>Winter<'],
  ["['Siete lagos en kayak','6 días'],['Bosque de arrayanes','3 días'],['Noche en refugio','2 días']", "['Seven lakes by kayak','6 days'],['Myrtle forest','3 days'],['Night in a mountain hut','2 days']"],
  ["['Lengas en rojo','5 días'],['Ruta de los glaciares','7 días'],['Cabalgata al filo','3 días']", "['Beech forests in red','5 days'],['The glacier route','7 days'],['Ridge horseback ride','3 days']"],
  ["['Raquetas y fogón','4 días'],['Travesía en trineo','3 días'],['Cielo austral','2 noches']", "['Snowshoes and campfire','4 days'],['Sled crossing','3 days'],['Southern sky','2 nights']"],
  // Gimnasio
  ['<b>Pulso</b><span class="x">Clases</span><span class="x">Sedes</span><span>Primera clase gratis</span>', '<b>Pulso</b><span class="x">Classes</span><span class="x">Locations</span><span>First class free</span>'],
  ['Movete ya. Movete ya. Movete ya. Movete ya. ', 'Move now. Move now. Move now. Move now. '],
  ['Reservá tu lugar', 'Save your spot'], ['>Lunes<', '>Monday<'], ['>Miércoles<', '>Wednesday<'], ['>Sábado<', '>Saturday<'],
  ["'Fuerza'],['18:30','Boxeo'],['20:00','Movilidad']", "'Strength'],['18:30','Boxing'],['20:00','Mobility']"],
  ["'Funcional'],['19:00','Remo'],['20:30','Yoga']", "'Functional'],['19:00','Rowing'],['20:30','Yoga']"],
  ["'Boxeo en la plaza'],['11:30','Fuerza en equipo'],['13:00','Estiramiento']", "'Boxing in the park'],['11:30','Team strength'],['13:00','Stretching']"],
  ['aria-pressed="false">Reservar</button>', 'aria-pressed="false">Book</button>'], ["o?'Reservada':'Reservar'", "o?'Booked':'Book'"],
  // Inmobiliaria
  ['<span class="x">Comprar</span><span class="x">Alquilar</span><span>Tasar mi casa</span>', '<span class="x">Buy</span><span class="x">Rent</span><span>Value my home</span>'],
  ['Hay una ventana con tu nombre.', "There's a window with your name on it."],
  ['Departamentos con luz, contados sin vueltas.', 'Bright apartments, described plainly.'],
  ['>Todos<', '>All<'], ['>1 ambiente<', '>1 room<'], ['>2 ambientes<', '>2 rooms<'], ['>3 ambientes<', '>3 rooms<'],
  ["'Estudio con balcón'", "'Studio with a balcony'"], ["'Frente a la plaza'", "'Facing the square'"], ["'Último piso con parrilla'", "'Top floor with a grill'"], ["'Contrafrente silencioso'", "'Quiet at the back'"], ["'PH con patio'", "'Garden apartment'"], ["'A metros del subte'", "'Steps from the subway'"],
  ["} ambiente${h[0]>1?'s':''}", "} room${h[0]>1?'s':''}"],
  // Tablero
  ["['CABA','GBA','Interior']", "['North','Center','South']"], ["['Bebidas','Almacén','Limpieza','Frescos']", "['Drinks','Pantry','Cleaning','Fresh']"],
  ["['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']", "['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']"],
  ["v.toLocaleString('es-AR',{minimum", "v.toLocaleString('en-US',{minimum"], ["Math.round(ped).toLocaleString('es-AR')", "Math.round(ped).toLocaleString('en-US')"],
  ["'Todas',...Z", "'All',...Z"], ['`$ ${f1(ta)} M`', '`$${f1(ta)}M`'], ["'Ventas del período'", "'Sales in the period'"], ['${f1(d)} %`', '${f1(d)}%`'], ["'Contra el año anterior'", "'Versus last year'"], ["'Pedidos'", "'Orders'"], ["'Mejor mes'", "'Best month'"],
  ["f1(kt[j])+' M'", "f1(kt[j])+'M'"], ['<th>Mes</th><th>Este año</th><th>Año anterior</th>', '<th>Month</th><th>This year</th><th>Last year</th>'],
  ['Este año ${f1(p.a)} M<br>Anterior ${f1(p.b)} M', 'This year ${f1(p.a)}M<br>Last year ${f1(p.b)}M'],
  // Agente
  ["/taladro|stock|ten[eé]s|hay |precio|cu[aá]nto|vend/,q:'¿Tenés taladros percutores?',a:['Sí, nos quedan 4 del percutor de 13 mm, a $ 118.000. También hay uno a batería por $ 164.000.','¿Te separo uno para retirar hoy?']", "/drill|stock|do you have|price|how much|sell/,q:'Do you have hammer drills?',a:['Yes, we have 4 left of the half-inch corded model, at $89. There is also a cordless one for $129.','Want me to set one aside for you today?']"],
  ["['Entendió la intención','Consulta de stock y precio'],['Buscó en el inventario','“taladro percutor”, 2 resultados'],['Revisó sus reglas','Puede ofrecer reserva sin seña por 24 horas'],['Respondió','Con precio, stock y un próximo paso']", "['Understood the intent','Stock and price question'],['Searched the inventory','“hammer drill”, 2 results'],['Checked its rules','Can offer a 24-hour hold with no deposit'],['Answered','With price, stock and a next step']"],
  ["/pedido|env[ií]o|lleg|d[oó]nde/,q:'¿Dónde está mi pedido 2041?',a:['Tu pedido 2041 salió esta mañana y llega hoy entre las 15 y las 18.','Si no vas a estar, decime y lo paso para mañana.']", "/order|deliver|shipping|arriv|where/,q:'Where is my order 2041?',a:['Order 2041 left this morning and arrives today between 3 and 6 pm.','If you will be out, tell me and I will move it to tomorrow.']"],
  ["['Entendió la intención','Seguimiento de un pedido'],['Consultó el sistema de envíos','Pedido 2041, en camino'],['Respondió','Con franja horaria y una alternativa']", "['Understood the intent','Order tracking'],['Checked the shipping system','Order 2041, on its way'],['Answered','With a time window and an alternative']"],
  ["/hora|abr|cierr|direcci|s[aá]bado/,q:'¿Abren los sábados?',a:['Sí, los sábados de 9 a 13. De lunes a viernes, de 8 a 18.']", "/hour|open|close|address|saturday/,q:'Are you open on Saturdays?',a:['Yes, Saturdays from 9 am to 1 pm. Monday to Friday, 8 am to 6 pm.']"],
  ["['Entendió la intención','Horario de atención'],['Leyó la ficha del comercio','Sin necesidad de consultar sistemas'],['Respondió','Corto, porque la pregunta era corta']", "['Understood the intent','Opening hours'],['Read the store profile','No need to query any system'],['Answered','Short, because the question was short']"],
  ["/reclam|roto|fall|devol|enoj|persona|humano|queja/,q:'Me vino una amoladora rota',a:['Uh, qué garrón. Ya le pasé tu caso a Laura con el detalle, y te escribe en un rato.','¿Me mandás una foto para adelantar el cambio?']", "/complain|broken|refund|return|angry|person|human|faulty/,q:'My grinder arrived broken',a:['Oh no, sorry about that. I have passed your case to Laura with the details, and she will write to you shortly.','Could you send me a photo to speed up the replacement?']"],
  ["['Entendió la intención','Reclamo, tono molesto'],['Revisó sus reglas','Los reclamos los resuelve una persona'],['Derivó la charla','Le dejó a Laura un resumen del caso'],['Respondió','Sin prometer lo que no puede decidir']", "['Understood the intent','Complaint, upset tone'],['Checked its rules','Complaints are handled by a person'],['Handed over the chat','Left Laura a summary of the case'],['Answered','Without promising what it cannot decide']"],
  ["/separ|reserv|dale|s[ií]\\b|quiero/,q:null,a:['Listo, te lo separé por 24 horas. Pasá cuando quieras con tu nombre.']", "/set aside|hold|sure|yes\\b|please|want/,q:null,a:['Done, it is on hold for 24 hours. Drop by whenever you like and give your name.']"],
  ["['Tomó el contexto','Venían hablando de un producto'],['Creó la reserva','Vence en 24 horas'],['Avisó al mostrador','Mensaje interno enviado']", "['Used the context','You were talking about a product'],['Created the hold','Expires in 24 hours'],['Told the front desk','Internal message sent']"],
  ["/hola|buen/,q:null,a:['¡Hola! Preguntame por stock, precios, pedidos u horarios.'],s:[['Entendió la intención','Saludo'],['Respondió','Contando en qué puede ayudar']]", "/hello|\\bhi\\b|hey|good/,q:null,a:['Hi! Ask me about stock, prices, orders or opening hours.'],s:[['Understood the intent','Greeting'],['Answered','By saying how it can help']]"],
  ["'Eso no lo sé con certeza y prefiero no inventarte. Te paso con alguien del local.'", "'I am not sure about that, and I would rather not make it up. I will pass you to someone at the store.'"],
  ["['No encontró una respuesta segura','Confianza baja'],['Revisó sus reglas','Ante la duda, no inventa'],['Derivó la charla','A una persona del equipo']", "['Found no reliable answer','Low confidence'],['Checked its rules','When in doubt, do not make things up'],['Handed over the chat','To a person on the team']"],
  ['¡Hola! Soy el asistente de la ferretería. ¿Qué andás buscando?', "Hi! I'm the store assistant. What are you looking for?"],
  // Automatización
  ["['Papelera Sur',184200],['Transporte Lito',92750],['Imprenta Ocho',61300,'Revisar: falta el CUIT'],['Insumos Delta',248900],['Limpieza Brisa',57480],['Energía Clara',133600],['Envases Roma',310250,'Revisar: monto repetido'],['Café Oficina',28900]", "['South Paper',184200],['Lito Freight',92750],['Eighth Print',61300,'Check: tax ID missing'],['Delta Supplies',248900],['Breeze Cleaning',57480],['Clear Energy',133600],['Roma Packaging',310250,'Check: duplicate amount'],['Office Coffee',28900]"],
  ["['Llega','Se lee','Se valida','Se carga']", "['Received','Read','Validated','Entered']"], ['<span>Proveedor</span>', '<span>Supplier</span>'], ['<span class="res">Estado</span>', '<span class="res">Status</span>'], ['<span class="res">En espera</span>', '<span class="res">Waiting</span>'],
  ["'Trabajando…'", "'Working…'"], ["['Bajando','Leyendo','Validando','Cargando']", "['Fetching','Reading','Checking','Entering']"], ["f[2]||'Cargada'", "f[2]||'Entered'"],
  ['`Listo: ${ok.length} facturas cargadas por ${pesos(ok.reduce((a,f)=>a+f[1],0))}, y ${F.length-ok.length} apartadas para que las mire una persona.`', '`Done: ${ok.length} invoices entered for ${pesos(ok.reduce((a,f)=>a+f[1],0))}, and ${F.length-ok.length} set aside for a person to check.`'],
  ["'Correr de nuevo'", "'Run it again'"],
  // Turnos
  ["['Tomás','Ramiro','Santi','Lucas','Joaco','Nico','Fede']", "['Tom','Ryan','Sam','Lucas','Jack','Nick','Fred']"],
  ["x.toLocaleDateString('es-AR',o)", "x.toLocaleDateString('en-US',o)"],
  ["(nuevo<0?'Elegí una hora':'Turno confirmado'):'Reservar a las '+H[h]", "(nuevo<0?'Pick a time':'Booking confirmed'):'Book for '+H[h]"],
  ["'Agenda del '+nom(D[d],{weekday:'long',day:'numeric'})", "'Schedule for '+nom(D[d],{weekday:'long',month:'short',day:'numeric'})"],
  ["'Recién reservado':'Confirmado'", "'Just booked':'Confirmed'"], ["{n:'Vos',yo:1}", "{n:'You',yo:1}"],
  // Contacto
  ["'Hola Juan Manuel, vi tu página.'", "'Hi Juan Manuel, I saw your website.'"], ["' Me interesa: '", "' I am interested in: '"], ["' Quiero algo como '", "' I want something like '"],
  ["'Algo como '", "'Something like '"], ["'Ver la demo':'Probar las demos'", "'See the demo':'Try the demos'"],
  ["'Contame un poco más qué necesitás.'", "'Tell me a bit more about what you need.'"], ["'Falta tu nombre.'", "'Your name is missing.'"], ["'Revisá el mail, así te puedo responder.'", "'Check the email address so I can reply.'"],
  ["'Enviando…'", "'Sending…'"], ["'Mensaje enviado. Te respondo a '", "'Message sent. I will reply to '"], ["'No se pudo enviar. Tu texto sigue acá: mandalo por WhatsApp con el botón de al lado.'", "'It could not be sent. Your text is still here: send it on WhatsApp with the link next to the button.'"],
];

const proyectos = [
  ["e:'Cliente',a:'lift'", "e:'Client work',a:'lift'"],
  ['Hacía falta registrar, consultar y seguir incidencias de ascensores y escaleras mecánicas en un solo lugar.', 'Elevator and escalator incidents had to be logged, searched and followed up in one place.'],
  ['Registro, historial por equipo, gráficos y reportes, con un agente de IA que asiste las auditorías.', 'Logging, history per unit, charts and reports, with an AI agent that assists audits.'],
  ['Desarrollado para RB&LCA.', 'Built for RB&LCA.'],
  ["e:'Implementado'", "e:'Implemented'"],
  ['Licencias, adelantos y pedidos a Sistemas circulaban por mail, sin un estado visible.', 'Leave, salary advances and IT requests went around by email, with no visible status.'],
  ['Intranet con vacaciones, adelantos, comunicados, directorio, credencial de ART y mesa de ayuda.', 'Intranet with leave, advances, announcements, directory, insurance card and help desk.'],
  ['React y Tailwind CSS.', 'React and Tailwind CSS.'],
  ["n:'Tablero de ventas'", "n:'Sales dashboard'"], ["n:'Agente que atiende'", "n:'Agent on duty'"],
  ['El seguimiento de deudores y cobros queda repartido entre planillas y chats.', 'Tracking debtors and payments ends up scattered across spreadsheets and chats.'],
  ['Plataforma para varias empresas a la vez: antigüedad de deuda, alertas de cobro y consultas por Telegram.', 'Multi-company platform: debt aging, collection alerts and queries over Telegram.'],
  ['Python, FastAPI y MongoDB.', 'Python, FastAPI and MongoDB.'],
  ["n:'Radar CoopMora'", "n:'CoopMora risk radar'"], ["e:'En uso diario'", "e:'In daily use'"],
  ['Revisar boletines, noticias y registros de morosidad a mano era lento y fácil de saltear.', 'Checking bulletins, news and default records by hand was slow and easy to skip.'],
  ['Releva fuentes públicas y el BCRA todos los días, resume con IA y manda el informe por correo.', "Scans public sources and Argentina's central bank every day, summarizes with AI and emails the report."],
  ["d:'Python y Streamlit.'", "d:'Python and Streamlit.'"],
  ["n:'App de turnos'", "n:'Booking app'"],
  ['La gestión de una empresa suele quedar repartida en herramientas que no se hablan.', "Running a company often ends up spread across tools that don't talk to each other."],
  ['Dos prototipos abiertos: un ERP modular para varias empresas y un panel con asistentes de IA.', 'Two open prototypes: a modular multi-company ERP and a dashboard with AI assistants.'],
  ['Next.js, TypeScript, PostgreSQL y Gemini.', 'Next.js, TypeScript, PostgreSQL and Gemini.'],
  ["'Ver ERP'", "'See the ERP'"], ["'Ver panel'", "'See the dashboard'"],
  ["e:'Proyecto demostrativo'", "e:'Demo project'"],
  ['Ver de un vistazo cuánto se cobra, cuánto se atrasa y dónde.', "Seeing at a glance what's collected, what's late and where."],
  ['Tablero web de cuentas por cobrar, con datos sintéticos.', 'Accounts receivable web dashboard, with synthetic data.'],
  ['Proyecto personal, sin cliente.', 'Personal project, no client.'],
  ['Inspecciones repartidas entre planillas, documentos y fotos sueltas.', 'Inspections scattered across spreadsheets, documents and loose photos.'],
  ['Ordena relevamientos, hallazgos y fotos para llegar más rápido al informe.', 'Organizes surveys, findings and photos to get to the report faster.'],
  ['La herramienta se muestra en una charla.', 'I show the tool on a call.'],
  ["n:'Facturas que se cargan solas'", "n:'Invoices that enter themselves'"],
  ["e:'Proyecto personal'", "e:'Personal project'"],
  ['¿Qué pasa con la caja si los clientes pagan más tarde?', 'What happens to cash if customers pay later?'],
  ['Simulador de riesgo de liquidez sobre las cuentas por cobrar.', 'Liquidity risk simulator built on accounts receivable.'],
  ['Parte de la línea CUBO.', 'Part of the CUBO line.'],
  ["n:'Agente de cobranzas'", "n:'Collections agent'"],
  ['Cientos de vencidos por mañana y ninguna prioridad clara.', 'Hundreds of overdue accounts every morning and no clear priority.'],
  ['Puntúa de 0 a 100, redacta el aviso con IA y controla importes y fechas con reglas fijas.', 'Scores from 0 to 100, drafts the notice with AI and checks amounts and dates with fixed rules.'],
  ['Prototipo funcional en Python, con 16 tests.', 'Working prototype in Python, with 16 tests.'],
  ["n:'Conciliación bancaria'", "n:'Bank reconciliation'"],
  ['Cruzar el extracto con las facturas a mano, en cada cierre.', 'Matching the statement against invoices by hand, at every close.'],
  ['Cinco reglas en cascada y un Excel con semáforo. En un extracto de prueba concilió automáticamente el 97,2 % del importe.', 'Five cascading rules and a color-coded Excel file. On a test statement it matched 97.2% of the credit amount automatically.'],
  ['Python, con 11 tests.', 'Python, with 11 tests.'],
  ["n:'Saldos en Odoo'", "n:'Balances in Odoo'"], ["e:'Cliente',a:'saldo'", "e:'Client work',a:'saldo'"],
  ['Los saldos y vencimientos vivían en Odoo, sin una lectura rápida.', 'Balances and due dates lived in Odoo, with no quick way to read them.'],
  ['Tablero de cobro sobre Odoo, con un modelo de lenguaje que asiste el análisis.', 'Collections dashboard on top of Odoo, with a language model that assists the analysis.'],
  ['Hecho para SECSA.', 'Built for SECSA.'],
  ["{todo:'Todo',web:'Webs',tablero:'Tableros',ia:'IA',auto:'Automatización',app:'Apps'}", "{todo:'All',web:'Websites',tablero:'Dashboards',ia:'AI',auto:'Automation',app:'Apps'}"],
  ['alt="Pantalla de ${p.n}"', 'alt="${p.n} screen"'], ['aria-label="Cerrar"', 'aria-label="Close"'],
  ['<dt>El problema</dt>', '<dt>The problem</dt>'], ['<dt>Qué hace</dt>', '<dt>What it does</dt>'], ['Quiero algo así', 'I want something like this'],
];
const repetidos = ["e:'Producto propio'", "e:'Código público'", "'Ver repositorio'"];
const repetidosEn = ["e:'My own product'", "e:'Public code'", "'See the repository'"];

let faltan = [];
const traducir = (origen, pares) => {
  let t = fs.readFileSync(origen, 'utf8');
  for (const [es, en] of pares) {
    if (!t.includes(es)) faltan.push(`${origen}: ${es.slice(0, 90)}`);
    // apóstrofo tipográfico para no cortar las comillas simples
    t = t.split(es).join(en.replace(/([a-z])'([a-z])/gi, '$1’$2'));
  }
  return t;
};

const pagina = traducir('index.html', html).replace(/<noscript>[\s\S]*?<\/noscript>/, () => noscript);
const js1 = traducir('public/demos.js', demos);
const js2 = traducir('public/proyectos.js', [...proyectos, ...repetidos.map((x, i) => [x, repetidosEn[i]])]);

if (faltan.length) {
  console.error('Estos textos cambiaron en español y no tienen traducción en scripts/en.mjs:\n- ' + faltan.join('\n- '));
  process.exit(1);
}
fs.mkdirSync('en', { recursive: true });
fs.mkdirSync('public/en', { recursive: true });
fs.writeFileSync('en/index.html', pagina);
fs.writeFileSync('public/en/demos.js', js1);
fs.writeFileSync('public/en/proyectos.js', js2);
console.log('Versión en inglés generada en /en/');

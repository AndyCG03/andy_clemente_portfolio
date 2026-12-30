import type { Localized } from "@/i18n/types";
import { sisem } from "@/content/sisem";

type Point = { title: Localized; text: Localized };
type Shot = { src: Localized; alt: Localized; width: number; height: number; phone?: boolean };

export type Case = {
  /** Same slug in both languages: /projects/<slug> and /es/proyectos/<slug>. */
  slug: string;
  /** Name of the card in content/projects.ts. */
  project: string;
  lead: Localized;
  role: Localized;
  stack: string[];
  links: { label: Localized; href: string }[];
  /** /public/casos/<video>-<locale>.{mp4,jpg,vtt} */
  video: string;
  seconds: Localized<number>;
  problem: Localized;
  work: Point[];
  decisions: Point[];
  shots: Shot[];
  result: Localized;
  figures: { value: string; label: Localized }[];
};

const same = (s: string): Localized => ({ es: s, en: s });
const wide = (file: string | Localized, es: string, en: string, height = 810): Shot => {
  const f = typeof file === "string" ? same(file) : file;
  return { src: { es: `/casos/${f.es}.webp`, en: `/casos/${f.en}.webp` }, alt: { es, en }, width: 1440, height };
};
const phone = (file: string, es: string, en: string): Shot => ({
  src: same(`/casos/${file}.webp`), alt: { es, en }, width: 720, height: 1558, phone: true,
});

const design = { es: "Diseño y desarrollo", en: "Design and development" };

export const cases: Case[] = [
  {
    slug: "kursaly",
    project: "Kursaly",
    video: "kursaly",
    seconds: { es: 16, en: 16 },
    lead: {
      es: "Una plataforma para que cada institución venda, imparta y certifique sus cursos desde su propia academia.",
      en: "A platform where each institution sells, teaches and certifies its courses from its own academy.",
    },
    role: design,
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Mercado Pago"],
    links: [{ label: { es: "Visitar Kursaly", en: "Visit Kursaly" }, href: "https://kursaly.com" }],
    problem: {
      es: "Una institución que ofrece cursos suele cobrar en un sitio, dar la clase en otro y preparar los certificados aparte. Los datos de cada alumno quedan repartidos y alguien tiene que moverlos de una herramienta a otra.",
      en: "An institution that offers courses often takes payment in one place, teaches in another and prepares certificates separately. Each student’s data ends up scattered, and someone has to move it from tool to tool.",
    },
    work: [
      {
        title: { es: "La academia", en: "The academy" },
        text: {
          es: "Cada institución tiene su sitio con su marca, su catálogo y su panel. El alumno paga con Mercado Pago y empieza el curso ahí mismo.",
          en: "Each institution gets a site with its own brand, catalog and dashboard. Students pay with Mercado Pago and start the course right there.",
        },
      },
      {
        title: { es: "La clase", en: "The class" },
        text: {
          es: "Reúne el video, las lecciones, las evaluaciones y un espacio para hacerle preguntas en privado al instructor.",
          en: "It brings together video, lessons, assessments and a private space to ask the instructor questions.",
        },
      },
      {
        title: { es: "El certificado", en: "The certificate" },
        text: {
          es: "Se emite al terminar, con el diseño de la academia y un código QR que cualquiera puede comprobar. En México también genera la constancia DC-3.",
          en: "It is issued on completion, with the academy’s design and a QR code anyone can check. In Mexico it also generates the DC-3 training record.",
        },
      },
    ],
    decisions: [
      {
        title: { es: "Academias separadas desde la base de datos", en: "Academies kept apart in the database" },
        text: {
          es: "Todas comparten la plataforma, pero PostgreSQL decide fila por fila qué puede leer cada usuario. La separación no depende de que la interfaz recuerde aplicar un filtro.",
          en: "They share one platform, but PostgreSQL decides row by row what each user can read. Keeping them apart doesn’t rely on the interface remembering to apply a filter.",
        },
      },
      {
        title: { es: "Las reglas del negocio van aparte", en: "Business rules stand on their own" },
        text: {
          es: "Inscribir, evaluar y certificar no dependen del proveedor de pagos ni del de video. Si uno cambia, el resto sigue igual.",
          en: "Enrolling, assessing and certifying don’t depend on the payment or video provider. If one changes, the rest stays as it is.",
        },
      },
      {
        title: { es: "Un certificado que se comprueba solo", en: "A certificate that proves itself" },
        text: {
          es: "Cada código QR abre una página pública con el resultado. Quien lo recibe no necesita una cuenta ni llamar a la institución.",
          en: "Each QR code opens a public page with the result. Whoever receives it doesn’t need an account or a call to the institution.",
        },
      },
    ],
    shots: [
      wide("kursaly-portada", "Portada de una academia creada con Kursaly", "Home page of an academy built with Kursaly"),
      wide("kursaly-pago", "Carrito de compra de un curso", "Course shopping cart"),
      wide("kursaly-aula", "Aula con la lección y el contenido del curso", "Classroom with the lesson and course contents"),
      wide("kursaly-certificado", "Página pública que confirma que un certificado es válido", "Public page confirming that a certificate is valid"),
    ],
    result: {
      es: "Una sola academia ya reúne en Kursaly a más de 700 estudiantes y ha emitido más de 670 certificados que se pueden comprobar en línea.",
      en: "A single academy on Kursaly already has more than 700 students and has issued over 670 certificates that can be checked online.",
    },
    figures: [
      { value: "700+", label: { es: "Estudiantes en una sola academia", en: "Students in a single academy" } },
      { value: "670+", label: { es: "Certificados verificables", en: "Verifiable certificates" } },
    ],
  },
  {
    slug: "sisem",
    project: "SISEM",
    video: "sisem",
    seconds: { es: 18, en: 17 },
    lead: {
      es: "Tres productos para una empresa de seguridad industrial: su sitio, su tienda y una app para practicar las normas.",
      en: "Three products for an industrial safety company: its website, its store and an app to practice safety standards.",
    },
    role: { es: "Alianza empresarial · diseño y desarrollo", en: "Business partnership · design and development" },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Android"],
    links: [
      { label: { es: "Sitio de SISEM", en: "SISEM website" }, href: sisem.site },
      { label: { es: "Tienda", en: "Store" }, href: sisem.store },
      { label: same("Seguringo"), href: sisem.app },
    ],
    problem: {
      es: "SISEM capacita y equipa a empresas. Había que explicar seis soluciones distintas sin abrumar, dar un lugar propio al equipo de protección y conseguir que lo aprendido en el curso no se quedara en el aula.",
      en: "SISEM trains and equips companies. It had to explain six different solutions without overwhelming people, give safety equipment a place of its own and keep what was learned in the course from staying in the classroom.",
    },
    work: [
      {
        title: { es: "El sitio", en: "The website" },
        text: {
          es: "Ordena las seis soluciones y los cursos en español y en inglés, y acerca a cada empresa a un asesor.",
          en: "It organizes the six solutions and the courses in Spanish and English, and brings each company closer to an advisor.",
        },
      },
      {
        title: { es: "La tienda", en: "The store" },
        text: {
          es: "Un catálogo bilingüe de equipo de seguridad que SISEM administra desde su propio panel.",
          en: "A bilingual catalog of safety equipment that SISEM manages from its own dashboard.",
        },
      },
      {
        title: same("Seguringo"),
        text: {
          es: "Una app con la que el personal practica las normas oficiales mexicanas jugando, unos tres minutos al día. Acompaña al curso, no lo sustituye.",
          en: "An app where staff practice Mexico’s official safety standards by playing, about three minutes a day. It supports the course; it doesn’t replace it.",
        },
      },
    ],
    decisions: [
      {
        title: { es: "Un sitio sin base de datos", en: "A website with no database" },
        text: {
          es: "Se publica como páginas estáticas. Carga rápido y hay menos piezas que mantener.",
          en: "It is published as static pages. It loads fast and there are fewer moving parts to maintain.",
        },
      },
      {
        title: { es: "Una tienda que no queda atada a un proveedor", en: "A store that isn’t tied to one provider" },
        text: {
          es: "La lógica de venta está separada del almacenamiento. Se puede cambiar de base de datos sin reescribir la tienda.",
          en: "Sales logic is separate from storage. The database can be replaced without rewriting the store.",
        },
      },
      {
        title: { es: "Una app que funciona sin internet", en: "An app that works offline" },
        text: {
          es: "En una planta o en una obra no siempre hay señal. Las lecciones están disponibles aunque no haya conexión.",
          en: "Plants and construction sites don’t always have a signal. Lessons are available even without a connection.",
        },
      },
    ],
    shots: [
      wide({ es: "sisem-sitio", en: "sisem-sitio-en" }, "Portada del sitio de SISEM", "SISEM website home page"),
      wide("sisem-tienda", "Portada de la tienda de SISEM", "SISEM store home page"),
      phone("seguringo-1", "Bienvenida de Seguringo", "Seguringo welcome screen"),
      phone("seguringo-2", "Explicación de cómo funciona Seguringo", "How Seguringo works"),
      phone("seguringo-3", "Elección de la norma con la que empezar", "Choosing which standard to start with"),
    ],
    result: {
      es: "Los tres productos están en línea. Una empresa puede conocer los servicios, consultar el equipo y seguir practicando después del curso sin salir de SISEM.",
      en: "All three products are live. A company can learn about the services, look up equipment and keep practicing after the course without leaving SISEM.",
    },
    figures: [
      { value: "3", label: { es: "Productos en línea", en: "Products live" } },
      { value: "6", label: { es: "Soluciones en un solo sitio", en: "Solutions on one website" } },
      { value: "3 min", label: { es: "De práctica al día en Seguringo", en: "Of daily practice in Seguringo" } },
    ],
  },
  {
    slug: "reyssi-travels",
    project: "Reyssi Travels",
    video: "reyssi",
    seconds: { es: 15, en: 16 },
    lead: {
      es: "El rediseño del sitio de una agencia de viajes para que el destino se vea primero y preguntar cueste un toque.",
      en: "A travel agency website redesigned so the destination comes first and asking takes one tap.",
    },
    role: design,
    stack: ["Node.js", "Express", "JavaScript"],
    links: [
      { label: { es: "Visitar Reyssi Travels", en: "Visit Reyssi Travels" }, href: "https://reyssitravels.com" },
      { label: { es: "Código", en: "Code" }, href: "https://github.com/AndyCG03/reyssi-travels" },
    ],
    problem: {
      es: "Un viaje entra por los ojos y se decide conversando. El sitio tenía que enseñar los destinos con fuerza y llevar a la persona hasta un asesor sin ponerle obstáculos.",
      en: "People fall for a trip with their eyes and decide in conversation. The site had to show destinations with impact and take people to an advisor without getting in their way.",
    },
    work: [
      {
        title: { es: "Los destinos al frente", en: "Destinations up front" },
        text: {
          es: "La portada abre con fotografías a pantalla completa y las promociones aparecen enseguida, cada una con acceso a sus paquetes.",
          en: "The home page opens with full-screen photography, and deals follow right after, each one linked to its packages.",
        },
      },
      {
        title: { es: "Dos idiomas", en: "Two languages" },
        text: {
          es: "Todo el recorrido existe en español y en inglés, y se cambia desde el menú.",
          en: "The whole journey exists in Spanish and English, and you can switch from the menu.",
        },
      },
      {
        title: { es: "El contacto", en: "Getting in touch" },
        text: {
          es: "El botón de WhatsApp acompaña toda la página y el formulario también se envía por ahí.",
          en: "The WhatsApp button stays with you down the page, and the form is sent there too.",
        },
      },
    ],
    decisions: [
      {
        title: { es: "Un servidor sencillo", en: "A simple server" },
        text: {
          es: "El sitio funciona con Node y Express, sin más capas de las que necesita. Es fácil de alojar y de mantener.",
          en: "The site runs on Node and Express, with no more layers than it needs. It’s easy to host and maintain.",
        },
      },
      {
        title: { es: "Cada idioma con su dirección", en: "Each language has its own address" },
        text: {
          es: "Los buscadores reciben la versión en español y en inglés por separado y saben cuál mostrar a cada persona.",
          en: "Search engines get the Spanish and English versions separately and know which one to show each person.",
        },
      },
      {
        title: { es: "Pensado primero para el móvil", en: "Built for phones first" },
        text: {
          es: "Las fotos, los botones y el formulario se diseñaron para usarse con el pulgar y luego crecieron hacia la pantalla grande.",
          en: "Photos, buttons and the form were designed to be used with a thumb, then scaled up to larger screens.",
        },
      },
    ],
    shots: [
      wide({ es: "reyssi-portada", en: "reyssi-portada-en" }, "Portada de Reyssi Travels", "Reyssi Travels home page"),
      wide("reyssi-promociones", "Promociones de viajes", "Travel deals"),
      wide("reyssi-contacto", "Formulario de contacto que se envía por WhatsApp", "Contact form sent through WhatsApp"),
    ],
    result: {
      es: "El sitio está en línea en dos idiomas, con las promociones y el contacto siempre a mano. El código es público.",
      en: "The site is live in two languages, with deals and contact always within reach. The code is public.",
    },
    figures: [
      { value: "2", label: { es: "Idiomas", en: "Languages" } },
      { value: "1", label: { es: "Toque para escribir por WhatsApp", en: "Tap to message on WhatsApp" } },
    ],
  },
  {
    slug: "botforger",
    project: "BotForger",
    video: "botforger",
    seconds: { es: 16, en: 16 },
    lead: {
      es: "Un juego que enseña programación orientada a objetos construyendo robots.",
      en: "A game that teaches object-oriented programming by building robots.",
    },
    role: { es: "Idea, diseño y desarrollo", en: "Concept, design and development" },
    stack: ["Flutter", "Dart"],
    links: [
      { label: { es: "Descargar BotForger", en: "Download BotForger" }, href: "https://github.com/AndyCG03/BotForger-Game/releases/latest" },
    ],
    problem: {
      es: "Clase, objeto y herencia son ideas abstractas, y casi siempre se explican empezando por la definición. Es difícil programar un objeto si antes no te lo imaginas.",
      en: "Class, object and inheritance are abstract ideas, and they’re usually explained starting with the definition. It’s hard to program an object if you can’t picture one first.",
    },
    work: [
      {
        title: { es: "Una metáfora que se puede tocar", en: "A metaphor you can touch" },
        text: {
          es: "Cada plano es una clase y cada robot que forjas, un objeto. Si mejoras el plano, los robots que ya existían no cambian.",
          en: "Every blueprint is a class and every robot you forge is an object. Improve the blueprint and the robots you already built don’t change.",
        },
      },
      {
        title: { es: "39 encargos en siete mundos", en: "39 missions across seven worlds" },
        text: {
          es: "Cada mundo presenta una idea nueva, desde los atributos hasta el polimorfismo, y la pone a trabajar en un problema concreto.",
          en: "Each world introduces a new idea, from attributes to polymorphism, and puts it to work on a concrete problem.",
        },
      },
      {
        title: { es: "Del bloque al código", en: "From blocks to code" },
        text: {
          es: "Programas con bloques y ves el mismo programa en Dart, Python, Java, JavaScript y C#.",
          en: "You program with blocks and see the same program in Dart, Python, Java, JavaScript and C#.",
        },
      },
    ],
    decisions: [
      {
        title: { es: "El error también enseña", en: "Mistakes teach too" },
        text: {
          es: "Cuando algo falla, el juego señala la instrucción y explica por qué. Decir que el paquete pesa demasiado ayuda más que un simple «incorrecto».",
          en: "When something fails, the game points to the instruction and explains why. Saying the package is too heavy helps more than a plain “wrong”.",
        },
      },
      {
        title: { es: "Bloques y código son lo mismo", en: "Blocks and code are the same thing" },
        text: {
          es: "Las dos vistas salen de un único programa. No hay una versión simplificada que luego haya que olvidar.",
          en: "Both views come from a single program. There’s no simplified version to unlearn later.",
        },
      },
      {
        title: { es: "Un solo código para varios sistemas", en: "One codebase for several systems" },
        text: {
          es: "Flutter me permite publicar el mismo juego para Android, Windows y Linux, en cuatro idiomas.",
          en: "Flutter lets me release the same game for Android, Windows and Linux, in four languages.",
        },
      },
    ],
    shots: [
      phone("botforger-nivel-ejecutando", "Un robot ejecuta su programa de bloques", "A robot running its block program"),
      phone("botforger-codigo-clase", "La misma solución escrita en Dart", "The same solution written in Dart"),
      phone("botforger-fallo-explicado", "El juego explica por qué falló una instrucción", "The game explaining why an instruction failed"),
      phone("botforger-polimorfismo-equipo", "Varios robots responden a la misma orden", "Several robots responding to the same order"),
    ],
    result: {
      es: "BotForger se puede descargar para Android, Windows y Linux. Empieza sin pedir conocimientos previos y termina con un examen de 64 preguntas.",
      en: "BotForger is available to download for Android, Windows and Linux. It starts with no prior knowledge and ends with a 64-question exam.",
    },
    figures: [
      { value: "39", label: { es: "Encargos", en: "Missions" } },
      { value: "7", label: { es: "Mundos", en: "Worlds" } },
      { value: "5", label: { es: "Lenguajes de programación", en: "Programming languages" } },
    ],
  },
  {
    slug: "mezia",
    project: "Mezia",
    video: "mezia",
    seconds: { es: 18, en: 17 },
    lead: {
      es: "Una tarjeta en la mesa que abre el menú, el WiFi, las reseñas y los sellos del negocio, sin descargar nada.",
      en: "A card on the table that opens the menu, WiFi, reviews and loyalty stamps, with nothing to download.",
    },
    role: design,
    stack: ["Next.js", "TypeScript", "Supabase", "NFC", "QR"],
    links: [
      { label: { es: "Visitar Mezia", en: "Visit Mezia" }, href: "https://mezia.com.mx" },
      { label: { es: "Probar la demo", en: "Try the demo" }, href: "https://mezia.com.mx/demo" },
    ],
    problem: {
      es: "En un café, el menú, la clave del WiFi y el enlace para dejar una reseña suelen estar en lugares distintos. La tarjeta de sellos es de papel y se queda en casa.",
      en: "In a café, the menu, the WiFi password and the review link tend to live in different places. The stamp card is made of paper and gets left at home.",
    },
    work: [
      {
        title: { es: "La página de la mesa", en: "The table page" },
        text: {
          es: "El cliente acerca el móvil a la tarjeta o escanea el QR y encuentra todo en una página con la imagen del negocio.",
          en: "Customers tap the card with their phone or scan the QR and find everything on one page with the business’s look.",
        },
      },
      {
        title: { es: "Los sellos y la cuenta", en: "Stamps and the bill" },
        text: {
          es: "Junta sellos de fidelidad y calcula cuánto le toca a cada persona al dividir la cuenta.",
          en: "It collects loyalty stamps and works out how much each person owes when splitting the bill.",
        },
      },
      {
        title: { es: "El panel del negocio", en: "The owner’s dashboard" },
        text: {
          es: "Quien lleva el local cambia el menú y las promociones al momento, sin reimprimir nada.",
          en: "Whoever runs the place updates the menu and deals on the spot, with nothing to reprint.",
        },
      },
    ],
    decisions: [
      {
        title: { es: "Sellos que no se pueden copiar", en: "Stamps that can’t be copied" },
        text: {
          es: "El código del mostrador cambia cada minuto y solo el servidor puede sumar un sello. Una foto del código deja de servir enseguida.",
          en: "The code at the counter changes every minute and only the server can add a stamp. A photo of the code soon stops working.",
        },
      },
      {
        title: { es: "Reseñas sin filtro", en: "Unfiltered reviews" },
        text: {
          es: "Cualquier cliente puede llegar a Google, haya salido contento o no. Mezia no aparta las malas opiniones.",
          en: "Any customer can get to Google, happy or not. Mezia doesn’t set bad opinions aside.",
        },
      },
      {
        title: { es: "Cada negocio ve solo lo suyo", en: "Each business sees only its own data" },
        text: {
          es: "Los permisos están en la base de datos, no solo en la pantalla. Un local no puede consultar los clientes de otro.",
          en: "Permissions live in the database, not just on the screen. One business can’t look up another’s customers.",
        },
      },
    ],
    shots: [
      phone("mezia-inicio", "Página de un café con todas las opciones", "A café’s page with every option"),
      phone("mezia-menu", "Menú con precios y filtros", "Menu with prices and filters"),
      phone("mezia-resena", "Pantalla para dejar una reseña", "Review screen"),
      phone("mezia-sellos", "Tarjeta de sellos de fidelidad", "Loyalty stamp card"),
    ],
    result: {
      es: "Mezia está en línea y su demo es pública. Se puede recorrer el Café Aurora desde el móvil, igual que lo haría un cliente sentado a la mesa.",
      en: "Mezia is live and its demo is public. You can explore Café Aurora on your phone just as a customer would from the table.",
    },
    figures: [
      { value: "0", label: { es: "Apps que descargar", en: "Apps to download" } },
      { value: "1 min", label: { es: "Dura cada código de sellos", en: "Before each stamp code changes" } },
    ],
  },
  {
    slug: "ritmografia",
    project: "Ritmografía",
    video: "ritmografia",
    seconds: { es: 12, en: 11 },
    lead: {
      es: "Una app de escritorio para aprender a escribir sin mirar el teclado, al ritmo de tu música.",
      en: "A desktop app for learning to type without looking at the keyboard, to the beat of your music.",
    },
    role: { es: "Cofundador · diseño y desarrollo", en: "Co-founder · design and development" },
    stack: ["Flutter", "Dart", "Windows", "Linux"],
    links: [
      { label: same("Microsoft Store"), href: "https://apps.microsoft.com/detail/9PNQXWFT3RK5" },
      { label: { es: "Windows y Linux", en: "Windows and Linux" }, href: "https://github.com/AndyCG03/ritmografia-releases/releases/latest" },
    ],
    problem: {
      es: "Practicar mecanografía suele ser repetir palabras sueltas contra un cronómetro. Sirve, pero aburre. Queríamos que se pareciera más a tocar un instrumento.",
      en: "Typing practice usually means repeating random words against a timer. It works, but it’s dull. We wanted it to feel more like playing an instrument.",
    },
    work: [
      {
        title: { es: "La canción", en: "The song" },
        text: {
          es: "Escribes cada línea de la letra mientras suena. Si te atrasas, la música se detiene hasta que la terminas.",
          en: "You type each line of the lyrics as it plays. If you fall behind, the music stops until you finish it.",
        },
      },
      {
        title: { es: "El curso", en: "The course" },
        text: {
          es: "Ocho unidades y más de 40 niveles te llevan desde la fila central hasta el teclado completo.",
          en: "Eight units and more than 40 levels take you from the home row to the full keyboard.",
        },
      },
      {
        title: { es: "La práctica progresiva", en: "Progressive practice" },
        text: {
          es: "Las letras se suman poco a poco, a medida que dominas las anteriores.",
          en: "New letters are added little by little, as you master the previous ones.",
        },
      },
    ],
    decisions: [
      {
        title: { es: "Tu música, no la mía", en: "Your music, not mine" },
        text: {
          es: "La app lee la letra incluida en tus archivos, busca versiones sincronizadas y, si no las hay, te deja marcar el ritmo con la barra espaciadora.",
          en: "The app reads lyrics embedded in your files, looks for synced versions and, if there are none, lets you tap the rhythm with the space bar.",
        },
      },
      {
        title: { es: "Sin cuenta y sin conexión", en: "No account, no connection" },
        text: {
          es: "Se instala y se usa. El curso y el progreso funcionan en el propio equipo.",
          en: "Install it and use it. The course and your progress work on your own computer.",
        },
      },
      {
        title: { es: "La pantalla guía los dedos", en: "The screen guides your fingers" },
        text: {
          es: "Cada tecla tiene el color del dedo que le toca. Así no hace falta bajar la vista.",
          en: "Each key takes the color of the finger that should press it, so there’s no need to look down.",
        },
      },
    ],
    shots: [
      wide({ es: "ritmografia-song", en: "ritmografia-song-en" }, "Práctica con la letra de una canción", "Practicing with song lyrics"),
      wide({ es: "ritmografia-learn", en: "ritmografia-learn-en" }, "Unidades y niveles del curso", "Course units and levels"),
      wide({ es: "ritmografia-progress", en: "ritmografia-progress-en" }, "Resumen del progreso", "Progress overview"),
    ],
    result: {
      es: "Ritmografía es gratuita y está publicada en Microsoft Store y para Linux, en español e inglés.",
      en: "Ritmografía is free and available on the Microsoft Store and for Linux, in Spanish and English.",
    },
    figures: [
      { value: "40+", label: { es: "Niveles", en: "Levels" } },
      { value: "8", label: { es: "Unidades", en: "Units" } },
      { value: "2", label: { es: "Idiomas", en: "Languages" } },
    ],
  },
  {
    slug: "assists",
    project: "Assists",
    video: "assists",
    seconds: { es: 16, en: 16 },
    lead: {
      es: "Mi tesis de grado: un asistente que responde con los documentos de una organización sin sacarlos de su infraestructura.",
      en: "My undergraduate thesis: an assistant that answers from an organization’s documents without taking them out of its infrastructure.",
    },
    role: { es: "Tesis de grado · autor", en: "Undergraduate thesis · author" },
    stack: ["FastAPI", "Python", "Flutter", "PostgreSQL", "ChromaDB"],
    links: [
      { label: { es: "Ver el repositorio", en: "View the repository" }, href: "https://github.com/AndyCG03/Trabajo_de_diploma-Andy_Clemente" },
    ],
    problem: {
      es: "Una organización no siempre puede enviar sus documentos internos a un servicio de IA externo. Y encontrar a mano un dato concreto entre muchos archivos lleva tiempo.",
      en: "An organization can’t always send its internal documents to an external AI service. And finding one specific fact by hand among many files takes time.",
    },
    work: [
      {
        title: { es: "Preguntar con palabras normales", en: "Asking in plain words" },
        text: {
          es: "Subes los documentos y haces la pregunta. El asistente busca los fragmentos relacionados y responde a partir de ellos.",
          en: "You upload the documents and ask. The assistant finds the related passages and answers from them.",
        },
      },
      {
        title: { es: "Un asistente para cada equipo", en: "An assistant for each team" },
        text: {
          es: "Cada uno trabaja con sus propios documentos y se puede integrar en la web de quien lo usa.",
          en: "Each one works with its own documents and can be embedded in the team’s own website.",
        },
      },
      {
        title: { es: "Control para quien administra", en: "Control for administrators" },
        text: {
          es: "Hay permisos según el rol y un registro de actividad que no se puede modificar.",
          en: "There are role-based permissions and an activity log that can’t be altered.",
        },
      },
    ],
    decisions: [
      {
        title: { es: "Buscar primero, responder después", en: "Search first, answer second" },
        text: {
          es: "El modelo recibe solo los fragmentos que tienen que ver con la pregunta, no todos los documentos. Así cabe en equipos propios.",
          en: "The model receives only the passages related to the question, not every document. That lets it fit on in-house hardware.",
        },
      },
      {
        title: { es: "Todo en local", en: "Everything local" },
        text: {
          es: "La búsqueda y el modelo de lenguaje se ejecutan en la infraestructura de la organización, sin depender de una API externa.",
          en: "Search and the language model run on the organization’s infrastructure, without relying on an external API.",
        },
      },
      {
        title: { es: "Las preguntas frecuentes van por otra vía", en: "Frequent questions take a shorter path" },
        text: {
          es: "Si la respuesta ya está preparada, no hace falta despertar al modelo. Llega en menos de un segundo.",
          en: "If an answer is already prepared, there’s no need to call the model. It arrives in under a second.",
        },
      },
    ],
    shots: [
      wide("assists-conversacion", "Conversación con un asistente de Assists", "Conversation with an Assists assistant", 658),
      wide("assists-auditoria", "Registro de actividad para administradores", "Activity log for administrators", 658),
    ],
    result: {
      es: "La tesis obtuvo la máxima calificación. En las pruebas, una consulta compleja tardó unos diez segundos, con todo el proceso ejecutándose en local.",
      en: "The thesis received the highest grade. In testing, a complex query took about ten seconds with the whole process running locally.",
    },
    figures: [
      { value: "5/5", label: { es: "Calificación en la defensa", en: "Grade at the thesis defense" } },
      { value: "<1 s", label: { es: "En preguntas frecuentes", en: "For frequent questions" } },
      { value: "≈10 s", label: { es: "En consultas complejas", en: "For complex queries" } },
    ],
  },
];

export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug);
const byProject = new Map(cases.map((c) => [c.project, c.slug]));

/** Path of the case study for a project card, if it has one. */
export function casePath(project: string, locale: keyof Localized) {
  const slug = byProject.get(project);
  return slug && (locale === "es" ? "/es/proyectos/" : "/projects/") + slug;
}

export const base = "https://navaitech.com";
export const email = "hello@navaitech.com";
export const services = [
  {
    slug: "desarrollo-web",
    name: "Desarrollo web",
    title: "Páginas web para empresas",
    summary: "Explica tus servicios, enseña tu trabajo y recibe solicitudes de presupuesto desde el móvil.",
    intro: "Diseño y programo webs para que tus clientes puedan elegir un servicio y dar el siguiente paso, desde pedir precio hasta reservar una clase.",
    example: "De la búsqueda a la reserva",
    story: "Imagina que alguien busca un curso de vela para principiantes. En lugar de enviarlo a un catálogo general, le enseñamos el nivel, el material incluido y las fechas del curso. Si elige un día, esa fecha acompaña a su consulta y la escuela puede responder con una propuesta concreta.",
    steps: [
      ["Contenido y estructura", "Partimos de las preguntas que recibes antes de una venta. Las usamos para decidir qué merece una página propia y qué se puede resolver en la portada."],
      ["Diseño para móvil", "Pruebas una primera versión con tus fotos y textos. Revisamos juntos si se entiende la oferta y si se puede completar la consulta con una mano."],
      ["Publicación y medición", "Configuro títulos, enlaces, mapa del sitio y redirecciones si ya tenías una web. Acordamos cómo distinguir las visitas de las solicitudes recibidas."],
    ],
    question: "¿Puedes renovar mi web sin cambiar de dominio?",
    answer: "Sí. Primero revisamos las direcciones que reciben visitas o tienen enlaces externos. Conservamos las que sigan siendo útiles y redirigimos las que tengan una nueva página equivalente.",
    project: "schedule", reference: "Schedule AI", related: "Consulta cómo se gestionan las clases y los instructores después de la reserva.",
    prompt: "¿Qué servicio vendes y qué quieres que haga quien visite tu web?",
  },
  {
    slug: "software-a-medida",
    name: "Software a medida",
    title: "Software de gestión a medida",
    summary: "Organiza clientes, reservas y tareas en una aplicación que sigue la forma de trabajar de tu equipo.",
    intro: "Desarrollo aplicaciones de gestión para empresas que ya no pueden coordinarse con hojas de cálculo, mensajes y notas sueltas.",
    example: "Un cambio de turno en un hotel",
    story: "Recepción avisa de una avería en una habitación. Mantenimiento ve el aviso, se lo asigna y registra la reparación. Cuando cambia el turno, el siguiente equipo puede ver qué se ha resuelto y qué sigue pendiente sin reconstruir una conversación de WhatsApp.",
    steps: [
      ["Una tarea de principio a fin", "Seguimos un caso real con las personas que intervienen. Definimos quién puede crear, modificar y cerrar cada registro."],
      ["Una versión para probar", "Preparo las pantallas principales con datos de ejemplo. Tu equipo prueba la tarea completa antes de decidir qué informes o funciones añadir."],
      ["Puesta en marcha", "Acordamos qué datos importar, comprobamos los permisos con cada perfil y revisamos las incidencias del primer uso antes de ampliar el acceso."],
    ],
    question: "¿Podemos empezar con un solo departamento?",
    answer: "Sí. Un piloto con un equipo permite descubrir pasos que faltan. Por ejemplo, si una incidencia puede volver a abrirse, lo resolvemos antes de incorporar el resto de departamentos.",
    project: "tesk", reference: "Tesk", related: "Descubre la herramienta que desarrollé para coordinar el trabajo diario de un hotel.",
    prompt: "¿Qué tarea quieres organizar y quién participa en ella?",
  },
  {
    slug: "automatizacion-de-procesos",
    name: "Automatización de procesos",
    title: "Automatización de procesos para empresas",
    summary: "Conecta tu web, tu CRM y tu correo para evitar copiar datos y perder consultas entre herramientas.",
    intro: "Conecto las herramientas de tu empresa para que los datos lleguen a quien los necesita y las excepciones queden a la vista.",
    example: "Una consulta que llega al equipo comercial",
    story: "Un cliente pide precio desde la web. El sistema busca su ficha en el CRM, añade la consulta y asigna una tarea al comercial. Si falta un dato o hay dos clientes con el mismo correo, deja el caso pendiente de revisión antes de modificar la ficha.",
    steps: [
      ["Mapa de tareas repetidas", "Elegimos un proceso frecuente y medimos cuánto tarda. Identificamos qué pasos siguen reglas claras y cuáles necesitan una decisión humana."],
      ["Conexión de herramientas", "Reviso qué permiten las integraciones de tus aplicaciones. Pruebo con registros nuevos, duplicados y datos incompletos antes de activar la conexión."],
      ["Control de errores", "Definimos cómo avisar cuando falle una conexión y cómo retomar una tarea sin duplicarla. Comparamos el tiempo y los errores con el proceso anterior."],
    ],
    question: "¿Y si una herramienta no tiene API?",
    answer: "Reviso si admite exportaciones programadas o ficheros de intercambio. Si exige una intervención manual, la dejamos identificada para que sepas exactamente qué parte se puede automatizar.",
    project: "sales", reference: "Frigola Watersports Sales Factory", related: "Mira un ejemplo de CRM que reúne clientes, disponibilidad y reservas.",
    prompt: "¿Entre qué herramientas copias datos y con qué frecuencia?",
  },
];

export const provider = {
  "@type": "Organization", "@id": base + "/#empresa", name: "NavAI Tech", url: base + "/", email,
  founder: { "@type": "Person", name: "Arnau Frigola" },
};

export function budgetLink(subject: string, prompt: string) {
  return "mailto:" + email + "?subject=" + encodeURIComponent("Presupuesto de " + subject) +
    "&body=" + encodeURIComponent("Hola, Arnau.\n\n" + prompt + "\n\nMi proyecto es ");
}

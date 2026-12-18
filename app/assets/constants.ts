const navLinks = [
  { name: "Proyectos", href: "/gabotto" },
  { name: "Servicios", href: "/servicios" },
  { name: "Estudio", href: "/estudio" },
];

const homeServicios = [
  {
    title: "Diseño Web",
    description:
      "Diseñamos productos digitales desde los conceptos iniciales hasta sistemas escalables. Combinando estrategia de producto, UX y diseño de interfaz, ayudamos a startups y empresas consolidadas a transformar ideas complejas en experiencias claras y fáciles de usar.",
  },
  {
    title: "Marketing Digital",
    description:
      "Diseñamos productos digitales desde los conceptos iniciales hasta sistemas escalables. Combinando estrategia de producto, UX y diseño de interfaz, ayudamos a startups y empresas consolidadas a transformar ideas complejas en experiencias claras y fáciles de usar.",
  },
  {
    title: "Consultoría",
    description:
      "Diseñamos productos digitales desde los conceptos iniciales hasta sistemas escalables. Combinando estrategia de producto, UX y diseño de interfaz, ayudamos a startups y empresas consolidadas a transformar ideas complejas en experiencias claras y fáciles de usar.",
  },
  {
    title: "Desarrollo de Apps",
    description:
      "Diseñamos productos digitales desde los conceptos iniciales hasta sistemas escalables. Combinando estrategia de producto, UX y diseño de interfaz, ayudamos a startups y empresas consolidadas a transformar ideas complejas en experiencias claras y fáciles de usar.",
  },
];

const uniqueTrabajos = [
  {
    titulo: "Joaquin Gabotto",
    descripcion: "Se ha trabajado en el rediseño visual y el sistema de diseño de la plataforma de monetización para creadores de referencia, con especial atención a la comunidad y  la distribución de contenido.",
    imagen: "/joaquin-gabotto.webp",
    link: "/gabotto",
    tecnologias: ["Figma", "React", "Next.js"],
     color: '#32CD32',
     ubicacion: 'Buenos Aires, Argentina'
  },
  {
    titulo: "Microsoft",
    descripcion: "Se ha trabajado en el rediseño visual y el sistema de diseño de la plataforma de monetización para creadores de referencia, con especial atención a la comunidad y  la distribución de contenido.",
    imagen: "/microsoft.webp",
    link: "/microsoft",
    tecnologias: ["Figma", "Vue.js", "Nuxt.js"],
    color: '#0078D4',
    ubicacion: 'Redmond, Washington, USA'
  },
  {
    titulo: "ON3CUP",
    descripcion: "Se ha trabajado en el rediseño visual y el sistema de diseño de la plataforma de monetización para creadores de referencia, con especial atención a la comunidad y  la distribución de contenido.",
    imagen: "/on3cup.webp",
    link: "/on3cup",
    tecnologias: ["Figma", "Vue.js", "Nuxt.js"],
    color: '#5b3df5',
    ubicacion: 'Buenos Aires, Argentina'
  }
]

const socialLinks = [
  { nombre: 'Instagram', url: 'https://instagram.com/', imagen: 'instagram' },
  { nombre: 'Facebook', url: 'https://facebook.com/', imagen: 'facebook' },
  { nombre: 'TikTok', url: 'https://tiktok.com/', imagen: 'tiktok' },
  { nombre: 'YouTube', url: 'https://youtube.com/', imagen: 'youtube' },
  { nombre: 'X', url: 'https://x.com/', imagen: 'x' }
]

const NosotrosLinkedIn = [
  { nombre: 'David Schiro', linkedin: 'david-schiro' , descripcion: 'Fundador y programador principal en UniqueTeam, ultra derecha, amante del ping pong' },
  { nombre: 'SanLean Padelista', linkedin: 'san-lean-padelista' , descripcion: 'Diseñador en UniqueTeam y amante del padel, solo juega padel y diseña interfaces.' },
  { nombre: 'Matias Bermudez', linkedin: 'matias-bermudez' , descripcion: 'Descripción del miembro del equipo mas inutil, odia los gatos y a todo lo que tenga que ver con ellos y los bosteros' }
]


const serviciosCards = [
  {
    titulo: "DISEÑO Y DESARROLLO WEB",
    descripcion: "Nuestros diseñadores y desarrolladores colaboran para crear sitios web y productos que ofrecen experiencias de usuario y funcionalidades excepcionales. Optimizamos la visibilidad en los motores de búsqueda, garantizamos la accesibilidad y maximizamos el rendimiento.",
    imagen: "/disenioydesarrollo1.webp",
    items: ["Sitious Institucionales", "Landing Pages", "Tiendas online", "Diseño UX/UI", "Optimización de velocidad y SEO", "Sitios adaptados a todos los dispositivos", "Rediseño de sitios existentes"]
  },
  {
    titulo: "INTEGRACIONES, AUTOMATIZACIÓN E IA",
    descripcion: "Conectamos tu sitio con las herramientas que utilizás en tu día a día y desarrollamos funcionalidades que simplifican la operación de tu negocio. Automatizamos tareas e incorporamos inteligencia artificial donde pueda aportar valor, buscando que la tecnología se adapte a tu forma de trabajar.",
    imagen: "/integracionia2.webp",
    items: ["Integraciones de pagos online", "Conexión con sistemas de gestión, CRM o planillas", "Automatización de tareas repetitivas", "Funcionalidades y asistentes con IA", "Herramientas internas a medida"]
  },
  {
    titulo: "ANÁLISIS Y MEJORA CONTINUA",
    descripcion: "Conocer cómo utilizan tus clientes el sitio permite entender qué funciona y qué podemos mejorar. Implementamos herramientas de medición, analizamos la información obtenida e identificamos oportunidades para optimizar la experiencia. El objetivo es que cada mejora responda a una necesidad concreta de tu negocio.",
    imagen: "/analisisymejora3.webp",
    items: ["Configuración de herramientas de medición", "Seguimiento de visitas, consultas y conversiones", "Informes con conclusiones y próximos pasos", "Propuestas de mejora"]
  },
  {
    titulo: "INFRAESTRUCTURA CLOUD Y MANTENIMIENTO",
    descripcion: "Trabajamos con infraestructura en la nube para acompañar las necesidades de cada proyecto. Nos ocupamos de la configuración, el mantenimiento y las mejoras técnicas necesarias para que tu solución digital pueda seguir funcionando y evolucionando con el tiempo.",
    imagen: "/infraestructura4.webp",
    items: ["Hosting e infraestructura en la nube (principalmente AWS)", "Dominios, certificados SSL y correos", "Backups y monitoreo", "Actualizaciones y soporte técnico"]
  },
  {
    titulo: "CONTENIDO Y REDES SOCIALES",
    descripcion: "La comunicación de tu negocio continúa después del lanzamiento de tu sitio. Te acompañamos en la actualización de contenidos y la gestión de redes sociales, creando piezas visuales que mantengan una identidad coherente y una comunicación activa con tus clientes.",
    imagen: "/manejoredes5.webp",
    items: ["Actualización de contenidos del sitio", "Gestión de redes sociales", "Piezas gráficas para publicaciones"]
  }
]

const pasosHome = [
  {
    numero: '01',
    titulo: 'Primero, escuchamos',
    descripcion: 'Queremos entender dónde estás y hacia dónde querés ir. Antes de proponer herramientas, identificamos qué necesitás y qué conviene resolver aquí.',
  },
  {
    numero: '02',
    titulo: 'Diseñamos y construimos',
    descripcion: 'Organizamos el trabajo por etapas y compartimos los avances con vos. Así podemos revisar el rumbo del proyecto y mantener cada decisión alineada con los objetivos que definimos juntos.',
  },
  {
    numero: '03',
    titulo: 'Probamos y validamos',
    descripcion: 'Antes del lanzamiento, probamos el sitio y sus funcionalidades junto a vos. Tu participación nos ayuda a comprobar que la experiencia sea clara y que todo responda a lo que necesitás.',
  },
  {
    numero: '04',
    titulo: 'Lanzamos, medimos y mejoramos',
    descripcion: 'Una vez que el proyecto está en marcha, acompañamos de cerca esta etapa inicial, en la que tus clientes empiezan a usarlo. Observamos cómo funciona, analizamos los primeros resultados y brindamos el soporte necesario.',
  },
]
export { navLinks, homeServicios, uniqueTrabajos, socialLinks, NosotrosLinkedIn, serviciosCards, pasosHome };

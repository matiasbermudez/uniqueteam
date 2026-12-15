const navLinks = [
  { name: "Proyectos", href: "/gabotto" },
  { name: "Servicios", href: "/" },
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
export { navLinks, homeServicios, uniqueTrabajos, socialLinks, NosotrosLinkedIn };

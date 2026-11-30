import { youtalkGallery, type ProfileText } from "./base";

export const es: ProfileText = {
  role: "Fullstack Developer · UI/UX",
  location: "Remoto · LATAM",
  availability: "Respondo en menos de 24 h",
  lede: "¡Hey, hola! Qué bueno que pasaste por aquí.",
  bio: [
    "Soy desarrollador fullstack y diseñador UI/UX, y lo que más me emociona es crear cosas que la gente disfruta usar. Me encanta estar en todo el viaje: desde la primera charla con el usuario y el boceto en Figma hasta la base de datos, el deploy y ese momento en que las métricas gritan «¡funcionó!».",
    "Últimamente vivo entre la IA y el producto: integro modelos, armo agentes y diseño interfaces que hacen que todo eso se sienta simple. Brillo en equipos pequeños que se mueven rápido, escribo código que otros disfrutan leer y siempre tengo ganas de aprender algo nuevo. ¿Tienes una idea dando vueltas? Cuéntamela, que seguro la hacemos realidad.",
  ],
  facts: [
    { label: "Enfoque", value: "Producto de punta a punta" },
    { label: "Idiomas", value: "Español, inglés, portugués (intermedio)" },
    { label: "Modalidad", value: "Remoto, freelance o full-time" },
  ],
  experienceLede:
    "Experiencia en UI/UX, integraciones con inteligencia artificial y software AI‑native.",
  experience: {
    solvertic: {
      role: "AI Engineer",
      period: "2026 — presente",
      description:
        "En Solvertic construyo software para una universidad y para un sistema financiero. Trabajo sobre todo en backend, inteligencia artificial e infraestructura: microservicios en Java con Spring Boot, diseñados con arquitectura hexagonal, e integraciones de IA con Spring AI.",
      highlights: [
        "Microservicios en Java y Spring Boot con arquitectura hexagonal (puertos y adaptadores).",
        "Integración de modelos de IA en los servicios con Spring AI.",
        "Infraestructura y despliegue de los servicios de la universidad y del sistema financiero.",
      ],
      tags: [
        "Java",
        "Spring Boot",
        "Spring AI",
        "Arquitectura hexagonal",
        "Microservicios",
      ],
    },
    grazia: {
      role: "Desarrollador Fullstack · AI Engineer · UI/UX",
      period: "2025 — 2026",
      description:
        "Grazia es un creative board de video con IA: genera anuncios cinematográficos, influencers de IA fotorrealistas, contenido UGC y videos inmobiliarios en minutos, para equipos de marketing y e‑commerce. Mi rol cubre el producto de punta a punta: diseño la experiencia, construyo el frontend y el backend, e integro los modelos generativos en una plataforma AI‑native.",
      highlights: [
        "Diseño UI/UX de los flujos de generación de video, imagen, voz y audio.",
        "Integración de modelos de IA generativa: pipelines de generación, colas de trabajo y entrega de medios.",
        "Desarrollo fullstack de funcionalidades del producto, del diseño en Figma al deploy.",
      ],
      tags: ["Next.js", "TypeScript", "Supabase", "IA generativa", "UI/UX"],
    },
    freelance: {
      role: "Desarrollador web freelance",
      company: "Clientes independientes",
      period: "2024 — 2025",
      description:
        "Desarrollo a medida para negocios y emprendedores. Además de sitios web, construí software hecho a la medida: sistemas pensados para el proceso de cada cliente. Entiendo el problema, diseño la interfaz y entrego el producto funcionando.",
      highlights: [
        "Sistemas a medida para cada negocio: paneles de administración, automatizaciones e integraciones, no solo sitios web.",
      ],
    },
  },
  projects: {
    landed: {
      title: "Landed",
      tagline: "Alquilar casa en otro país sin haberla pisado.",
      description:
        "Pisos amueblados de 3 a 24 meses en Lisboa y Oporto para gente que se muda desde el extranjero: búsqueda, visita por video, documentos y contrato, todo online y en tres idiomas. El objetivo: pasar de 3 semanas a 5 días desde la primera consulta hasta el contrato.",
      role: "Producto, UX/UI, design system y desarrollo full-stack, de principio a fin",
      highlights: [
        "Búsqueda por minutos reales en transporte público hasta tu oficina o universidad, con mapa y lista sincronizados.",
        "Precio todo incluido y en tu moneda, con el tipo de cambio diario del BCE.",
        "Visitas por video en tu zona horaria, sin reservas dobles: Postgres lo impide con una exclusion constraint.",
        "Asistente con IA que usa datos reales: recomienda pisos que existen, consulta huecos libres y reserva la visita.",
        "Seguridad de producto: API propia, cookies httpOnly, CSRF y Row Level Security en todas las tablas.",
        "Demo pública con 5 roles, accesible (axe, WCAG 2.1 AA) y pensada primero para el móvil.",
      ],
      stats: [
        { value: "31", label: "Páginas" },
        { value: "44", label: "Endpoints de API" },
        { value: "62", label: "Pantallas en Figma" },
        { value: "3", label: "Idiomas" },
      ],
      note: "Proyecto de portafolio: las casas, personas y empresa de la demo son ficticias. Para probarla: Sign in → Try the demo.",
    },
    museo: {
      title: "Museo Mundi",
      tagline: "Un museo de historia del arte que se recorre haciendo scroll.",
      description:
        "Museo digital gratuito y de código abierto, en español e inglés. Cada movimiento artístico es una sala con obras reales de dominio público, textos breves para cualquier persona, animaciones ligadas al scroll que muestran lo que dice el texto y un laboratorio para entender la idea tocándola.",
      role: "Concepto, dirección de arte, investigación de contenidos y desarrollo, de principio a fin",
      highlights: [
        "26 salas, de la cueva al Surrealismo, cada una con su propia piel de época: paleta, tipografía, textura y cursor.",
        "Un laboratorio por sala: iluminar el bisonte de Altamira con una antorcha, trazar líneas de fuga o ver cómo el ojo mezcla los puntos de Seurat. WebGL2 escrito a mano.",
        "Motor de scroll propio y sin librerías de animación: JavaScript calcula un solo número por sección y el CSS decide qué se mueve.",
        "Solo obras reales: un script consulta las APIs del Met y del Art Institute of Chicago, verifica que sean CC0 y genera las imágenes optimizadas.",
        "Bilingüe con rutas traducidas, accesible con teclado y con movimiento reducido, sin cuentas ni rastreo.",
        "Código abierto (MIT), textos CC BY 4.0 y documentación pensada para personas y para agentes de IA.",
      ],
      stats: [
        { value: "26", label: "Salas" },
        { value: "26", label: "Laboratorios" },
        { value: "159", label: "Obras de dominio público" },
        { value: "2", label: "Idiomas" },
      ],
      note: "Proyecto abierto y en curso. Todas las imágenes son fotografías de obras de dominio público o CC0, con su fuente.",
    },
    youtalk: {
      title: "youTalk",
      gallery: youtalkGallery([
        "youTalk: dices la venta y el negocio lleva la cuenta",
        "El reto: un mostrador lleno y un cuaderno que no da abasto",
        "Primero la voz: dices la venta y la confirmas",
        "Un asistente que crea productos y te avisa qué falta",
        "Encuentra cualquier producto escaneando su etiqueta QR",
        "Un panel en palabras simples que cualquiera entiende",
        "Stock por sucursal, historial completo y un equipo con roles",
        "Pensado para el celular detrás del mostrador",
        "Design system: papel cálido, miel y tinta",
        "Del mostrador a producción, en números",
      ]),
      tagline: "Vender hablando: inventario y ventas con un agente de IA.",
      description:
        "Sistema de gestión de inventario y ventas para comerciantes, con un agente de IA que entiende texto y voz. En vez de buscar productos y llenar formularios con el mostrador lleno, el vendedor dice «vendí dos rollos de tela oveja de 50 metros» y el agente arma la venta para que la confirme.",
      role: "Producto, UX/UI y desarrollo full-stack, incluida la integración de IA por voz",
      highlights: [
        "Ventas por voz en tiempo real con Gemini Live: transcripción en vivo y respuesta hablada.",
        "Un agente con 12 herramientas sobre los datos reales: busca productos aunque digas mal el nombre, registra ventas, entradas y traspasos entre sucursales, anula ventas, crea productos y avisa del stock bajo.",
        "Nada se guarda sin tu confirmación: el agente propone y la persona confirma con la voz o con un botón.",
        "El stock solo cambia mediante funciones SQL que dejan registro de cada movimiento, así las ventas manuales y por voz usan exactamente la misma lógica.",
        "Equipos con cargos (dueño, administrador, empleado), sucursales e invitaciones por código o QR, protegidos con Row Level Security.",
        "Productos con código QR, unidades decimales (metros, rollos, kg) y un panel con gráficos por periodo.",
      ],
      stats: [
        { value: "12", label: "Herramientas del agente" },
        { value: "3", label: "Cargos con permisos" },
        { value: "2", label: "Modos: texto y voz" },
        { value: "6", label: "Migraciones SQL" },
      ],
    },
  },
  stack: [
    {
      name: "Frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "React Native",
      ],
    },
    {
      name: "Backend",
      items: [
        "Node.js",
        "NestJS",
        "PHP",
        "Laravel",
        "WordPress",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "REST / GraphQL",
      ],
    },
    {
      name: "Diseño",
      items: [
        "Figma",
        "Design systems",
        "Prototipado",
        "User research",
        "Accesibilidad",
      ],
    },
    {
      name: "Infra e IA",
      items: ["Docker", "Vercel", "AWS", "CI/CD", "APIs de LLM", "Agentes"],
    },
  ],
};

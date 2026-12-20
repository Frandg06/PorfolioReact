export const data = {
  name: "Francisco Díez Gutiérrez",
  short_name: "Francisco Díez",

  hero_desc1:
    'Software Engineer Full Stack con casi 5 años de experiencia. Especializado en <span className="text-highlighted">backend PHP con Laravel y Symfony</span>, con frontend en <span className="text-highlighted">React, Vue y TypeScript</span>. Construyo y opero productos SaaS propios con clientes reales y uso <span className="text-highlighted">IA aplicada al desarrollo</span> (Claude Code, flujos agénticos) sin bajar el listón de calidad. León, España 🇪🇸.',

  experience: [
    {
      title: "Codeoscopic",
      label: "Actualmente",
      date: "Desde marzo de 2026",
      desc: [
        "Software Engineer en Tesis Broker Manager, el ERP SaaS multiusuario y multicorreduría para la gestión integral de corredurías de seguros: cartera, negocio, gestión documental, informes y automatización de procesos.",
        "Desarrollo funcionalidades de extremo a extremo con Symfony y PHP sobre SQL Server en el backend y Vue 3 en el frontend, además de integraciones con aseguradoras y terceros mediante web services, incluida Verifactu.",
        "Resuelvo incidencias en producción y optimizo consultas SQL Server en procesos críticos de integración. Trabajo con Claude Code y flujos agénticos para implementar, revisar y testear cambios con más velocidad, con autonomía desde el requisito de negocio hasta producción.",
      ],
    },
    {
      title: "SDi",
      label: null,
      date: "Desde enero de 2025 hasta marzo de 2026",
      desc: [
        "Backend Developer con Laravel y Symfony. Resolví los timeouts de una API externa crítica en la confirmación de pagos con Redsys desacoplando las llamadas con colas y reintentos escalonados: los errores por sobrecarga se redujeron casi un 100 % y se evitaron cancelaciones en horas punta.",
        "Reduje aproximadamente un 50 % la latencia de las APIs optimizando el acceso a datos con Eloquent (eager loading, índices y menos lecturas redundantes) y reestructuré la lógica en Actions y Pipelines siguiendo principios SOLID.",
        "Introduje testing con Pest con más del 80 % de cobertura, estandaricé la calidad con PHPStan, Pint y Rector y automaticé la documentación de la API con Scramble, ahorrando unas 4 horas semanales de mantenimiento.",
      ],
    },
    {
      title: "ITGallery",
      label: null,
      date: "Desde junio de 2023 hasta enero de 2025",
      desc: [
        "Full Stack Developer. Desarrollé de extremo a extremo las plataformas de gestión de ARCOmadrid y ARCOLisboa con Laravel, Blade, jQuery y Tailwind CSS.",
        "Mantuve funcionalidades críticas en Laravel (refactorizaciones, rendimiento e integraciones externas), remaqueté pantallas principales desde Figma e introduje testing con PHPUnit, reduciendo incidencias tras cada release.",
        "Automaticé la generación de facturas e informes con PHPDocx. Trabajo diario con Jira, Bitbucket y metodologías ágiles.",
      ],
    },
    {
      title: "Soluciones Smart de Territorio",
      label: null,
      date: "Desde junio de 2022 hasta junio de 2023",
      desc: [
        "Full Stack Developer. Diseñé y desarrollé desde cero el sistema de gestión de Servicios Sociales para una licitación de la Junta de Castilla y León: stack, arquitectura, base de datos, backend y frontend con Laravel, Livewire, Tailwind CSS y PostgreSQL.",
        "Mantenimiento evolutivo de la aplicación de incidencias del Ayuntamiento de León, con optimización del envío masivo de emails para no saturar el servidor de correo. Toma de requisitos y validación de entregables con clientes y equipos externos.",
      ],
    },
    {
      title: "Sica S.A. (Prácticas)",
      label: null,
      date: "Desde marzo de 2022 hasta junio de 2022",
      desc: [
        "Mantenimiento y mejoras en IEC+, sistema de gestión energética en PHP (CodeIgniter): optimización de consultas SQL y refactorización del backend para mejorar rendimiento y mantenibilidad.",
      ],
    },
  ],

  formation: [
    {
      title: "Grado Superior en Desarrollo de Aplicaciones Web (DAW)",
      date: "C.I.F.P. Ponferrada · 2024 – 2026",
      desc: [
        "Desarrollo y mantenimiento de aplicaciones web dinámicas, orientadas a servicios empresariales y usuarios finales.",
      ],
    },
    {
      title: "Grado Superior en Administración de Sistemas Informáticos en Red (ASIR)",
      date: "IES San Andrés · 2020 – 2022",
      desc: [
        "Administración de sistemas cliente‑servidor, redes y seguridad informática. Base que hoy aplico al despliegue y la operación de mis propios productos.",
      ],
    },
    {
      title: "Formación complementaria",
      date: null,
      desc: [
        "Certificado en Esquema Nacional de Seguridad (ENS), Centro Criptológico Nacional (2023).",
        "Despliegue de Laravel y bases de datos en AWS EC2 · React y Tailwind CSS (Udemy).",
      ],
    },
  ],

  projects: [
    {
      title: "Hooky – SaaS para ocio nocturno",
      desc: 'Plataforma para discotecas y eventos: los asistentes escanean un QR, conectan en <span className="text-highlighted">tiempo real</span> sin descargar ninguna app y canjean premios en barra. Backend <span className="text-highlighted">Laravel</span> con colas y caché en <span className="text-highlighted">Redis</span>, dos frontends <span className="text-highlighted">React</span>, WebSockets con <span className="text-highlighted">Laravel Reverb</span> y pagos con <span className="text-highlighted">Stripe</span>, desplegado en VPS con <span className="text-highlighted">Dokploy</span>. Picos de <span className="text-highlighted">2.500 usuarios concurrentes</span> y ~99 % de disponibilidad.',
      url: "https://joinhooky.com",
      images: ["/img/hooky.webp"],
      tags: [
        "Laravel",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "Stripe",
        "Docker",
        "TailwindCSS",
      ],
    },
    {
      title: "Nos Vemos Mañana – Fidelización en Wallet",
      desc: 'SaaS de tarjetas de sellos digitales en <span className="text-highlighted">Apple Wallet y Google Wallet</span> para cafeterías y pequeños negocios, con notificaciones y promociones al móvil del cliente. API <span className="text-highlighted">Laravel</span> con <span className="text-highlighted">Octane</span> (FrankenPHP), panel en <span className="text-highlighted">React + TypeScript</span>, app nativa de escaneo para iOS y Android con <span className="text-highlighted">Capacitor</span>, suscripciones con <span className="text-highlighted">Stripe</span> y landing multidioma en <span className="text-highlighted">Astro</span>.',
      url: "https://www.xn--nosvemosmaana-rkb.es/",
      images: ["/img/nosvemosmanana.webp"],
      tags: [
        "Laravel",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "Stripe",
        "Astro",
        "Docker",
      ],
    },
    {
      title: "Inkadia – Software para tatuadores",
      desc: 'Gestión para estudios de tatuaje: agenda de citas, recordatorios por <span className="text-highlighted">WhatsApp</span>, sincronización con Google Calendar y <span className="text-highlighted">consentimiento informado con firma en el móvil</span>. API <span className="text-highlighted">Laravel</span> con PHPStan nivel 8 y <span className="text-highlighted">Pest</span>, SPA en <span className="text-highlighted">React + TypeScript</span>, app móvil con <span className="text-highlighted">React Native (Expo)</span> y suscripciones con <span className="text-highlighted">Stripe</span>.',
      url: "https://inkadia.es",
      images: ["/img/inkadia.webp"],
      tags: [
        "Laravel",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "Stripe",
        "Astro",
        "Vercel",
      ],
    },
    {
      title: "El Tío Manu – Tienda online",
      desc: 'Tienda online completa para un taller artesano de pajaritas y tirantes, construida sobre un fork de <span className="text-highlighted">Bagisto</span> (e‑commerce open source en <span className="text-highlighted">Laravel</span> y <span className="text-highlighted">Vue</span>). Desarrollé un <span className="text-highlighted">configurador de pajaritas</span> a medida con validación en servidor, pagos con <span className="text-highlighted">Bizum</span> y transferencia, avisos de pedidos por WhatsApp, envíos limitados a la UE, textos legales y despliegue con <span className="text-highlighted">Docker</span> y almacenamiento S3.',
      url: "https://eltiomanu.es",
      images: ["/img/eltiomanu.webp"],
      tags: ["Laravel", "Vue", "MySQL", "TailwindCSS", "Docker", "PHP"],
    },
  ],

  secondary_projects: [
    {
      title: "Receipt.Ai",
      desc: "Sube un ticket, asigna cada producto a tus amigos y reparte los gastos en segundos. Lectura de tickets con la API de OpenAI, frontend en React + TypeScript y backend en Cloudflare Workers con Hono y R2.",
      url: "https://frandg.link/receiptai",
      image: "/img/receiptai.webp",
      tags: ["React", "TypeScript", "OpenAI", "Hono", "Cloudflare"],
    },
    {
      title: "Fran.Link",
      desc: "Acortador de URLs sobre Cloudflare Workers y D1, con Hono como framework. Alias personalizados o hash automático.",
      url: "https://app.frandg.link",
      image: "/img/fran_link_dark.webp",
      tags: ["React", "Hono", "TypeScript", "Cloudflare", "TailwindCSS"],
    },
  ],

  stack: {
    backend: [
      "PHP",
      "Laravel",
      "Symfony",
      "MySQL",
      "PostgreSQL",
      "SQL Server",
      "Redis",
      "Pest",
      "PHPUnit",
      "PHPStan",
      "Rector",
      "Pint",
      "Node.js",
    ],
    frontend: [
      "TypeScript",
      "JavaScript",
      "React",
      "Vue",
      "Astro",
      "Livewire",
      "HTML",
      "CSS",
      "TailwindCSS",
      "TanStack Query",
    ],
    tools: [
      "Claude Code",
      "Codex",
      "Docker",
      "Git",
      "GitHub Actions",
      "Dokploy",
      "Nginx",
      "AWS",
      "Cloudflare",
      "Stripe",
      "Vercel",
    ],
  },

  linkedin: "https://www.linkedin.com/in/francisco-diez-gutierrez-a238041b0/",
  github: "https://github.com/Frandg06",
  email: "mailto:fdiez86@gmail.com",
};

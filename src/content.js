// All the text on the site lives here, in English (en) and Spanish (es).
// Edit this file to change content; src/components only handles layout.

const GITHUB_REPO = 'https://github.com/agustina-orecchia/data-analytics-portfolio';
const repo = (folder) => `${GITHUB_REPO}/tree/main/${folder}`;

// Shared details that are the same in both languages.
export const profile = {
  name: 'Tina Orecchia',
  // The Download CV button only shows when this is set, e.g. '/Tina-Orecchia-CV.pdf'.
  cvFile: null,
  // Illustrated portrait (transparent PNG) in public/images/.
  portrait: '/images/portrait.png',
  email: 'agustina.orecchia@outlook.com',
  linkedin: 'https://www.linkedin.com/in/agustinaorecchia/',
  linkedinLabel: 'linkedin.com/in/agustinaorecchia',
  github: 'https://github.com/agustina-orecchia',
  githubLabel: 'github.com/agustina-orecchia',
  githubRepo: GITHUB_REPO,
};

const projectMedia = {
  ga: { image: '/images/ga_overdue_trend.png', link: repo('dental-ga-waitlist-case'), wide: true },
  fluoride: { image: '/images/dental_pph_by_hhs.png', link: repo('qld-water-fluoridation') },
  battery: { image: '/images/battery_rebate_equity_qld.png', link: repo('home-battery-rebate-equity') },
};

const moreLinks = {
  nlsql: repo('nl-to-sql-evaluation'),
  flu: repo('qld-flu-season-forecast'),
  amba: repo('amba-bus-network-review'),
  fleet: repo('fleet-cost-utilisation-review'),
};

const en = {
  nav: { work: 'Work', how: 'How I work', experience: 'Experience', contact: 'Get in touch', cv: 'Download CV' },
  hero: {
    role: 'Data & Business Analyst',
    location: 'Brisbane, QLD',
    headline: 'Data and business analysis, with a',
    highlight: "clinician's eye for detail.",
    intro:
      'I was a dentist before I became an analyst, and I still examine the data before I trust it. I work in SQL, Databricks, Power BI and Python, on projects from health to energy, operations and transport. Finishing a Master of Business Analytics at KBS.',
    ctaWork: 'See selected work',
    ctaHow: 'How I work',
    portraitAlt: 'Illustrated portrait of Tina Orecchia',
  },
  work: {
    title: 'Selected work',
    githubLink: 'Code and data on GitHub →',
    moreTitle: 'More work',
    onGithub: 'on GitHub',
  },
  featured: [
    {
      id: 'ga',
      tag: 'Business case · Public health',
      title: 'Dental GA waiting lists in Metro South',
      summary:
        '84% of patients are past their clinical target. I sized the problem, traced its root causes and costed four options.',
      soWhat: 'Validate the list before buying capacity: every 10% removed saves about $470k.',
      stack: 'Root cause · Options appraisal · Process mapping · Requirements',
      imageAlt: 'Share of the dental GA waiting list past target, Metro South vs Wide Bay',
    },
    {
      id: 'fluoride',
      tag: 'Analysis · Queensland',
      title: 'Can hospital data see water fluoridation?',
      summary:
        'Not really: 75% of the variation in dental admissions comes from which health service an area sits in.',
      soWhat: "Don't benchmark areas on this indicator without adjusting for the service model.",
      stack: 'Python · Fixed effects · Variance decomposition',
      imageAlt: 'Dental preventable hospitalisations by health service and water supply',
    },
    {
      id: 'battery',
      tag: 'Analysis · Energy policy',
      title: 'Are renters left behind by the battery rebate?',
      summary: 'Renter-heavy postcodes install 33% fewer batteries, even at the same socio-economic level.',
      soWhat: "Renters are a large group the scheme isn't reaching; housing providers hold the most direct lever.",
      stack: 'Python · Census + CER joins · Weighted regression',
      imageAlt: 'Home battery uptake versus share of renters, Queensland postcodes',
    },
  ],
  moreWork: [
    { id: 'nlsql', title: 'Can an LLM answer questions about dental waiting lists?', summary: 'NL-to-SQL evaluation with a semantic layer', meta: 'In progress', highlight: true },
    { id: 'flu', title: "When will Queensland's 2027 flu season peak?", summary: 'Backtested timing forecast for aged care vaccination', meta: 'Python' },
    { id: 'amba', title: 'What a fivefold fare rise did to Buenos Aires buses', summary: 'Smart-card data reconciled to regulator totals within 0.07%', meta: 'SQL · DuckDB' },
    { id: 'fleet', title: 'Is a 122-vehicle fleet the right size?', summary: '$200k a year in savings found across three data sources', meta: 'Simulated data' },
  ],
  how: {
    title: 'How I work',
    intro: 'Real workflows from my roles, described without employer or client details.',
  },
  workflows: [
    {
      id: 'quality',
      tag: 'Data quality',
      title: 'Checking warehouse data against its source',
      steps: [
        'Map each source system to the tables built from it',
        'Write reconciliation checks: counts, totals, completeness, transformations',
        'Schedule them weekly so drift is caught early',
        'Specify each gap for data engineering, then sign the table off',
      ],
      tools: 'Databricks notebooks · SQL · Python',
    },
    {
      id: 'reporting',
      tag: 'Reporting',
      title: "From a manager's question to a daily dashboard",
      steps: [
        'Start from the decision the team lead needs to make',
        'Write user stories with acceptance criteria',
        'Model facts and dimensions with a dedicated date table',
        'Build, review together, and iterate until it is used every day',
      ],
      tools: 'SQL · Databricks dashboards · Power BI',
    },
    {
      id: 'ai',
      tag: 'AI on data',
      title: 'Giving an AI assistant data it can trust',
      steps: [
        'Validate every table the assistant reads against its source',
        'Document metrics and business rules in a semantic layer',
        'Write test questions with known answers and trace every miss',
        'Fix the knowledge base through reviewed pull requests',
      ],
      tools: 'SQL · Semantic layer · Test cases · GitHub',
    },
    {
      id: 'process',
      tag: 'Business analysis',
      title: 'Mapping a process before changing it',
      steps: [
        'Walk through the current process with the people who run it',
        'Draw the as-is map and mark each pain point',
        'Design the to-be, tying every change to a pain point',
        'Give the team a tracker so the new process can be measured',
      ],
      tools: 'Miro · Visio · Excel · Power Automate',
    },
  ],
  experienceTitle: 'Experience',
  experience: [
    { id: 'tc', years: '2025 – now', role: 'Data Analyst', org: 'Trilogy Care' },
    { id: 'cos', years: '2023 – 2025', role: 'Inventory & Operations Analyst', org: 'COS' },
    { id: 'procom', years: '2022 – 2023', role: 'Data Analyst & Power Apps Developer', org: 'PROCOM IT' },
    { id: 'dad', years: '2021 – 2022', role: 'Business Analyst', org: 'DAD Software' },
    { id: 'dentist', years: '2018 – 2021', role: 'Dentist & Practice Owner', org: 'Argentina' },
  ],
  contact: { kicker: 'say hi —', title: "Let's make sense of your data." },
};

const es = {
  nav: { work: 'Proyectos', how: 'Cómo trabajo', experience: 'Experiencia', contact: 'Contacto', cv: 'Descargar CV' },
  hero: {
    role: 'Data & Business Analyst',
    location: 'Brisbane, Australia',
    headline: 'Análisis de datos y de negocio, con',
    highlight: 'mirada clínica para el detalle.',
    intro:
      'Fui odontóloga antes de ser analista y sigo examinando los datos antes de confiar en ellos. Trabajo con SQL, Databricks, Power BI y Python en proyectos de salud, energía, operaciones y transporte. Termino un Master of Business Analytics en KBS.',
    ctaWork: 'Ver proyectos',
    ctaHow: 'Cómo trabajo',
    portraitAlt: 'Retrato ilustrado de Tina Orecchia',
  },
  work: {
    title: 'Proyectos destacados',
    githubLink: 'Código y datos en GitHub →',
    moreTitle: 'Más proyectos',
    onGithub: 'en GitHub',
  },
  featured: [
    {
      id: 'ga',
      tag: 'Business case · Salud pública',
      title: 'Anestesia general dental: listas de espera en Metro South',
      summary:
        'El 84% de los pacientes superó su plazo clínico. Dimensioné el problema, busqué sus causas y costeé cuatro opciones.',
      soWhat: 'Validar la lista antes de comprar capacidad: cada 10% depurado ahorra unos A$470 mil.',
      stack: 'Causa raíz · Opciones · Mapeo de procesos · Requerimientos',
      imageAlt: 'Lista de anestesia general dental fuera de plazo, Metro South vs Wide Bay',
    },
    {
      id: 'fluoride',
      tag: 'Análisis · Queensland',
      title: '¿Se ve la fluoración del agua en los datos hospitalarios?',
      summary:
        'No realmente: el 75% de la variación en internaciones dentales depende del servicio de salud de cada zona.',
      soWhat: 'No comparar zonas con este indicador sin ajustar por modelo de atención.',
      stack: 'Python · Efectos fijos · Descomposición de varianza',
      imageAlt: 'Internaciones dentales evitables por servicio de salud y tipo de agua',
    },
    {
      id: 'battery',
      tag: 'Análisis · Política energética',
      title: '¿El subsidio a baterías deja afuera a los inquilinos?',
      summary:
        'Los códigos postales con más inquilinos instalan 33% menos baterías, aun con el mismo nivel socioeconómico.',
      soWhat: 'El programa no llega a muchos inquilinos; la vivienda social es la palanca más directa.',
      stack: 'Python · Cruces Census + CER · Regresión ponderada',
      imageAlt: 'Adopción de baterías según proporción de inquilinos, Queensland',
    },
  ],
  moreWork: [
    { id: 'nlsql', title: '¿Un LLM puede consultar listas de espera dentales?', summary: 'Evaluación NL-to-SQL con capa semántica', meta: 'En curso', highlight: true },
    { id: 'flu', title: '¿Cuándo llega el pico de gripe 2027 en Queensland?', summary: 'Pronóstico con backtesting para vacunar a tiempo en aged care', meta: 'Python' },
    { id: 'amba', title: 'Colectivos de Buenos Aires tras quintuplicar la tarifa', summary: 'Datos SUBE conciliados con totales oficiales (margen 0,07%)', meta: 'SQL · DuckDB' },
    { id: 'fleet', title: '¿Una flota de 122 vehículos tiene el tamaño justo?', summary: 'A$200 mil de ahorro anual cruzando tres fuentes de datos', meta: 'Datos simulados' },
  ],
  how: {
    title: 'Cómo trabajo',
    intro: 'Flujos reales de mis roles, sin detalles de empleadores ni clientes.',
  },
  workflows: [
    {
      id: 'quality',
      tag: 'Calidad de datos',
      title: 'Validar datos del warehouse contra su origen',
      steps: [
        'Mapear cada sistema de origen con sus tablas',
        'Escribir controles: conteos, totales, completitud y transformaciones',
        'Programarlos semanalmente para detectar desvíos',
        'Especificar cada faltante para data engineering y aprobar la tabla',
      ],
      tools: 'Notebooks de Databricks · SQL · Python',
    },
    {
      id: 'reporting',
      tag: 'Reporting',
      title: 'De la pregunta de un manager a un dashboard diario',
      steps: [
        'Partir de la decisión que debe tomar el líder',
        'Escribir user stories con criterios de aceptación',
        'Modelar hechos y dimensiones con tabla de fechas',
        'Construir, revisar juntos e iterar hasta el uso diario',
      ],
      tools: 'SQL · Dashboards de Databricks · Power BI',
    },
    {
      id: 'ai',
      tag: 'IA sobre datos',
      title: 'Datos confiables para un asistente de IA',
      steps: [
        'Validar contra el origen cada tabla que lee',
        'Documentar métricas y reglas en una capa semántica',
        'Escribir preguntas de prueba y rastrear cada error',
        'Corregir la base de conocimiento con pull requests revisados',
      ],
      tools: 'SQL · Capa semántica · Casos de prueba · GitHub',
    },
    {
      id: 'process',
      tag: 'Análisis de negocio',
      title: 'Mapear un proceso antes de cambiarlo',
      steps: [
        'Recorrer el proceso con quienes lo ejecutan',
        'Dibujar el as-is y marcar cada punto de dolor',
        'Diseñar el to-be, ligando cada cambio a un dolor',
        'Dejar un tracker para medir el nuevo proceso',
      ],
      tools: 'Miro · Visio · Excel · Power Automate',
    },
  ],
  experienceTitle: 'Experiencia',
  experience: [
    { id: 'tc', years: '2025 – hoy', role: 'Data Analyst', org: 'Trilogy Care' },
    { id: 'cos', years: '2023 – 2025', role: 'Inventory & Operations Analyst', org: 'COS' },
    { id: 'procom', years: '2022 – 2023', role: 'Data Analyst & Power Apps Developer', org: 'PROCOM IT' },
    { id: 'dad', years: '2021 – 2022', role: 'Business Analyst', org: 'DAD Software' },
    { id: 'dentist', years: '2018 – 2021', role: 'Odontóloga y dueña de consultorio', org: 'Argentina' },
  ],
  contact: { kicker: 'hola —', title: 'Hablemos de tus datos.' },
};

// Attach the shared images and links to each language's project text.
const withMedia = (lang) => ({
  ...lang,
  featured: lang.featured.map((p) => ({ ...p, ...projectMedia[p.id] })),
  moreWork: lang.moreWork.map((p) => ({ ...p, link: moreLinks[p.id] })),
});

export const content = { en: withMedia(en), es: withMedia(es) };

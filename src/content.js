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
        '84% of patients are past their clinical target. I sized the problem, costed four options and recommend validating the list before buying more theatre capacity.',
      stack: 'Root cause · Options appraisal · Process mapping · Requirements',
      imageAlt: 'Share of the dental GA waiting list past target, Metro South vs Wide Bay',
    },
    {
      id: 'fluoride',
      tag: 'Analysis · Queensland',
      title: 'Can hospital data see water fluoridation?',
      summary:
        'Not really: 75% of the variation in dental admissions comes from which health service an area sits in.',
      stack: 'Python · Fixed effects · Variance decomposition',
      imageAlt: 'Dental preventable hospitalisations by health service and water supply',
    },
    {
      id: 'battery',
      tag: 'Analysis · Energy policy',
      title: 'Are renters left behind by the battery rebate?',
      summary: 'Renter-heavy postcodes install 33% fewer batteries, even at the same socio-economic level.',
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
      'Fui odontóloga antes de ser analista, y sigo examinando los datos antes de confiar en ellos. Trabajo con SQL, Databricks, Power BI y Python, en proyectos de salud, energía, operaciones y transporte. Estoy terminando un Master of Business Analytics en KBS.',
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
      title: 'Listas de espera de anestesia general dental en Metro South',
      summary:
        'El 84% de los pacientes ya superó su plazo clínico. Dimensioné el problema, costeé cuatro opciones y recomiendo validar la lista antes de comprar más capacidad de quirófano.',
      stack: 'Causa raíz · Evaluación de opciones · Mapeo de procesos · Requerimientos',
      imageAlt: 'Porcentaje de la lista de anestesia general dental fuera de plazo, Metro South vs Wide Bay',
    },
    {
      id: 'fluoride',
      tag: 'Análisis · Queensland',
      title: '¿Los datos hospitalarios reflejan la fluoración del agua?',
      summary:
        'No realmente: el 75% de la variación en internaciones dentales depende del servicio de salud al que pertenece cada zona.',
      stack: 'Python · Efectos fijos · Descomposición de varianza',
      imageAlt: 'Hospitalizaciones dentales evitables por servicio de salud y tipo de agua',
    },
    {
      id: 'battery',
      tag: 'Análisis · Política energética',
      title: '¿El subsidio a baterías deja atrás a los inquilinos?',
      summary:
        'Los códigos postales con más inquilinos instalan un 33% menos de baterías, incluso con el mismo nivel socioeconómico.',
      stack: 'Python · Cruces Census + CER · Regresión ponderada',
      imageAlt: 'Adopción de baterías domésticas según proporción de inquilinos, códigos postales de Queensland',
    },
  ],
  moreWork: [
    { id: 'nlsql', title: '¿Puede un LLM responder preguntas sobre listas de espera dentales?', summary: 'Evaluación de NL-to-SQL con una capa semántica', meta: 'En curso', highlight: true },
    { id: 'flu', title: '¿Cuándo será el pico de la gripe 2027 en Queensland?', summary: 'Pronóstico validado con backtesting para planificar la vacunación en aged care', meta: 'Python' },
    { id: 'amba', title: 'Qué le hizo a los colectivos de Buenos Aires una tarifa cinco veces más cara', summary: 'Datos de la SUBE conciliados con los totales oficiales con un margen del 0,07%', meta: 'SQL · DuckDB' },
    { id: 'fleet', title: '¿Una flota de 122 vehículos tiene el tamaño correcto?', summary: 'US$200 mil anuales de ahorro detectados cruzando tres fuentes de datos', meta: 'Datos simulados' },
  ],
  how: {
    title: 'Cómo trabajo',
    intro: 'Flujos de trabajo reales de mis roles, descritos sin detalles de empleadores ni clientes.',
  },
  workflows: [
    {
      id: 'quality',
      tag: 'Calidad de datos',
      title: 'Validar los datos del warehouse contra su origen',
      steps: [
        'Mapear cada sistema de origen con las tablas que se construyen a partir de él',
        'Escribir controles de conciliación: conteos, totales, completitud y transformaciones',
        'Programarlos semanalmente para detectar desvíos a tiempo',
        'Especificar cada faltante para data engineering y luego aprobar la tabla',
      ],
      tools: 'Notebooks de Databricks · SQL · Python',
    },
    {
      id: 'reporting',
      tag: 'Reporting',
      title: 'De la pregunta de un manager a un dashboard de uso diario',
      steps: [
        'Partir de la decisión que necesita tomar el líder del equipo',
        'Escribir user stories con criterios de aceptación',
        'Modelar hechos y dimensiones con una tabla de fechas propia',
        'Construir, revisar en conjunto e iterar hasta que se use todos los días',
      ],
      tools: 'SQL · Dashboards de Databricks · Power BI',
    },
    {
      id: 'ai',
      tag: 'IA sobre datos',
      title: 'Darle a un asistente de IA datos confiables',
      steps: [
        'Validar contra el origen cada tabla que lee el asistente',
        'Documentar métricas y reglas de negocio en una capa semántica',
        'Escribir preguntas de prueba con respuesta conocida y rastrear cada error',
        'Corregir la base de conocimiento mediante pull requests revisados',
      ],
      tools: 'SQL · Capa semántica · Casos de prueba · GitHub',
    },
    {
      id: 'process',
      tag: 'Análisis de negocio',
      title: 'Mapear un proceso antes de cambiarlo',
      steps: [
        'Recorrer el proceso actual con las personas que lo ejecutan',
        'Dibujar el mapa as-is y marcar cada punto de dolor',
        'Diseñar el to-be, vinculando cada cambio a un punto de dolor',
        'Darle al equipo un tracker para poder medir el nuevo proceso',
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
    { id: 'dentist', years: '2018 – 2021', role: 'Odontóloga y titular de consultorio', org: 'Argentina' },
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

// Case study pages, one per featured project, in English (en) and Spanish (es).
// Every figure comes from the project's README on GitHub.

const REPO = 'https://github.com/agustina-orecchia/data-analytics-portfolio/tree/main';

const shared = {
  ga: {
    slug: 'dental-ga-waitlist',
    repo: `${REPO}/dental-ga-waitlist-case`,
    images: ['/images/ga_overdue_trend.png', '/images/ga_months_to_clear.png', '/images/prototype_worklist.png'],
  },
  fluoride: {
    slug: 'water-fluoridation',
    repo: `${REPO}/qld-water-fluoridation`,
    images: ['/images/dental_pph_by_hhs.png', '/images/ga_waiting_list.png'],
  },
  battery: {
    slug: 'battery-rebate-renters',
    repo: `${REPO}/home-battery-rebate-equity`,
    images: ['/images/battery_rebate_equity_qld.png'],
  },
};

const en = {
  ga: {
    eyebrow: 'Business case · Public health',
    title: 'Dental GA waiting lists in Metro South',
    question: "Why are 84% of Metro South's dental general anaesthetic patients past their clinical target, and what would it cost to fix?",
    context:
      'Some dental treatment can only be done under general anaesthetic: young children with extensive decay, and adults with disability who cannot be treated in the chair. I worked this through the way a business analyst would for a health service executive, using public data only.',
    data: [
      'Queensland Health public dental waiting lists: 34 releases, Jul 2021 to Dec 2025',
      'IHACPA national efficient price and AR-DRG weight to cost each GA episode',
      'Queensland Health wage rates to cost a waitlist officer',
    ],
    approach: [
      'Sized the problem: list size, overdue share and how long it would take to clear at the current rate',
      'Benchmarked against Wide Bay, the best performer, and found the headline measure is not comparable between services',
      'Ran root cause analysis, mapped the current and future process and wrote a requirements backlog',
      'Costed four options and built a prototype worklist for the booking team',
    ],
    validation: [
      'Costed each GA episode from the national efficient price: $5,789 ($7,258 × AR-DRG D40Z weight 0.7976)',
      'Added a category-neutral measure (share waiting 12+ months) so services can be compared fairly',
    ],
    findings: [
      'Metro South has 811 patients past target, 44% of all overdue patients in Queensland',
      '397 patients who should be treated within 3 months have waited more than 15',
      'At its current surplus of about 7 patients a month, clearing the backlog would take almost 10 years',
      "Wide Bay's 8% looks strong, but its list more than doubled in two years and will not hold without action",
    ],
    soWhat:
      'Validate and re-triage the list first, then buy the capacity that is left. Every 10% of overdue patients removed through validation saves about $470k of purchased capacity.',
    limitations: [
      'Desk-based: no stakeholders were interviewed, so every process finding is a hypothesis',
      'The validation rate is the biggest unknown in the case',
    ],
    next: 'Run the discovery questions with the booking team and measure how many patients validation actually removes.',
    imageAlts: [
      'Share of the GA list past target, Metro South vs Wide Bay',
      'Months needed to treat the current list',
      'Prototype weekly worklist for the booking team',
    ],
  },
  fluoride: {
    eyebrow: 'Analysis · Queensland',
    title: 'Can hospital data see water fluoridation?',
    question:
      'Do areas without fluoridated water have higher rates of preventable dental hospitalisations, and if not, what drives the variation?',
    context:
      'Queensland councils have decided on fluoridation since 2012, and by December 2022 50 of 77 had no fluoridated supply. Both sides of the debate point to dental admissions as evidence, so I tested whether that evidence can carry the argument.',
    data: [
      'AIHW preventable hospitalisations for dental conditions, 82 SA3 areas, 2020-22',
      'Queensland Health list of the 50 councils without fluoridated water',
      'ABS mesh blocks, SEIFA and remoteness to build exposure and controls',
      'Queensland Health dental waiting lists, 2016-2025',
    ],
    approach: [
      'Allocated 71,862 mesh blocks to areas and councils to measure who lives without fluoridated water',
      'Added socio-economic disadvantage and remoteness as controls',
      'Compared like with like, then estimated four weighted models with bootstrap intervals',
      'Decomposed the variation to see what actually explains admission rates',
    ],
    validation: [
      'Mesh block allocation accounts for 99.7% of the 2021 Census population',
      'Flagged that council-level exposure understates the true share without fluoride (19.7% vs about 28%)',
    ],
    findings: [
      '75% of the variation in dental admissions is explained by which health service an area belongs to',
      'Fluoridation, disadvantage and remoteness together explain 25%; fluoridation alone, 3%',
      'Rockhampton and Gladstone stopped fluoridating at the same time, yet their admission rates differ by 53% (666 vs 434 per 100,000)',
    ],
    soWhat:
      'Health services should not benchmark areas on this indicator without adjusting for the service model, and councils cannot settle the fluoride question with hospital data either way.',
    limitations: [
      'Ecological design: area rates cannot show which individuals drank fluoridated water',
      'Only all-ages rates are published, which dilutes an effect that acts mostly on children',
    ],
    next: 'Use child-specific admissions or school dental data, and set a baseline now for the councils that voted to stop in 2025.',
    imageAlts: [
      'Dental preventable hospitalisations by health service and water supply',
      'Dental general anaesthetic waiting list over time',
    ],
  },
  battery: {
    eyebrow: 'Analysis · Energy policy',
    title: 'Are renters left behind by the battery rebate?',
    question:
      'Do postcodes with more renters miss out on the Cheaper Home Batteries rebate, even at the same socio-economic level?',
    context:
      'The federal rebate has subsidised more than half a million home batteries since July 2025. Earlier analysis showed uptake skews to wealthier areas; this project asks whether renting matters on its own.',
    data: [
      'Clean Energy Regulator battery installations by postcode and month',
      'ABS Census 2021: tenure, landlord type and dwelling structure',
      'ABS SEIFA 2021 socio-economic index',
    ],
    approach: [
      'Measured uptake per 1,000 separate houses, since apartments rarely qualify',
      'Compared postcodes above and below the median renter share within each socio-economic decile',
      'Estimated a weighted regression controlling for socio-economic status',
      'Split renters into private rentals, social housing and shared houses',
    ],
    validation: [
      "Reproduced the Australian Energy Council's published split: 41.3% vs 41.0% of installs in the top three deciles",
      'Robustness check without postcodes above 50% renters (mostly remote and mining towns): the effect holds at -11%',
    ],
    findings: [
      'Renter-heavy postcodes install 33% fewer batteries (66.8 vs 99.3 per 1,000 houses)',
      'Renter-heavy postcodes trail in 8 of 10 socio-economic deciles',
      'The gap is about four times steeper in social housing than in private rentals',
      'April 2026 was the record month (87,128 installs): the last month before the rebate was cut on 1 May',
    ],
    soWhat:
      'Renters are a large group the scheme is not reaching. Energy retailers and virtual power plant operators have a market to win, and housing providers hold the most direct lever: their own stock.',
    limitations: [
      'Area-level, not household-level: it cannot confirm which households installed',
      'Tenure comes from the 2021 Census; the 2026 results are not yet published',
    ],
    next: 'Re-run with the 2026 Census, and track social housing postcodes separately, since that is where the gap is steepest.',
    imageAlts: ['Battery uptake versus share of renters, Queensland postcodes'],
  },
  ui: {
    back: '← Back to all work',
    question: 'The question',
    context: 'Context',
    data: 'Data',
    approach: 'Approach',
    validation: 'How I checked it',
    findings: 'What I found',
    soWhat: 'So what',
    limitations: 'Limitations',
    next: "What I'd do next",
    repo: 'Code, data and full documentation on GitHub →',
    readMore: 'Read the case study →',
  },
};

const es = {
  ga: {
    eyebrow: 'Business case · Salud pública',
    title: 'Anestesia general dental: listas de espera en Metro South',
    question:
      '¿Por qué el 84% de los pacientes de anestesia general dental de Metro South superó su plazo clínico, y cuánto costaría resolverlo?',
    context:
      'Algunos tratamientos dentales solo pueden hacerse con anestesia general: niños con caries extensas y adultos con discapacidad que no pueden atenderse en el sillón. Lo trabajé como lo haría una analista de negocio para la dirección de un servicio de salud, solo con datos públicos.',
    data: [
      'Listas de espera dentales de Queensland Health: 34 publicaciones, jul 2021 a dic 2025',
      'Precio eficiente nacional (IHACPA) y peso AR-DRG para costear cada episodio',
      'Escalas salariales de Queensland Health para costear un puesto administrativo',
    ],
    approach: [
      'Dimensioné el problema: tamaño de la lista, porcentaje fuera de plazo y tiempo para vaciarla',
      'Comparé con Wide Bay, el mejor desempeño, y vi que el indicador oficial no es comparable entre servicios',
      'Hice análisis de causa raíz, mapeé el proceso actual y futuro y escribí el backlog de requerimientos',
      'Costeé cuatro opciones y armé un prototipo de lista de trabajo para el equipo de turnos',
    ],
    validation: [
      'Costeé cada episodio con el precio eficiente nacional: A$5.789 (A$7.258 × peso AR-DRG D40Z 0,7976)',
      'Sumé una medida neutral a la categoría (espera de 12+ meses) para comparar servicios de forma justa',
    ],
    findings: [
      'Metro South tiene 811 pacientes fuera de plazo, el 44% de todos los de Queensland',
      '397 pacientes que deberían atenderse en 3 meses llevan más de 15 esperando',
      'Con su excedente actual de unos 7 pacientes por mes, vaciar el atraso llevaría casi 10 años',
      'El 8% de Wide Bay parece bueno, pero su lista se duplicó con creces en dos años y no se va a sostener sin acción',
    ],
    soWhat:
      'Primero validar y re-categorizar la lista, y después comprar la capacidad que falte. Cada 10% de pacientes que la validación saca de la lista ahorra unos A$470 mil en capacidad.',
    limitations: [
      'Es un análisis de escritorio: no hubo entrevistas, así que cada hallazgo de proceso es una hipótesis',
      'La tasa de validación es la mayor incógnita del caso',
    ],
    next: 'Llevar las preguntas de relevamiento al equipo de turnos y medir cuántos pacientes saca realmente la validación.',
    imageAlts: [
      'Lista de anestesia general fuera de plazo, Metro South vs Wide Bay',
      'Meses necesarios para atender la lista actual',
      'Prototipo de lista de trabajo semanal para el equipo de turnos',
    ],
  },
  fluoride: {
    eyebrow: 'Análisis · Queensland',
    title: '¿Se ve la fluoración del agua en los datos hospitalarios?',
    question:
      '¿Las zonas sin agua fluorada tienen más internaciones dentales evitables? Y si no, ¿qué explica la variación?',
    context:
      'Desde 2012 los municipios de Queensland deciden si fluorar el agua, y en diciembre de 2022 50 de 77 no tenían agua fluorada. Ambos lados del debate citan las internaciones dentales como prueba, así que analicé si esa prueba alcanza.',
    data: [
      'AIHW: internaciones dentales evitables, 82 áreas SA3, 2020-22',
      'Lista de Queensland Health de los 50 municipios sin agua fluorada',
      'ABS: mesh blocks, SEIFA y lejanía para medir exposición y controles',
      'Listas de espera dentales de Queensland Health, 2016-2025',
    ],
    approach: [
      'Asigné 71.862 mesh blocks a áreas y municipios para medir quién vive sin agua fluorada',
      'Agregué nivel socioeconómico y lejanía como controles',
      'Comparé casos equivalentes y estimé cuatro modelos ponderados con intervalos por bootstrap',
      'Descompuse la variación para ver qué explica realmente las internaciones',
    ],
    validation: [
      'La asignación de mesh blocks cubre el 99,7% de la población del Censo 2021',
      'Señalé que la exposición por municipio subestima la población sin flúor (19,7% vs ~28%)',
    ],
    findings: [
      'El 75% de la variación en internaciones dentales depende del servicio de salud de cada zona',
      'Fluoración, nivel socioeconómico y lejanía juntos explican el 25%; la fluoración sola, el 3%',
      'Rockhampton y Gladstone dejaron de fluorar al mismo tiempo, pero sus tasas de internación difieren un 53% (666 vs 434 cada 100.000)',
    ],
    soWhat:
      'Los servicios de salud no deberían comparar zonas con este indicador sin ajustar por modelo de atención, y los municipios no pueden resolver el debate del flúor con datos hospitalarios.',
    limitations: [
      'Diseño ecológico: las tasas por zona no muestran quién tomó agua fluorada',
      'Solo se publican tasas para todas las edades, lo que diluye un efecto que actúa sobre todo en niños',
    ],
    next: 'Usar internaciones infantiles o datos del programa dental escolar, y fijar ya una línea de base en los municipios que votaron dejar de fluorar en 2025.',
    imageAlts: [
      'Internaciones dentales evitables por servicio de salud y tipo de agua',
      'Evolución de la lista de espera de anestesia general dental',
    ],
  },
  battery: {
    eyebrow: 'Análisis · Política energética',
    title: '¿El subsidio a baterías deja afuera a los inquilinos?',
    question:
      '¿Los códigos postales con más inquilinos acceden menos al subsidio Cheaper Home Batteries, aun con el mismo nivel socioeconómico?',
    context:
      'El subsidio federal financió más de medio millón de baterías desde julio de 2025. Análisis previos mostraron que se concentra en zonas más ricas; este proyecto pregunta si alquilar importa por sí solo.',
    data: [
      'Clean Energy Regulator: instalaciones de baterías por código postal y mes',
      'Censo ABS 2021: tenencia, tipo de propietario y tipo de vivienda',
      'Índice socioeconómico SEIFA 2021 (ABS)',
    ],
    approach: [
      'Medí la adopción cada 1.000 casas, porque los departamentos casi nunca califican',
      'Comparé códigos postales por encima y por debajo de la mediana de inquilinos dentro de cada decil socioeconómico',
      'Estimé una regresión ponderada controlando por nivel socioeconómico',
      'Separé a los inquilinos en alquiler privado, vivienda social y casas compartidas',
    ],
    validation: [
      'Reproduje el análisis publicado por el Australian Energy Council: 41,3% vs 41,0% de instalaciones en los tres deciles más altos',
      'Prueba de robustez sin códigos postales con más de 50% de inquilinos (sobre todo pueblos remotos y mineros): el efecto se mantiene en -11%',
    ],
    findings: [
      'Los códigos postales con más inquilinos instalan 33% menos baterías (66,8 vs 99,3 cada 1.000 casas)',
      'Quedan atrás en 8 de 10 deciles socioeconómicos',
      'La brecha es unas cuatro veces mayor en vivienda social que en alquiler privado',
      'Abril de 2026 fue el mes récord (87.128 instalaciones): el último antes del recorte del subsidio el 1 de mayo',
    ],
    soWhat:
      'Los inquilinos son un grupo grande al que el programa no llega. Las energéticas y los operadores de centrales virtuales tienen un mercado por ganar, y los proveedores de vivienda social, la palanca más directa: sus propias casas.',
    limitations: [
      'Es a nivel de zona, no de hogar: no confirma qué hogares instalaron',
      'La tenencia viene del Censo 2021; los resultados de 2026 todavía no se publicaron',
    ],
    next: 'Repetirlo con el Censo 2026 y seguir aparte los códigos postales con vivienda social, donde la brecha es mayor.',
    imageAlts: ['Adopción de baterías según proporción de inquilinos, Queensland'],
  },
  ui: {
    back: '← Volver a proyectos',
    question: 'La pregunta',
    context: 'Contexto',
    data: 'Datos',
    approach: 'Enfoque',
    validation: 'Cómo lo validé',
    findings: 'Qué encontré',
    soWhat: 'Y entonces',
    limitations: 'Limitaciones',
    next: 'Qué haría después',
    repo: 'Código, datos y documentación completa en GitHub →',
    readMore: 'Leer el caso →',
  },
};

const build = (lang) => {
  const out = { ui: lang.ui, bySlug: {}, byId: {} };
  Object.keys(shared).forEach((id) => {
    const cs = { id, ...shared[id], ...lang[id] };
    out.bySlug[cs.slug] = cs;
    out.byId[id] = cs;
  });
  return out;
};

export const caseStudies = { en: build(en), es: build(es) };

// Contenido de los casos de estudio (textos e imágenes). La apariencia vive en caseThemes.ts.

export interface ProjectData {
    title: string;
    subtitle: string;
    heroImage: string;
    overview: string;
    problem: string;
    metadata: Record<string, string>;
    personas: {
        name: string;
        role: string;
        goals: string;
        frustrations: string;
        phrase?: string;
    }[];
    process: {
        title: string;
        desc: string;
    }[];
    outcomes: {
        label?: string;
        text: string;
    }[];
    sectionLabels?: {
        challenge?: string;
        pivot?: string;
        process?: string;
        gallery?: string;
    };
    pivotLabels?: {
        hypothesis?: string;
        insight?: string;
        solution?: string;
    };
    galleryIntro?: string;
    reflection?: {
        title: string;
        text: string;
    };
    showTestimonial?: boolean;
    seo?: {
        title?: string;
        description?: string;
        image?: string;
    };
    testimonial: {
        title: string;
        text: string;
        author: string;
        authorInitials: string;
        company: string;
    };
    liveUrl?: string;
    pivot?: {
        hypothesis: string;
        insight: string;
        solution: string;
    };
    gallery?: {
        image: string;
        title: string;
        category: string;
        aspectRatio?: 'video' | 'portrait' | 'square';
    }[];
}

export const PROJECTS_DATA: Record<string, ProjectData> = {
    "ecovis": {
        title: "Ecovis México: De sitio corporativo a herramienta comercial",
        subtitle: "Rediseño de un sitio B2B para comunicar mejor el valor de sus soluciones y facilitar el contacto con nuevos prospectos.",
        heroImage: "/projects/ecovis/b2b-leads.png",
        overview: "Años después de haber desarrollado el primer sitio de Ecovis, el equipo de Marketing volvió a contactarme por algunos problemas con el blog. La solicitud parecía puntual, pero al revisar el sitio completo encontré un problema mayor:",
        problem: "años de modificaciones habían dejado navegaciones diferentes, estilos inconsistentes, problemas de rendimiento y una experiencia fragmentada entre páginas. La oportunidad dejó de ser reparar el blog y pasó a ser replantear cómo Ecovis utilizaba su sitio para presentar sus soluciones y generar oportunidades comerciales.",
        metadata: {
            Industry: "Industrial / Energía",
            "My Role": "Product Designer & Webflow Developer",
            Deliverables: "UX/UI, Information Architecture, Web Design",
            Timeline: "Rediseño"
        },
        sectionLabels: {
            challenge: "Un sitio que había crecido sin una dirección clara.",
            pivot: "Entender qué necesitaba comunicar el sitio.",
            process: "Cómo tomó forma.",
            gallery: "Evidencia visual."
        },
        pivotLabels: {
            hypothesis: "Lo que tenía",
            insight: "Lo que aprendí",
            solution: "La oportunidad"
        },
        pivot: {
            hypothesis: "El sitio estaba centrado principalmente en Ecovis: quiénes eran, qué fabricaban y las características técnicas de sus soluciones.",
            insight: "En una sesión con Marketing entendí mejor cómo ocurría la decisión de compra: quien investigaba y preparaba una propuesta no siempre era quien tomaba la decisión final dentro de la empresa.",
            solution: "Ecovis ya tenía argumentos comerciales fuertes: ahorro, eficiencia energética y resultados de sus soluciones. La propuesta fue llevar ese valor al frente de la experiencia y facilitar el camino desde entender una solución hasta contactar al equipo."
        },
        personas: [
            {
                name: "Comprador Industrial",
                role: "Director de Operaciones / Compras B2B",
                phrase: "Necesito validar la viabilidad técnica y cotizar rápidamente sin perder tiempo en sitemaps obsoletos.",
                goals: "Encontrar soluciones de eficiencia energética y seguridad rápidamente. Evaluar viabilidad técnica sin fricciones.",
                frustrations: "Sitios web que parecen catálogos estáticos. Fricción excesiva para contactar a ventas o solicitar cotizaciones."
            }
        ],
        process: [
            {
                title: "01 — Entender el proceso comercial",
                desc: "Trabajé con la responsable de Marketing para entender qué tipo de empresas buscaba Ecovis, quién investigaba sus soluciones y quién participaba en la decisión de compra. Con esa información construí un perfil inicial que sirvió para orientar la comunicación y la jerarquía del sitio."
            },
            {
                title: "02 — Unificar la experiencia",
                desc: "Reorganicé la arquitectura y navegación para eliminar inconsistencias acumuladas y crear una estructura común entre las distintas áreas del sitio. El objetivo era que una persona pudiera entender qué resuelve Ecovis, explorar sus soluciones y saber qué hacer después."
            },
            {
                title: "03 — Hablar primero del problema del cliente",
                desc: "La comunicación pasó de estar centrada principalmente en la empresa y sus productos a destacar el resultado que sus soluciones podían generar: ahorro, eficiencia energética y modernización de procesos industriales. Los CTAs y formularios se reorganizaron alrededor de esa intención."
            },
            {
                title: "04 — Implementación en Webflow",
                desc: "Además del rediseño, implementé la nueva experiencia en Webflow manteniendo una necesidad importante del proyecto original: que Marketing pudiera administrar y publicar contenido sin depender de desarrollo."
            }
        ],
        outcomes: [
            { label: "Experiencia", text: "Unificamos navegación, estructura y comunicación de un sitio que se había fragmentado con los años." },
            { label: "Posicionamiento", text: "El cliente reportó una mejora significativa en el posicionamiento digital después del rediseño y trabajo de SEO." },
            { label: "Negocio", text: "Aproximadamente mes y medio después, Marketing reportó un aumento real en la llegada de prospectos cualificados." }
        ],
        galleryIntro: "Algunas de las decisiones que transformaron la experiencia y comunicación del sitio.",
        reflection: {
            title: "Lo que haría diferente hoy.",
            text: "El feedback posterior confirmó una señal positiva de negocio, pero no definimos una línea base ni tuve acceso directo a las métricas comerciales. Hoy establecería esos indicadores antes de comenzar para poder medir el impacto del rediseño más allá del feedback cualitativo."
        },
        showTestimonial: true,
        seo: {
            title: "Ecovis México | Caso de estudio B2B en Webflow",
            description: "Caso de estudio de Ecovis México, rediseño de un sitio B2B en Webflow para unificar la experiencia, comunicar valor comercial y facilitar el contacto con prospectos.",
            image: "/projects/ecovis/ecovis-hero.webp"
        },
        testimonial: {
            title: "Validación del Negocio",
            text: "\"Guillermo nos apoyó con el rediseño del sitio web de Ecovis con un enfoque estratégico y muy profesional. Su visión y capacidad técnica nos permitieron transformar la plataforma en un sitio funcional con mejor experiencia de usuario y optimizar el SEO, fortaleciendo significativamente el posicionamiento digital de la marca en el sector industrial. Lo más importante: hemos notado un aumento real en la llegada de prospectos cualificados.\"",
            author: "Estefanía",
            authorInitials: "E",
            company: "Ecovis México"
        },
        liveUrl: "https://ecovismexico.com",
        gallery: [
            { image: "/projects/ecovis/ecovis-hero.webp", title: "De producto industrial a beneficio para el cliente", category: "Propuesta de valor" },
            { image: "/projects/ecovis/navbar.png", title: "Una navegación consistente para todo el sitio", category: "Arquitectura" },
            { image: "/projects/ecovis/contact-footer.png", title: "Un camino más claro hacia el equipo comercial", category: "Contacto" }
        ]
    },
    "maternar": {
        title: "Maternar: Más allá de una app de donaciones",
        subtitle: "Una exploración sobre cómo el diseño podía conectar apoyo material, comunidad y maternidad.",
        heroImage: "/projects/maternar/Home - Dark theme.png",
        overview: "Maternar comenzó con una observación sencilla: muchos artículos de bebé dejan de utilizarse rápidamente, mientras otras familias podrían necesitarlos. La primera idea fue crear una forma más segura y digna de donarlos.",
        problem: "Pero antes de construirla, necesitábamos entender si ese era realmente el problema que valía la pena resolver.",
        metadata: {
            Industry: "Social / HealthTech",
            "My Role": "Product Designer & Líder de Proyecto",
            Deliverables: "User Research, Product Strategy, Prototyping",
            Timeline: "3 meses"
        },
        sectionLabels: {
            pivot: "La investigación cambió la pregunta.",
            process: "Cómo tomó forma.",
            gallery: "Evidencia visual."
        },
        pivotLabels: {
            insight: "Lo que escuchamos",
            solution: "Nueva dirección"
        },
        pivot: {
            hypothesis: "Facilitar la donación segura de artículos de bebé podía generar valor para madres que querían darles una segunda vida.",
            insight: "Entrevisté a cinco madres mediante conversaciones semiestructuradas. Incluso cuando los artículos no formaban parte de la pregunta, aparecían espontáneamente temas como soledad, pérdida de identidad y necesidad de conectar con otras madres.",
            solution: "Las donaciones seguían teniendo valor, pero parecían formar parte de una necesidad más amplia. Maternar pasó de explorar el intercambio de artículos a explorar una red de apoyo entre madres."
        },
        personas: [
            {
                name: "Ana (Receptora)",
                role: "Estado mental: Necesidad de seguridad y dignidad.",
                phrase: "Quiero darle lo mejor a mi bebé, pero mi presupuesto es muy ajustado ahora. Busco una mano amiga sin sentirme juzgada.",
                goals: "Encontrar artículos específicos de forma gratuita y en buen estado. Sentirse segura y respetada. Conectar de manera digna. Coordinar la entrega de forma privada.",
                frustrations: "La Vergüenza y el Estigma (miedo a ser juzgada). La Seguridad Personal (temor a lugares desconocidos). El Rechazo y la Desilusión."
            },
            {
                name: "Gabriela (Donadora)",
                role: "Estado mental: Deseo de impacto real y eficiencia.",
                phrase: "Tengo ropa, cuna y juguetes que mi hijo ya no usa. Quiero que de verdad le sirvan a alguien que los necesite.",
                goals: "Publicar artículos de forma rápida y sencilla. Sentir que su donación tiene un impacto real. Asegurarse de que los objetos van a manos correctas.",
                frustrations: "Pérdida de Tiempo (gente que no se presenta). Desconfianza y Seguridad. Abuso del Sistema (posible reventa)."
            }
        ],
        process: [
            {
                title: "01 — Cinco conversaciones, una señal inesperada",
                desc: "Preparamos una guía para las entrevistas, pero mantuve las conversaciones abiertas para poder profundizar en lo que cada participante consideraba importante. Los artículos aparecieron en las conversaciones, pero no eran el tema más urgente. La necesidad de sentirse acompañadas apareció repetidamente."
            },
            {
                title: "02 — Replantear la propuesta",
                desc: "En lugar de abandonar la idea original, la integramos dentro de una propuesta más amplia con tres dimensiones: apoyo material para donar y recibir artículos, apoyo emocional para conectar con otras madres, y apoyo profesional para ofrecer servicios y recuperar espacios de independencia."
            },
            {
                title: "03 — Volver con las participantes",
                desc: "Diseñé un prototipo interactivo en Figma y regresamos con las mismas cinco madres para poner la propuesta frente a ellas. Las sesiones nos permitieron observar cómo entendían esta combinación de donar, recibir, conectar y ofrecer servicios, y detectar oportunidades para seguir refinando la experiencia."
            }
        ],
        outcomes: [
            { text: "La investigación cambió el problema que inicialmente queríamos resolver." },
            { text: "Cinco participantes entrevistadas volvieron para probar la propuesta." },
            { text: "El proyecto evolucionó de una experiencia de donaciones hacia una hipótesis más amplia de comunidad y apoyo." }
        ],
        galleryIntro: "Del concepto a una experiencia que pudiéramos poner frente a las participantes.",
        reflection: {
            title: "Lo que me dejó Maternar.",
            text: "Maternar fue uno de los primeros proyectos en los que una conversación con usuarios cambió significativamente la dirección que tenía en mente. También me enseñó algo que hoy aplicaría con mayor rigor: encontrar evidencia de un problema no significa haber validado su solución. El siguiente paso habría sido ampliar la investigación y realizar nuevas rondas de prueba antes de avanzar hacia un producto real."
        },
        seo: {
            title: "Maternar | Caso de estudio de investigación UX",
            description: "Caso de estudio de Maternar, una exploración de UX research y estrategia de producto sobre donaciones, comunidad y apoyo entre madres.",
            image: "/projects/maternar/Home - Dark theme.png"
        },
        testimonial: {
            title: "Impacto Social",
            text: "\"La maternidad no se diseñó para vivirse en aislamiento. Maternar evolucionó para ser el ecosistema donde el apoyo material y la contención emocional por fin se encuentran.\"",
            author: "Comunidad Maternar",
            authorInitials: "M",
            company: "Fundación Maternar"
        },
        liveUrl: "https://www.figma.com/design/GhQLTFzQK0UhUEKPfbTqH6/Maternar?node-id=75-1673&t=XbszKEceXJpW8dre-1",
        gallery: [
            { image: "/projects/maternar/Home - Dark theme.png", title: "Pantalla de Inicio (Dark)", category: "UI Principal", aspectRatio: 'portrait' },
            { image: "/projects/maternar/Home.png", title: "Pantalla de Inicio (Light)", category: "UI Principal", aspectRatio: 'portrait' },
            { image: "/projects/maternar/Articulos.png", title: "Listado de Artículos", category: "UI Listado", aspectRatio: 'portrait' },
            { image: "/projects/maternar/Detalle del Artículo.png", title: "Detalle del Artículo", category: "UI Detalle", aspectRatio: 'portrait' },
            { image: "/projects/maternar/Detalle del Artículo - Dark theme.png", title: "Detalle del Artículo (Dark)", category: "UI Detalle", aspectRatio: 'portrait' },
            { image: "/projects/maternar/Onboarding - Step 1.png", title: "Onboarding - Paso 1", category: "UI Onboarding", aspectRatio: 'portrait' },
            { image: "/projects/maternar/Onboarding - Step 2.png", title: "Onboarding - Paso 2", category: "UI Onboarding", aspectRatio: 'portrait' },
            { image: "/projects/maternar/Onboarding - Step 3.png", title: "Onboarding - Paso 3", category: "UI Onboarding", aspectRatio: 'portrait' }
        ]
    },
    "artisan": {
        title: "Grofit: De llevar mi negocio en Excel a construir una herramienta para emprendedores",
        subtitle: "Una plataforma para registrar ventas, gastos e inventario y entender mejor cómo está funcionando un pequeño negocio.",
        heroImage: "/projects/grofit/dashboard-presentado.webp",
        overview: "Cuando comenzamos Almara necesitábamos llevar control de ventas, gastos, inventario y costos. Excel funcionaba, hasta que el negocio empezó a crecer. Durante las entregas registraba lo que ocurría en notas o mensajes de WhatsApp y, al regresar a casa, tenía que pasar nuevamente todo a Excel.",
        problem: "El problema no era tener mejores reportes. Era registrar la operación sin hacer el trabajo dos veces y poder confiar en los números al final del día.",
        metadata: {
            Industry: "SaaS / Small Business",
            "My Role": "Product Designer & Builder",
            Deliverables: "Product Strategy, User Research, AI-assisted Development",
            Timeline: "Producto activo"
        },
        sectionLabels: {
            challenge: "Todo empezó con nuestro propio negocio.",
            pivot: "De problema propio a hipótesis de producto.",
            process: "Construir antes que diseñar de más.",
            gallery: "Evidencia visual."
        },
        pivotLabels: {
            hypothesis: "Problema inicial",
            insight: "Hipótesis",
            solution: "Primera solución"
        },
        pivot: {
            hypothesis: "Registrar una venta fuera de casa implicaba recordarla o anotarla para capturarla nuevamente después.",
            insight: "Si pudiera registrar cada movimiento desde el celular en el momento en que ocurre, podría eliminar el doble trabajo y mantener ventas, gastos e inventario actualizados.",
            solution: "Construir una herramienta sencilla que concentrara la operación diaria del negocio y me permitiera registrar movimientos en segundos, especialmente durante entregas y ventas fuera de casa."
        },
        personas: [
            {
                name: "Emprendedor local",
                role: "Operador de un pequeño negocio",
                phrase: "Necesito registrar lo que pasa durante el día sin volver a capturarlo todo cuando llego a casa.",
                goals: "Registrar ventas, gastos, inventario y cobros pendientes en el momento en que ocurren.",
                frustrations: "Doble captura, números poco confiables al final del día y procesos repartidos entre Excel, notas y WhatsApp."
            }
        ],
        process: [
            {
                title: "01 — Llevar decisiones de producto a software funcionando",
                desc: "Grofit pasó poco tiempo en Figma. En lugar de desarrollar primero un prototipo completo, utilicé IA y herramientas de desarrollo para llevar rápidamente las decisiones de producto a una versión funcional y probarla en la operación real de Almara."
            },
            {
                title: "02 — Salir de mi propio problema",
                desc: "Que Grofit funcionara para Almara no significaba que otros negocios lo necesitaran. Empecé a conversar con emprendedores en mercados y eventos para entender cómo llevaban sus ventas, inventario y costos, encontrando problemas similares y otros que no había considerado."
            },
            {
                title: "03 — Convertir conversaciones en decisiones",
                desc: "El feedback empezó a cuestionar mis propias suposiciones. Grofit comenzó pensando en productos artesanales, pero usuarios de servicios revelaron necesidades distintas. En lugar de convertir cada petición en una funcionalidad, empecé a separar lo que pedían del problema que necesitaban resolver."
            },
            {
                title: "04 — Del uso a la evidencia",
                desc: "Los primeros usuarios plantearon una nueva pregunta: registrarse no significa haber encontrado valor. Instrumenté Grofit para observar qué utilizan, dónde abandonan y qué comportamientos pueden indicar que la herramienta empieza a formar parte de su operación."
            }
        ],
        outcomes: [
            { text: "Construir rápidamente puede acercarme antes al problema, siempre que no confunda tener software funcionando con haber validado un producto." },
            { text: "Lo que un usuario pide y el problema que necesita resolver no siempre son lo mismo." },
            { text: "Los registros importan menos que descubrir por qué alguien incorpora una herramienta a su trabajo y decide volver." },
            { text: "Diseño, tecnología y negocio dejan de ser disciplinas separadas cuando eres responsable del producto completo." }
        ],
        galleryIntro: "Producto real en uso y evidencia visual de cómo Grofit traduce operación diaria en una experiencia más clara.",
        reflection: {
            title: "Lo que todavía no sé.",
            text: "Grofit sigue siendo un producto en validación. Todavía quiero entender qué tipo de negocio obtiene mayor valor de la plataforma, cuáles son las acciones que predicen uso recurrente y si el principal valor está en registrar la operación o en entender mejor el negocio a partir de esos datos. No tener todavía esas respuestas forma parte del proyecto. El siguiente paso es aprender lo suficiente de usuarios reales para decidir hacia dónde debe crecer Grofit."
        },
        seo: {
            title: "Grofit | Caso de estudio SaaS para pequeños negocios",
            description: "Caso de estudio de Grofit, una plataforma para registrar ventas, gastos e inventario, nacida de un problema propio y llevada a producto activo para emprendedores.",
            image: "/projects/grofit/og-grofit.jpg"
        },
        testimonial: {
            title: "Producto en validación",
            text: "\"Grofit me está enseñando a distinguir entre construir software, validar un problema y entender qué hace que una persona vuelva a usar una herramienta en su negocio.\"",
            author: "Guillermo Moreno",
            authorInitials: "GM",
            company: "Product Designer & Builder"
        },
        liveUrl: "https://getgrofit.com",
        gallery: [
            { image: "/projects/grofit/dashboard-presentado.webp", title: "Tu negocio, hoy: ganancia, por cobrar y lo más vendido", category: "Inicio", aspectRatio: 'video' },
            { image: "/projects/grofit/nueva-venta-presentado.webp", title: "Registrar una venta en segundos, con precio público o mayoreo", category: "Nueva venta", aspectRatio: 'video' },
            { image: "/projects/grofit/ticket-presentado.webp", title: "Ticket listo para mandar por WhatsApp", category: "Ticket", aspectRatio: 'video' },
            { image: "/projects/grofit/ventas-presentado.webp", title: "Historial de ventas y cobros pendientes", category: "Ventas", aspectRatio: 'video' },
            { image: "/projects/grofit/movil-trio.webp", title: "Pensado para registrar desde el celular", category: "Móvil", aspectRatio: 'video' }
        ]
    },
    "sgcities": {
        title: "SG Cities: De un sitio genérico a una lámina de proyecto urbano",
        subtitle: "Rediseño del sitio de SG Cities, una firma de Guadalajara que acompaña proyectos urbanos, de infraestructura y de construcción, desde el primer análisis hasta la obra terminada.",
        heroImage: "/projects/sgcities/02-home-hero-cursor-cad.webp",
        overview: "El sitio anterior se veía como cualquier inmobiliaria: una imagen genérica, un formulario en la portada y seis tarjetas de \"¿Por qué elegirnos?\" con promesas genéricas. Su trabajo real, el de factibilidades, planeación, edificación y urbanización, no aparecía por ningún lado.",
        problem: "El cliente lo dijo claro en el cuestionario inicial: quería que la gente conociera primero sus proyectos. El reto era mostrar obra real cuando casi no había material, y hacerlo sin inventar nada.",
        metadata: {
            Industry: "Planeación urbana / Construcción",
            "My Role": "Product Designer & Developer",
            Deliverables: "Diseño de producto, Dirección visual, Desarrollo en Astro, Desarrollo asistido por IA",
            Timeline: "Sitio en producción"
        },
        sectionLabels: {
            challenge: "Un sitio que no se parecía a lo que hacen.",
            pivot: "De sitio genérico a portafolio de obra.",
            process: "Diseñar con lo que hay, no con lo que falta.",
            gallery: "Evidencia visual."
        },
        pivotLabels: {
            hypothesis: "Problema inicial",
            insight: "Hipótesis",
            solution: "Solución"
        },
        pivot: {
            hypothesis: "El sitio vendía \"asesoría inmobiliaria\" con fotos genericas, y pedía datos antes de mostrar un solo proyecto.",
            insight: "Si el sitio se ve y se siente como el trabajo de SG Cities, con planos, territorio y obra real, transmite confianza antes de que alguien lea una línea.",
            solution: "Una dirección visual de \"plano técnico\" que combina fotos reales de obra, retícula, cotas y coordenadas, con un portafolio organizado según su propio mapa de servicios."
        },
        personas: [],
        process: [
            {
                title: "01 — Escuchar antes de dibujar",
                desc: "Partí del cuestionario del cliente y de su propio mapa de servicios: 4 áreas y 9 líneas de trabajo. Esa estructura se volvió la arquitectura del sitio, en lugar de una plantilla de servicios genérica."
            },
            {
                title: "02 — Un lenguaje que solo ellos podían tener",
                desc: "En lugar de un estilo \"moderno\" cualquiera, el sitio habla como un plano: rótulos numerados, retícula, monoespaciada para datos y un cursor tipo CAD con coordenadas reales de Guadalajara. El formulario de contacto es un cajetín de lámina y, al enviarlo, cae un sello de \"Recibido\"."
            },
            {
                title: "03 — Honestidad con el material",
                desc: "Solo se muestran proyectos con fotos reales. Las áreas sin material llevan dibujos técnicos lineales marcados como \"esquema ilustrativo\", en vez de fotos genéricas. Cuando el cliente manda fotos, el sitio las incorpora solo."
            },
            {
                title: "04 — Del feedback a la decisión",
                desc: "El cliente llegó con una diapositiva propia para la portada. En lugar de copiarla o descartarla, separé lo que pedía de cómo lo había dibujado: sus obras al frente, su frase, menos texto y redes visibles. Lo adapté para que funcionara en celular y en Google."
            }
        ],
        outcomes: [
            { text: "Un sitio se vuelve memorable cuando su lenguaje visual nace del oficio del cliente, no de las tendencias." },
            { text: "Más pasos no es mejor experiencia: mi primera versión del formulario le pedía demasiado al usuario. La simplifiqué a 4 campos y la personalidad la puse en los detalles, no en la fricción." },
            { text: "El feedback del cliente casi siempre trae una necesidad real, aunque la solución que propone no sea la correcta. Mi trabajo es traducirla." },
            { text: "Ser honesto con el contenido también es diseño: mostrar menos, pero real, construye más confianza que llenar con imágenes genéricas." }
        ],
        galleryIntro: "Sitio en producción. Cada pieza conecta el trabajo de campo de SG Cities con una experiencia clara para quien busca un aliado de proyecto.",
        reflection: {
            title: "Lo que todavía no sé.",
            text: "El sitio acaba de salir a producción. Todavía no sé qué proyectos generan más contactos, si el proyecto destacado lleva a más solicitudes que el resto ni qué tipo de cliente llega primero: urbanizadoras, inversionistas o gobiernos. El siguiente paso es medir esas señales y llenar las áreas que hoy usan esquemas con proyectos reales, para que el portafolio crezca al mismo ritmo que la empresa."
        },
        seo: {
            title: "SG Cities | Caso de estudio de rediseño web",
            description: "Caso de estudio del rediseño del sitio de SG Cities, una firma de Guadalajara que acompaña proyectos urbanos, de infraestructura y de construcción.",
            image: "/projects/sgcities/og-sgcities.jpg"
        },
        testimonial: { title: "", text: "", author: "", authorInitials: "", company: "" },
        liveUrl: "https://sgcities.com",
        gallery: [
            { image: "/projects/sgcities/01-home-hero.webp", title: "Portada con obras reales y la frase del cliente", category: "Inicio", aspectRatio: 'video' },
            { image: "/projects/sgcities/03-home-proyecto-destacado.webp", title: "De la obra al resultado, con cifras reales", category: "Proyecto destacado", aspectRatio: 'video' },
            { image: "/projects/sgcities/04-home-areas-dibujos.webp", title: "Dibujos técnicos donde aún no hay fotos", category: "Áreas", aspectRatio: 'video' },
            { image: "/projects/sgcities/05-home-contacto.webp", title: "Formulario como cajetín de plano", category: "Contacto", aspectRatio: 'video' },
            { image: "/projects/sgcities/08-proyecto-living-segovia.webp", title: "Cada obra abre como su propia portada", category: "Proyecto", aspectRatio: 'video' },
            { image: "/projects/sgcities/12-movil.webp", title: "Menú \"plano nocturno\" y proyectos", category: "Móvil", aspectRatio: 'video' }
        ]
    },
    "trustlens": {
        title: "TrustLens: Entender lo que aceptas antes de dar clic",
        subtitle: "Una extensión de Chrome que utiliza IA para analizar términos y condiciones y señalar cláusulas que podrían afectar tus datos, dinero o propiedad intelectual.",
        heroImage: "/projects/trustlens/TrustLens - v1.0 - High risk.png",
        overview: "Aceptamos términos y condiciones constantemente, pero leer documentos de decenas de páginas antes de probar una nueva herramienta simplemente no es realista. Con TrustLens quise explorar una pregunta:",
        problem: "¿Podría una extensión detectar las cláusulas que realmente merecen nuestra atención y explicarlas mientras navegamos?",
        metadata: {
            Industry: "LegalTech / AI SaaS",
            "My Role": "Product Designer & Builder",
            Deliverables: "AI-assisted development, Chrome Extension",
            Timeline: "Side Project"
        },
        sectionLabels: {
            pivot: "De la idea al producto.",
            process: "Cómo lo construí.",
            gallery: "Evidencia visual."
        },
        pivotLabels: {
            insight: "Lo que encontré",
            solution: "La propuesta"
        },
        pivot: {
            hypothesis: "Si los riesgos importantes pudieran identificarse directamente en el navegador, sería más fácil tomar una decisión informada antes de aceptar los términos de un servicio.",
            insight: "Al compartir la idea en comunidades como Indie Hackers, Reddit y #BuildInPublic, las conversaciones se concentraron especialmente en dos preocupaciones: suscripciones y cargos difíciles de detectar, y derechos sobre el contenido creado por los usuarios.",
            solution: "Una extensión capaz de analizar los términos de un servicio con un LLM, identificar cláusulas relevantes y resaltarlas directamente sobre el documento original."
        },
        personas: [
            {
                name: "Usuario de SaaS / Creador Digital",
                role: "Early Adopter / Trabajador Digital",
                phrase: "Pruebo nuevas herramientas de IA y SaaS constantemente, pero nunca leo los ToS. Temo perder mi dinero por suscripciones trampa o que la plataforma se adueñue de mis diseños.",
                goals: "Proteger el capital contra suscripciones abusivas u ocultas. Asegurar la propiedad intelectual y el copyright del trabajo que sube a herramientas de terceros.",
                frustrations: "Términos y condiciones incomprensibles de 50 páginas. Falta de tiempo. Miedo a perder derechos intelectuales por un engaño escondido en la jerga."
            }
        ],
        process: [
            {
                title: "01 — Un MVP que realmente funciona",
                desc: "Construí una extensión de Chrome funcional que analiza una página de términos y condiciones mediante un LLM y devuelve los principales puntos de atención. En lugar de reemplazar el documento, TrustLens inyecta indicadores directamente sobre la página para mantener el contexto original."
            },
            {
                title: "02 — Diseñar también para el costo de la IA",
                desc: "Analizar el mismo documento cada vez generaba latencia y consumo innecesario de tokens. Implementé persistencia en Supabase para reutilizar análisis recientes. Si un documento ya había sido procesado, TrustLens podía recuperar el resultado sin volver a llamar al modelo."
            },
            {
                title: "03 — El límite que no logré resolver",
                desc: "Mi objetivo era que TrustLens funcionara desde cualquier página de un producto: entrar a un SaaS, detectar automáticamente sus documentos legales y mostrar el análisis. El MVP no llegó hasta ahí. La versión funcional necesita que el usuario esté directamente en la página de términos y condiciones para realizar el análisis."
            },
            {
                title: "04 — Construir en público",
                desc: "Publiqué el proyecto y su landing en comunidades de tecnología y emprendimiento para obtener feedback temprano. El proyecto consiguió sus primeros registros y las conversaciones en Indie Hackers me ayudaron a cuestionar el enfoque inicial."
            }
        ],
        outcomes: [
            { text: "Extensión de Chrome funcional conectada a un LLM." },
            { text: "Primeros registros y feedback obtenidos mediante Build in Public." },
            { text: "Identificación de una limitación clave antes de continuar desarrollando el producto." }
        ],
        galleryIntro: "Un producto funcional, no solamente un prototipo.",
        reflection: {
            title: "Lo que haría diferente hoy.",
            text: "TrustLens fue uno de mis primeros experimentos construyendo un producto completo con IA. Conseguí llevar la idea hasta un MVP funcional, pero invertí demasiado pronto en la solución antes de validar suficientemente el problema. Si lo retomara hoy, empezaría por entender con mayor profundidad cuándo y por qué las personas sienten la necesidad de revisar los términos de un servicio antes de desarrollar una experiencia más automatizada."
        },
        seo: {
            title: "TrustLens | Caso de estudio LegalTech con IA",
            description: "Caso de estudio de TrustLens, una extensión de Chrome con IA para analizar términos y condiciones, detectar cláusulas relevantes y validar un MVP en público.",
            image: "/projects/trustlens/TrustLens - v1.0 - High risk.png"
        },
        testimonial: {
            title: "Visión del Founder",
            text: "\"TrustLens demuestra cómo la IA puede devolverle el poder al usuario. Mi objetivo fue transformar documentos diseñados para confundir en herramientas de protección financiera y creativa, probando que viabilidad técnica y ética van de la mano.\"",
            author: "Guillermo Moreno",
            authorInitials: "GM",
            company: "Product Builder"
        },
        liveUrl: "https://www.gettrustlens.com/",
        gallery: [
            { image: "/projects/trustlens/TrustLens - v1.0.png", title: "Dashboard - Estado Principal", category: "Chrome UI", aspectRatio: 'portrait' },
            { image: "/projects/trustlens/TrustLens - v1.0 - Skeleton.png", title: "Carga - Animación de Skeleton", category: "Chrome UI", aspectRatio: 'portrait' },
            { image: "/projects/trustlens/TrustLens - v1.0 - Empty state.png", title: "Búsqueda - Estado Vacío", category: "Chrome UI", aspectRatio: 'portrait' },
            { image: "/projects/trustlens/TrustLens - v1.0 - Low risk.png", title: "Análisis - Riesgo Bajo", category: "Chrome UI", aspectRatio: 'portrait' },
            { image: "/projects/trustlens/TrustLens - v1.0 - Low risk - Opened.png", title: "Detalle - Riesgo Bajo Abierto", category: "Chrome UI", aspectRatio: 'portrait' },
            { image: "/projects/trustlens/TrustLens - v1.0 - Medium risk.png", title: "Análisis - Riesgo Medio", category: "Chrome UI", aspectRatio: 'portrait' },
            { image: "/projects/trustlens/TrustLens - v1.0 - Medium risk - Opened.png", title: "Detalle - Riesgo Medio Abierto", category: "Chrome UI", aspectRatio: 'portrait' },
            { image: "/projects/trustlens/TrustLens - v1.0 - High risk.png", title: "Análisis - Riesgo Alto", category: "Chrome UI", aspectRatio: 'portrait' },
            { image: "/projects/trustlens/TrustLens - v1.0 - High risk - Opened.png", title: "Detalle - Riesgo Alto Abierto", category: "Chrome UI", aspectRatio: 'portrait' }
        ]
    }
};

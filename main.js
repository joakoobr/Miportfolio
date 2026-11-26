document.addEventListener("DOMContentLoaded", () => {

    // ============================================================
    //  PROYECTO DATA — 11 Proyectos con Slider Dual (App/Web + Canva/Diagramas) y Resumen
    // ============================================================
    const projectsData = [
        {
            title: "Acompañante Virtual — Capacitación IA (SayIt)",
            category: "Capacitación sobre IA • Proyecto SayIt",
            filterGroup: "ia",
            featured: true,
            featuredOrder: 1,
            hasDiagrams: true,
            diagramLabel: "Capacitación IA • 6 Slides Canva",
            highlightStat: "7 etapas del ciclo de vida de una IA",
            description: "Acompañante virtual adolescente (SayIt) respaldado por una capacitación en Canva que explica paso a paso cómo se diseña, entrena y despliega una Inteligencia Artificial.",
            details: "Aclaración importante: el Canva vinculado corresponde a una Capacitación sobre Inteligencia Artificial ('¿Cómo se crea una Inteligencia Artificial?') desarrollada dentro del proyecto SayIt. Explica de manera visual y estructurada el pipeline completo de creación de un modelo de IA: definición del problema y arquitectura, recolección masiva de datos, limpieza y preparación de datasets, elección del modelo (redes neuronales y árboles de decisión), entrenamiento, evaluación con datos no vistos y despliegue con monitoreo continuo centrado en valores humanos.",
            summaryPoints: [
                "Aclaración clave: el Canva incluido es una capacitación didáctica sobre creación de Inteligencia Artificial.",
                "Cubre las 7 fases reales: problema, datos, limpieza, modelos, entrenamiento, evaluación y despliegue.",
                "Enfoque ético centrado en acompañamiento adolescente responsable y supervisión humana."
            ],
            tags: ["Capacitación sobre IA", "SayIt", "Redes Neuronales", "Datasets", "Python"],
            appSlides: [],
            canvaSlides: [
                { src: "assets/canva/sayit_1_portada.jpg", caption: "SayIt — ¿Cómo se crea una Inteligencia Artificial?" },
                { src: "assets/canva/sayit_2_etapas.jpg", caption: "Etapas Iniciales: Problema, Recolección y Preparación" },
                { src: "assets/canva/sayit_3_datos.jpg", caption: "Preparación y Limpieza de Datos de Calidad" },
                { src: "assets/canva/sayit_4_modelos.jpg", caption: "Selección de Arquitectura y Tipos de Modelos" },
                { src: "assets/canva/sayit_5_evaluacion.jpg", caption: "Evaluación con Datos Nuevos y Validación" },
                { src: "assets/canva/sayit_6_despliegue.jpg", caption: "Despliegue, Re-entrenamiento y Valores Humanos" }
            ],
            mainImage: "assets/canva/sayit_1_portada.jpg",
            webUrl: null,
            webStatus: "Capacitación sobre IA",
            repoUrl: null,
            repoStatus: "Material de Capacitación",
            canvaUrl: "https://canva.link/nwft1j5wnu1rn85"
        },
        {
            title: "Agencia de Vuelos — TravelAgency",
            category: "UI/UX • Figma Site • Scrum",
            filterGroup: "web",
            featured: true,
            featuredOrder: 2,
            hasDiagrams: true,
            diagramLabel: "App Ref + Figma + 6 Slides Canva",
            highlightStat: "Autogestión 24/7 • Reserva en 3 pasos",
            description: "Plataforma de autogestión 24/7 para venta de vuelos y paquetes turísticos con prototipo interactivo en Figma, búsqueda filtrada, carrito y diagramas técnicos.",
            details: "Proyecto desarrollado en equipo bajo metodología Scrum (Joaquín Obregón en Diseño Gráfico/UI, Jesús Fernández en Análisis Funcional, Thiago Cuervo e Ian Monteroni en Programación). Ofrece búsqueda intuitiva por destino, fecha y presupuesto, reserva sin fricción en 3 pasos, confirmación con vouchers digitales, carrito de compras y panel administrativo de métricas e inventarios, respaldado por wireframes, DER y diagramas DFD Usuario/Admin.",
            summaryPoints: [
                "Prototipo navegable publicado en Figma Site + capturas reales de interfaz (Home, Paquetes y Carrito).",
                "Flujo optimizado en 3 pasos con autogestión 24/7, buscador de destinos y vouchers inmediatos.",
                "Documentación técnica en Canva: Wireframes, metodología Scrum, DER y DFD de Usuario y Admin."
            ],
            tags: ["Figma Site", "UI/UX", "Scrum", "DER / SQL", "DFD", "E-commerce"],
            appSlides: [
                { src: "HOMEagencia.jpg", caption: "TravelAgency — Home principal con buscador y carrito" },
                { src: "agencia2.jpg", caption: "Catálogo de destinos y paquetes turísticos" },
                { src: "agencia3.jpg", caption: "Detalle de reserva y experiencia de usuario" }
            ],
            canvaSlides: [
                { src: "assets/canva/vuelos_2_wireframe.jpg", caption: "Croquis & Wireframes (Home, Paquetes, Carrito)" },
                { src: "assets/canva/vuelos_3_features.jpg", caption: "Autogestión 24/7 y Características del Sistema" },
                { src: "assets/canva/vuelos_4_scrum.jpg", caption: "Organización del Equipo con Metodología Scrum" },
                { src: "assets/canva/vuelos_5_der.jpg", caption: "Diagrama de Flujo de Datos — DFD [Usuario]" },
                { src: "assets/canva/vuelos_6_dfd_user.jpg", caption: "Diagrama de Flujo de Datos — DFD [Admin]" },
                { src: "assets/canva/vuelos_7_dfd_admin.jpg", caption: "Arquitectura Relacional y Flujo de Transacciones" }
            ],
            mainImage: "HOMEagencia.jpg",
            webUrl: "https://social-diary-29626190.figma.site/",
            webLabel: "Abrir Prototipo Figma",
            repoUrl: null,
            repoStatus: "Proyecto UI / Figma",
            canvaUrl: "https://canva.link/oev4svbla4v7viv"
        },
        {
            title: "Portfolio — Ultra Liquid Glass 26",
            category: "Frontend Architecture • UI Physics",
            filterGroup: "web",
            featured: true,
            featuredOrder: 3,
            hasDiagrams: false,
            highlightStat: "Switch Dual • 60/120 FPS Vanilla JS",
            description: "Portfolio personal dual (Programador / Barbería) en estética iOS 26 Ultra Liquid Glass, topografía generativa en Canvas, física de resortes y carrusel en cascada.",
            details: "Diseñado y programado íntegramente con HTML5 semántico, CSS avanzado (refracción multicapa, rim-light dinámico con mask-composite, Dynamic Island navbar) y JavaScript vanilla sin dependencias externas. Incluye switch interactivo Programador vs. Barbería con visuales propios, transición continua de color al scrollear, topografía animada visible entre capas y visor dual de proyectos.",
            summaryPoints: [
                "Switch interactivo Programador vs. Barbería con animaciones, HUD y fotos dinámicas por modo.",
                "Física de resortes (lerp en requestAnimationFrame) para tilt 3D, botones magnéticos y rim-lighting.",
                "100% responsive, sin frameworks pesados y optimizado para despliegue inmediato en Netlify/GitHub."
            ],
            tags: ["HTML5", "Ultra Liquid Glass 26", "JavaScript", "Canvas 2D", "Spring Physics"],
            appSlides: [
                { src: "HOMEportfolio.png", caption: "Entorno de código y desarrollo del portfolio" },
                { src: "YO.png", caption: "Identidad personal — Joaquín Obregón" },
                { src: "1.png", caption: "Modo Barbería — Estética ObrBarber Studio" },
                { src: "4.png", caption: "Fusión entre precisión técnica y estilismo" }
            ],
            canvaSlides: [],
            mainImage: "HOMEportfolio.png",
            webUrl: "https://obregonjoaquin.netlify.app",
            repoUrl: "https://github.com/joakoobr/Miportfolio"
        },
        {
            title: "ParkingTech — Parking Monitor (2 Plazas)",
            category: "IoT • Arduino Nano • Manual de Usuario",
            filterGroup: "ia",
            featured: true,
            featuredOrder: 4,
            hasDiagrams: true,
            diagramLabel: "App + Manual + 6 Slides Canva",
            highlightStat: "Arduino Nano FSM • 2 Plazas • Manual Completo",
            description: "Sistema automatizado de estacionamiento de 2 plazas (Arduino Nano + Parking Monitor PC): barreras con servos SG90, sensores IR y HC-SR04, display 7 segmentos, telemetría serial 9600 bps y Manual de Usuario interactivo.",
            details: "Proyecto de 7° Año de la Escuela Técnica N° 5 de Berazategui (Equipo: Arrieta, Peralta, Ruiz Diaz, Tejeda, Obregón, Torres, Coronel). PARKINGTECH-MICRO implementa un firmware 100% no bloqueante (nano_parking.ino) en Arduino Nano (ATmega328P) con Máquina de Estados Finitos basada en millis() para coordinar ambas barreras de forma concurrente, filtro antirrebote (50 ms) en sensores infrarrojos FC-51, display local de 7 segmentos y telemetría serial asíncrona UART a 9600 bps (p1,p2,libres,barrera_in,barrera_out) hacia el panel PC Parking Monitor.",
            summaryPoints: [
                "Control autónomo de 2 plazas con Arduino Nano (FSM no bloqueante con millis()), sensores IR FC-51, HC-SR04, servos SG90 y display 7 segmentos.",
                "Panel PC Parking Monitor en tiempo real (actualización cada 300 ms, enlace USB COM3 y telemetría UART 9600 bps con heartbeat cada 500 ms).",
                "Incluye Manual de Usuario completo abajo: pantalla principal, leyenda de colores, uso paso a paso, mapa de pines I/O y solución de problemas."
            ],
            tags: ["Arduino Nano", "IoT / Sensores", "FSM millis()", "UART 9600 bps", "Parking Monitor", "Manual de Usuario"],
            appSlides: [
                { src: "Interfaz.png", caption: "Figura 1: Panel de control Parking Monitor (Mapa, Plazas Disponibles, Estado y Eventos)" },
                { src: "mapeo.webp", caption: "Figura 2: Maqueta física — Placa ESP, HC-SR04, LEDs, IR 1/2, Servos 1/2, Arduino Nano y Display" }
            ],
            canvaSlides: [
                { src: "assets/canva/parking_1_portada.jpg", caption: "Portada — ParkingTech Control de Plazas" },
                { src: "assets/canva/parking_2_monitoreo.jpg", caption: "Propuesta: Sensores, LEDs y Pantallas" },
                { src: "assets/canva/parking_3_sensores.jpg", caption: "Detección por Plaza e Indicadores Físicos" },
                { src: "assets/canva/parking_4_mapa.jpg", caption: "Integración de Mapa Digital en Entrada" },
                { src: "assets/canva/parking_5_datos.jpg", caption: "Transmisión de Datos al Controlador Central" },
                { src: "assets/canva/parking_6_barrera.jpg", caption: "Lógica Automatizada de Control de Barrera" }
            ],
            userManual: {
                kicker: "MANUAL DE USUARIO • GUÍA RÁPIDA & FICHA TÉCNICA",
                heading: "Parking Monitor & PARKINGTECH-MICRO (2 Plazas)",
                badge: "Arduino Nano • UART 9600 bps",
                tabs: [
                    {
                        id: "overview",
                        label: "Guía y Pantalla",
                        icon: "fa-desktop",
                        html: `
                            <p class="manual-intro"><strong>Parking Monitor</strong> controla automáticamente la entrada, la salida y los lugares libres de un estacionamiento de <strong>2 plazas</strong>, mostrando en la computadora en tiempo real todo lo que ocurre en la maqueta física.</p>
                            <div class="manual-zones-grid">
                                <div class="manual-zone-card">
                                    <h5><i class="fa-solid fa-plug"></i> Estado de Conexión</h5>
                                    <p>Arriba a la derecha: indica si el cable USB del <strong>Arduino Nano</strong> está conectado (ej. puerto <code>COM3</code>).</p>
                                </div>
                                <div class="manual-zone-card">
                                    <h5><i class="fa-solid fa-map"></i> Mapa del Estacionamiento</h5>
                                    <p>A la izquierda: dibujo animado con barreras, sensores IR/HC-SR04, LEDs y las 2 plazas en vivo.</p>
                                </div>
                                <div class="manual-zone-card">
                                    <h5><i class="fa-solid fa-square-parking"></i> Plazas Disponibles</h5>
                                    <p>Arriba a la derecha: contador grande en tiempo real con los lugares libres (<strong>0, 1 o 2</strong>).</p>
                                </div>
                                <div class="manual-zone-card">
                                    <h5><i class="fa-solid fa-clock-rotate-left"></i> Estado y Eventos Recientes</h5>
                                    <p>Abajo a la derecha: estado de <em>Plaza 1</em>, <em>Plaza 2</em>, <em>Barrera entrada/salida</em> e historial de movimientos.</p>
                                </div>
                            </div>
                            <div class="manual-colors-bar">
                                <span class="manual-color-pill color-green"><span class="dot"></span> <strong>Verde (Libre):</strong> plaza vacía disponible.</span>
                                <span class="manual-color-pill color-red"><span class="dot"></span> <strong>Rojo (Ocupada):</strong> vehículo estacionado.</span>
                                <span class="manual-color-pill color-yellow"><span class="dot"></span> <strong>Amarillo (IR activo):</strong> auto pasando frente al sensor.</span>
                            </div>
                        `
                    },
                    {
                        id: "steps",
                        label: "Uso Paso a Paso",
                        icon: "fa-list-ol",
                        html: `
                            <ol class="manual-steps-list">
                                <li>
                                    <span class="step-num">1</span>
                                    <div>
                                        <strong>Encendido y calibración inicial:</strong> Conectá el cable USB del <em>Arduino Nano</em> a la PC (fuente regulada <code>5V / 1A</code>). Ambas barreras arrancan cerradas (<code>0°</code>), el display marca <strong>2</strong> plazas libres y la pantalla pasa a estado conectado. Calibrá los sensores IR <code>FC-51</code> con su potenciómetro azul a <code>5–10 cm</code>.
                                    </div>
                                </li>
                                <li>
                                    <span class="step-num">2</span>
                                    <div>
                                        <strong>Cuando entra un auto:</strong> Acercá el vehículo al <strong>Sensor IR 1 (Entrada)</strong>. Si hay lugar (<code>1</code> o <code>2</code>), <strong>Servo 1</strong> sube a <code>90°</code>, el auto pasa y la barrera desciende sola tras <code>1,5 s</code> de despeje, ocupando una plaza en el mapa y descontando el display.
                                    </div>
                                </li>
                                <li>
                                    <span class="step-num">3</span>
                                    <div>
                                        <strong>Estacionamiento lleno (0 libres):</strong> Si el contador marca <strong>0</strong>, la barrera de entrada permanece <strong>bloqueada</strong> aunque se acerque un auto, impidiendo el ingreso de más vehículos.
                                    </div>
                                </li>
                                <li>
                                    <span class="step-num">4</span>
                                    <div>
                                        <strong>Cuando sale un auto:</strong> Acercá el vehículo al <strong>Sensor IR 2 (Salida)</strong>. <strong>Servo 2</strong> sube a <code>90°</code>, el auto egresa, la barrera cierra y se libera automáticamente un lugar en pantalla y en el display físico.
                                    </div>
                                </li>
                            </ol>
                            <div class="manual-tip-box">
                                <i class="fa-solid fa-triangle-exclamation"></i>
                                <span><strong>Consejo de uso:</strong> No fuerces con la mano los brazos plásticos de las barreras (<em>Servo 1</em> y <em>Servo 2</em>) mientras el sistema está encendido; dejá que suban y bajen de manera automática.</span>
                            </div>
                        `
                    },
                    {
                        id: "hardware",
                        label: "Componentes & Pines",
                        icon: "fa-microchip",
                        html: `
                            <div class="manual-table-wrap">
                                <table class="manual-table">
                                    <thead>
                                        <tr>
                                            <th>Componente</th>
                                            <th>Pin Arduino</th>
                                            <th>Función y Lógica</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><strong>Entrada y Servo 1</strong></td>
                                            <td><code>A1 (PC1)</code> PWM</td>
                                            <td>Barrera de ingreso SG90 (izq.): <code>0°</code> cerrada / <code>90°</code> abierta cuando llega un auto y hay lugar libre.</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Salida y Servo 2</strong></td>
                                            <td><code>D12 (PB4)</code> PWM</td>
                                            <td>Barrera de egreso SG90 (der.): sube a <code>90°</code> cuando un auto estacionado solicita salir.</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Sensores IR 1 e IR 2</strong></td>
                                            <td><code>A3</code> y <code>A0</code></td>
                                            <td>Sensores infrarrojos <code>FC-51</code> (PULLUP, <code>LOW</code> = detección) con filtro antirrebote de <code>50 ms</code>.</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Plaza 1 y Plaza 2</strong></td>
                                            <td>HC-SR04 + LED</td>
                                            <td>Dos espacios de estacionamiento con sensor ultrasónico e indicador luminoso LED.</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Display 7 Segmentos</strong></td>
                                            <td><code>D2–D7</code> y <code>D10</code></td>
                                            <td>Ánodo común (<code>+5V</code>, <code>220–330 Ω</code>) abajo al centro; muestra en vivo el contador de plazas libres.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div class="manual-tech-strip">
                                <span><strong>FSM No Bloqueante (<code>millis()</code>):</strong> <code>CERRADA → ABIERTA (≥1000 ms + 1500 ms despeje) → CIERRE → REARME (800 ms)</code></span>
                                <span><strong>Telemetría UART 9600 bps (500 ms):</strong> <code>p1,p2,libres,barrera_in,barrera_out</code> (ej. <code>1,0,1,1,0</code>)</span>
                                <span><strong>Equipo ET N° 5 (7° Año 2026):</strong> Arrieta, Peralta, Ruiz Diaz, Tejeda, Obregón, Torres, Coronel.</span>
                            </div>
                        `
                    },
                    {
                        id: "troubleshooting",
                        label: "Solución de Problemas",
                        icon: "fa-wrench",
                        html: `
                            <div class="manual-table-wrap">
                                <table class="manual-table">
                                    <thead>
                                        <tr>
                                            <th>Si ocurre esto...</th>
                                            <th>Solución recomendada</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><strong>"USB desconectado" / "SIN DATOS" o display apagado</strong></td>
                                            <td>Revisá que el cable USB esté bien enchufado a la PC, verificá el puerto serie (ej. <code>COM3</code>), el LED de encendido del Arduino Nano y el pin común del display a <code>+5V</code>.</td>
                                        </tr>
                                        <tr>
                                            <td><strong>La barrera de entrada no sube al llegar un auto</strong></td>
                                            <td>Mirá el contador: si marca <strong>0</strong>, el estacionamiento está lleno y el bloqueo es normal. Si marca <code>1</code> o <code>2</code>, acercá el auto al <em>Sensor IR 1</em> o ajustá el potenciómetro del <code>FC-51</code>.</td>
                                        </tr>
                                        <tr>
                                            <td><strong>La barrera sube sola sin autos cerca</strong></td>
                                            <td>Evitá luz solar directa o lámparas fuertes sobre los sensores infrarrojos y bajá la sensibilidad girando el potenciómetro en sentido antihorario.</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Vibración o falta de torque en los servos</strong></td>
                                            <td>Usá una fuente externa dedicada de <code>5V / 1A</code> y comprobá que el brazo plástico gire libremente sin trabas ni rozamientos.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        `
                    }
                ]
            },
            mainImage: "Interfaz.png",
            webUrl: null,
            webStatus: "Presentación en Canva",
            repoUrl: null,
            repoStatus: "Prototipo Académico",
            canvaUrl: "https://canva.link/uisehwjuyh9fk7u"
        },
        {
            title: "Vitalia — Almacén Saludable",
            category: "E-commerce • Plan de Negocios",
            filterGroup: "web",
            featured: false,
            hasDiagrams: true,
            diagramLabel: "Web + Repo + Identidad",
            highlightStat: "Tienda Oficial + Plan 20 Puntos",
            description: "Tienda web oficial y Plan de Negocios Integral para Vitalia (Ranelagh): catálogo natural, sin TACC y a granel con selector de gramos y pedidos por WhatsApp.",
            details: "Proyecto integral para Vitalia - Almacén Saludable (Ranelagh, Berazategui). Unifica el Plan de Negocios interactivo de 20 puntos (Identidad, Pitch, Catálogo, Finanzas, FODA, Branding, Canvas, AFIP & Gantt) con la Tienda Oficial Web con catálogo dinámico, selección de gramaje a granel y envío directo del pedido por WhatsApp.",
            summaryPoints: [
                "Tienda web desplegada en producción con catálogo orgánico, sin TACC y selector de gramos.",
                "Pedidos directos a WhatsApp sin fricción + Plan de Negocios interactivo de 20 secciones.",
                "Código abierto disponible en GitHub y sistema de identidad visual propio (imagotipo/isotipo)."
            ],
            tags: ["HTML5", "CSS3", "JavaScript", "E-commerce", "WhatsApp Orders"],
            appSlides: [
                { src: "HOMEWEBVitalia.png", caption: "Vitalia — Portada Web Oficial & Propuesta Saludable" },
                { src: "VITALIA2.png", caption: "Catálogo de productos naturales y vista de tienda" },
                { src: "HOMEvitalia.png", caption: "Vitalia — Portada" }
            ],
            canvaSlides: [
                { src: "assets/canva/vitalia_imagotipo.jpg", caption: "Identidad Visual — Imagotipo Vitalia" },
                { src: "assets/canva/vitalia_isotipo.jpg", caption: "Identidad Visual — Isotipo Orgánico (Ranelagh)" }
            ],
            mainImage: "HOMEWEBVitalia.png",
            webUrl: "https://vitaliarane.netlify.app/",
            repoUrl: "https://github.com/vitaliaranelagh/vitaliarane"
        },
        {
            title: "CalendarioTec5 — KRONOS",
            category: "Firebase • Gestión Escolar",
            filterGroup: "sistemas",
            featured: false,
            hasDiagrams: true,
            diagramLabel: "App Real + 6 Slides Canva",
            highlightStat: "Google Firebase • Tiempo Real",
            description: "Aplicación web KRONOS para vicedirección escolar (Técnica N°5): calendario interactivo, listas por urgencia, alertas de proximidad y sincronización en Firebase.",
            details: "Presentado junto a Enzo Kundt. KRONOS digitaliza las planillas en papel del equipo de vicedirección escolar eliminando pérdidas de información y superposiciones de eventos. Cuenta con calendario mensual interactivo, sidebar de tareas (Todas / Pendientes / Hechas), niveles de urgencia, alertas de proximidad, modo claro/oscuro e infraestructura Google Firebase con autenticación y copias automáticas en la nube.",
            summaryPoints: [
                "App web en producción con calendario interactivo, gestión de tareas, estados y modo claro/oscuro.",
                "Sincronización instantánea en Google Firebase con autenticación individual y backups automáticos.",
                "Incluye presentación completa en Canva con comparativa Antes (Papel) vs. Ahora (KRONOS)."
            ],
            tags: ["Firebase", "JavaScript", "Tiempo Real", "Auth", "KRONOS"],
            appSlides: [
                { src: "HomeCalendario.png", caption: "KRONOS — Vista mensual interactiva y barra lateral de tareas" },
                { src: "CalendarioDash.png", caption: "Panel de control y seguimiento rápido de actividades" },
                { src: "calendario.png", caption: "Gestión de eventos, prioridades y alertas escolares" }
            ],
            canvaSlides: [
                { src: "assets/canva/kronos_1_portada.jpg", caption: "Portada — Digitalización Escolar KRONOS" },
                { src: "assets/canva/kronos_2_intro.jpg", caption: "Presentación y Propósito de KRONOS" },
                { src: "assets/canva/kronos_3_modulos.jpg", caption: "Listas Dinámicas, Categorización y Alertas" },
                { src: "assets/canva/kronos_4_firebase.jpg", caption: "Gestión Eficiente y Edición Inmediata" },
                { src: "assets/canva/kronos_5_comparativa.jpg", caption: "Infraestructura Centralizada en Google Firebase" },
                { src: "assets/canva/kronos_6_seguridad.jpg", caption: "Comparativa de Sistemas: Antes vs. Ahora" }
            ],
            mainImage: "HomeCalendario.png",
            webUrl: "https://calendariotec5.netlify.app/",
            repoUrl: "https://github.com/joakoobr/CalendarioTec5",
            canvaUrl: "https://www.canva.com/design/DAHLERnqvY4/DmuvLl5kc6g88mahaE3-_A/edit"
        },
        {
            title: "PromoKiosco",
            category: "Web Studio • Estudio de Ofertas",
            filterGroup: "sistemas",
            featured: false,
            hasDiagrams: false,
            highlightStat: "Wizard 5 pasos • Post 1:1 & Historia 9:16",
            description: "Estudio web interactivo para crear flyers, combos y promociones de almacén y kiosco en 5 pasos con vista previa en vivo para Instagram y descarga inmediata.",
            details: "Herramienta web diseñada para comercios de cercanía que necesitan generar piezas promocionales profesionales sin software de diseño complejo. Ofrece un asistente guiado de 5 pasos (Fotos, Precios, Estilo, Fondo, Publicar), cálculo automático de porcentaje OFF y ahorro, vista previa simultánea en formatos Post 1:1 e Historia 9:16, y exportación lista para guardar, descargar o imprimir.",
            summaryPoints: [
                "Flujo guiado en 5 pasos: carga de hasta 4 fotos, cálculo automático de descuentos y personalización.",
                "Vista previa en tiempo real en formato Post 1:1 e Historia 9:16 con exportación e impresión.",
                "Desplegado en Netlify con código fuente público en GitHub."
            ],
            tags: ["JavaScript", "HTML5", "CSS3", "Flyer Studio", "UI Interactiva"],
            appSlides: [
                { src: "HOMEpromos.png", caption: "PromoKiosco — Estudio de Ofertas (Paso 1 y Vista Previa 1:1)" },
                { src: "promo3.png", caption: "Personalización de estilos, precios y descuentos" },
                { src: "PROMO4.png", caption: "Configuración fondo de flyer" },
                { src: "PROMO5.png", caption: "Configuración final y exportación lista para publicar" }
            ],
            canvaSlides: [],
            mainImage: "HOMEpromos.png",
            webUrl: "https://promokiosco.netlify.app/",
            repoUrl: "https://github.com/joakoobr/PromoKiosco"
        },
        {
            title: "ObrBarber — Gestión de Turnos",
            category: "Firebase • Gestión Barbería",
            filterGroup: "sistemas",
            featured: false,
            hasDiagrams: false,
            highlightStat: "Agenda Multi-Barbero en Tiempo Real",
            description: "Sistema web de gestión moderna para barbería con creación rápida de turnos, asignación por barbero, agrupación temporal y edición/cancelación al instante.",
            details: "Aplicación web operativa para administrar turnos de barbería. Permite registrar nuevos turnos (+ Nuevo Turno), asignar barbero responsable, organizar automáticamente la agenda en 'Próximos Turnos' y 'Resto del Mes', y editar o cancelar reservas con persistencia en la nube.",
            summaryPoints: [
                "Interfaz limpia y ágil orientada al trabajo diario en salón (+ Nuevo Turno en un clic).",
                "Soporte multi-barbero con edición y borrado instantáneo por reserva.",
                "Organización inteligente en bloques temporales ('Próximos Turnos' y 'Resto del Mes')."
            ],
            tags: ["Firebase", "JavaScript", "Gestión de Turnos", "Multi-Barbero", "Web App"],
            appSlides: [
                { src: "HOMEObr.png", caption: "ObrBarber — Panel de agenda, próximos turnos y gestión" },
                { src: "obrbarber.jpg", caption: "Identidad oficial ObrBarber Studio" },
                { src: "1.png", caption: "Resultado en salón — Fade & Diseño" },
                { src: "4.png", caption: "Perfilado y texturas — Berazategui" }
            ],
            canvaSlides: [],
            mainImage: "HOMEObr.png",
            webUrl: "https://dreamy-narwhal-175135.netlify.app/",
            repoUrl: null,
            repoStatus: "Pendiente"
        },
        {
            title: "CursosMI",
            category: "E-commerce • Plataforma Educativa",
            filterGroup: "web",
            featured: false,
            hasDiagrams: false,
            highlightStat: "Fullstack en Render • Catálogo & Carrito",
            description: "Plataforma web desplegada para comercialización y acceso a cursos online con catálogo filtrable, temarios detallados, carrito de compras y área de usuario.",
            details: "Aplicación web educativa orientada a la venta y consumo de cursos digitales. Desplegada en Render, ofrece exploración de catálogo por categoría, fichas de curso con temario, gestión de carrito y experiencia responsive enfocada en conversión y claridad.",
            summaryPoints: [
                "Despliegue web activo en Render con catálogo de cursos y navegación fluida.",
                "Estructura pensada para compra ágil, temarios claros y panel de estudiante.",
                "Diseño responsive adaptable a celulares, tablets y escritorio."
            ],
            tags: ["Web App", "HTML/CSS", "JavaScript", "Render", "E-commerce"],
            appSlides: [{ src: "HOMEcursos.png", caption: "Identidad oficial CursosMi" },
            { src: "Cursos.png", caption: "CursosMI — Interfaz principal y catálogo de cursos" },
            { src: "Cursos2.png", caption: "CursosMI — Descripcion de cursos y clases" }
            ],
            canvaSlides: [],
            mainImage: "Cursos.png",
            webUrl: "https://cursosmi-vlj9.onrender.com/cursosmi",
            repoUrl: null,
            repoStatus: "Pendiente"
        },
        {
            title: "MIbot — ChatBot IA para Lavadero (No Limits Park)",
            category: "ChatBot IA • WhatsApp • SaaS Multi-Tenant",
            filterGroup: "ia",
            featured: false,
            hasDiagrams: false,
            highlightStat: "Node.js + WhatsApp Baileys • Groq & Gemini Vision",
            description: "Plataforma SaaS Multi-Tenant y ChatBot de WhatsApp con IA (Groq + Google Gemini) para Lavadero No Limits Park (Ranelagh): cotización automática, visión artificial de vehículos, turnos en SQLite y Panel Admin.",
            details: "Desarrollado en 7° 2° de la Tecnicatura en Programación (E.E.S.T. N° 5 de Berazategui) y aplicado a Lavadero No Limits Park (C. 137 4213, Ranelagh, Buenos Aires). Combina un backend en Node.js 20 / Express con conexión directa a WhatsApp Web mediante @whiskeysockets/baileys, inferencia conversacional en cascada con Groq SDK (groq/compound y Llama 3.3 70B) y fallback automático en Google Gemini 1.5 Flash. Integra reconocimiento visual de vehículos con Gemini Vision cruzado contra un catálogo local de 31 modelos (car_dimensions.json), geolocalización vía OpenStreetMap Nominatim, generación dinámica de códigos QR, persistencia en SQLite 3 (lavanderia.db: tablas tenants, servicios, turnos y token_logs con telemetría de tokens de IA), simulador web interactivo, Panel Admin SaaS, capa paralela PHP y configuración Docker para despliegue 24/7 en Render o Railway.",
            summaryPoints: [
                "Atención 24/7 por WhatsApp Web (@whiskeysockets/baileys) con cascada de modelos IA: Groq (Llama 3.3 70B / compound) y fallback automático en Google Gemini 1.5 Flash.",
                "Visión artificial con Gemini Vision y catálogo automotriz local de 31 modelos (car_dimensions.json) para sugerir el servicio y cotizar según el vehículo.",
                "Arquitectura SaaS Multi-Tenant en Node.js / Express + SQLite 3 (tenants, servicios, turnos y telemetría token_logs), Panel Admin, QR dinámico, OpenStreetMap y Docker."
            ],
            tags: ["Node.js / Express", "WhatsApp Baileys", "Groq & Gemini IA", "Gemini Vision", "SQLite 3", "SaaS Multi-Tenant"],
            appSlides: [
                { src: "HOMElavadero.png", caption: "MIbot — Interfaz principal No Limits Park: simulador de chat IA, servicios y agendamiento" },
                { src: "chat.png", caption: "Conversación en vivo con MIbot conectado a lavanderia.db (turnos, precios y chips rápidos)" },
                { src: "agendas.png", caption: "Servicios Disponibles (Simple, Completo, VIP Acrílico) y formulario de Agendar Turno Directo" }
            ],
            canvaSlides: [],
            mainImage: "HOMElavadero.png",
            webUrl: null,
            webStatus: "Demo local / Docker (Render & Railway)",
            repoUrl: null,
            repoStatus: "Pendiente"
        },
        {
            title: "Tótem Interactivo — Asistente Virtual EEST N°5",
            category: "IoT • Arduino PIR • Web Serial API",
            filterGroup: "ia",
            featured: false,
            hasDiagrams: false,
            highlightStat: "Arduino PIR + Web Serial • 20 Audios & Lip-Sync",
            description: "Asistente virtual físico para la EEST N° 5: detecta presencia con sensor PIR en Arduino, se conecta directo al navegador vía Web Serial API y saluda presentando la escuela con una cara animada que habla en Canvas 2D.",
            details: "Sistema interactivo que une hardware y web sin servidores intermedios. El firmware en Arduino (totem-arduino.ino) monitorea un sensor infrarrojo pasivo PIR en el pin 7 exigiendo 3 segundos de presencia sostenida, bloqueo hasta despeje (waitingForClear) y cooldown de 5 segundos antes de emitir el comando TRIGGER a 9600 bps. La interfaz web (HTML5 Canvas + JavaScript Vanilla) se vincula al puerto serie mediante la Web Serial API (navigator.serial + TextDecoder en streaming), dibuja a 60 FPS un rostro animado con respiración suave, parpadeo automático e interpolación lineal (Lerp) en la boca, y reproduce secuencialmente 20 audios WAV sincronizados con sus 20 archivos de visemas de Rhubarb Lip Sync.",
            summaryPoints: [
                "Detección física anti-rebotes en Arduino (sensor PIR pin 7): presencia sostenida de 3 s, cooldown de 5 s y señal serial TRIGGER a 9600 bps.",
                "Conexión directa Arduino → Navegador con Web Serial API (sin backend ni pasarelas intermedias).",
                "Rostro animado en HTML5 Canvas 2D con respiración, parpadeo y lip-sync suavizado (Lerp) sobre 20 locuciones WAV y visemas de Rhubarb."
            ],
            tags: ["HTML5 Canvas", "JavaScript", "Web Serial API", "Arduino / C++", "Sensor PIR", "Rhubarb Lip Sync"],
            appSlides: [
                { src: "totem_home.png", caption: "Tótem EEST N° 5 — Rostro animado en reposo listo para vincular Arduino por Web Serial API" },
                { src: "totem_hablando.png", caption: "Animación labial en tiempo real (visemas Rhubarb + interpolación Lerp) al recibir TRIGGER" }
            ],
            canvaSlides: [],
            mainImage: "totem_home.png",
            webUrl: null,
            webStatus: "App local (Web Serial + Arduino)",
            repoUrl: "https://github.com/gonzalezalan-23/Totem"
        }
    ];


    // ============================================================
    //  1. CURSOR PERSONALIZADO
    // ============================================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const interactiveItems = document.querySelectorAll('a, button, .proyecto-img-side, .stack-item, .ig-post, .carta-trayectoria');

    if (window.innerWidth > 768 && cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
            cursorOutline.animate({
                left: `${e.clientX}px`,
                top: `${e.clientY}px`
            }, { duration: 150, fill: "forwards" });
        });
    }

    interactiveItems.forEach(item => {
        item.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
        item.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });


    // ============================================================
    //  2. SCROLL REVEAL (IntersectionObserver)
    // ============================================================
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            obs.unobserve(entry.target);
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));


    // ============================================================
    //  3. DUAL-MODE HERO SWITCH ("PROGRAMADOR" vs "BARBERÍA") + FOTOS DINÁMICAS EN AMBOS MODOS
    // ============================================================
    const allHeroSlides = document.querySelectorAll('.hero-slide');
    const devSlides = document.querySelectorAll('.hero-slide.dev-slide');
    const barberSlides = document.querySelectorAll('.hero-slide.barber-slide');
    const heroDevDots = document.querySelectorAll('.hero-dev-dot');
    const heroBarberDots = document.querySelectorAll('.hero-dot');
    const heroDynamicText = document.getElementById('heroDynamicText');
    const personaButtons = document.querySelectorAll('.persona-btn');
    const panelDev = document.getElementById('panelDev');
    const panelBarber = document.getElementById('panelBarber');
    const dynamicMarquee = document.getElementById('dynamicMarquee');
    const heroSection = document.getElementById('inicio');

    let currentPersona = 'dev';
    let currentDevIdx = 0;
    let currentBarberIdx = 0;
    let heroTimer = null;

    const marqueeTexts = {
        dev: '✦ ARQUITECTURA LIMPIA ✦ FIREBASE REALTIME ✦ PYTHON & LÓGICA ✦ INTERFACES LIQUID GLASS 26 ✦ RESOLUCIÓN DE PROBLEMAS ✦ FULLSTACK WEB ✦ ARQUITECTURA LIMPIA ✦ FIREBASE REALTIME ✦ PYTHON & LÓGICA ✦ INTERFACES LIQUID GLASS 26 ✦ RESOLUCIÓN DE PROBLEMAS ✦ FULLSTACK WEB',
        barber: '✦ CORTES PRECISOS ✦ FADE & PERFILADO ✦ +820HS FORMACIÓN CERTIFICADA ✦ OBRBARBER STUDIO ✦ ATENCIÓN PERSONALIZADA ✦ TURNOS POR DM @OBRBARBER ✦ CORTES PRECISOS ✦ FADE & PERFILADO ✦ +820HS FORMACIÓN CERTIFICADA ✦ OBRBARBER STUDIO ✦ ATENCIÓN PERSONALIZADA ✦ TURNOS POR DM @OBRBARBER'
    };

    function setHeroSlide(idx) {
        allHeroSlides.forEach(s => s.classList.remove('active'));
        heroDevDots.forEach(d => d.classList.remove('active'));
        heroBarberDots.forEach(d => d.classList.remove('active'));

        if (currentPersona === 'dev' && devSlides.length) {
            currentDevIdx = (idx + devSlides.length) % devSlides.length;
            devSlides[currentDevIdx].classList.add('active');
            if (heroDevDots[currentDevIdx]) heroDevDots[currentDevIdx].classList.add('active');
        } else if (barberSlides.length) {
            currentBarberIdx = (idx + barberSlides.length) % barberSlides.length;
            barberSlides[currentBarberIdx].classList.add('active');
            if (heroBarberDots[currentBarberIdx]) heroBarberDots[currentBarberIdx].classList.add('active');
        }
    }

    function restartHeroAutoplay() {
        clearInterval(heroTimer);
        heroTimer = setInterval(() => {
            if (currentPersona === 'dev') {
                setHeroSlide(currentDevIdx + 1);
            } else {
                setHeroSlide(currentBarberIdx + 1);
            }
        }, 4200);
    }

    function applyPersonaMode(mode) {
        if (mode === currentPersona) return;
        currentPersona = mode;
        document.body.dataset.persona = mode;

        personaButtons.forEach(btn => {
            const isMatch = btn.dataset.mode === mode;
            btn.classList.toggle('active', isMatch);
            btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
        });

        if (heroSection) {
            heroSection.classList.remove('persona-morph-wave');
            void heroSection.offsetWidth;
            heroSection.classList.add('persona-morph-wave');
        }

        if (panelDev && panelBarber) {
            panelDev.classList.toggle('active', mode === 'dev');
            panelDev.setAttribute('aria-hidden', mode === 'dev' ? 'false' : 'true');
            panelBarber.classList.toggle('active', mode === 'barber');
            panelBarber.setAttribute('aria-hidden', mode === 'barber' ? 'false' : 'true');
        }

        if (dynamicMarquee && marqueeTexts[mode]) {
            dynamicMarquee.textContent = marqueeTexts[mode];
        }

        setHeroSlide(mode === 'dev' ? currentDevIdx : currentBarberIdx);
        restartHeroAutoplay();
    }

    personaButtons.forEach(btn => {
        btn.addEventListener('click', () => applyPersonaMode(btn.dataset.mode || 'dev'));
    });

    setHeroSlide(0);
    restartHeroAutoplay();

    heroDevDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const idx = parseInt(dot.dataset.devSlide, 10) || 0;
            if (currentPersona !== 'dev') applyPersonaMode('dev');
            setHeroSlide(idx);
            restartHeroAutoplay();
        });
    });

    heroBarberDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const idx = parseInt(dot.dataset.slide, 10) || 0;
            if (currentPersona !== 'barber') applyPersonaMode('barber');
            setHeroSlide(idx);
            restartHeroAutoplay();
        });
    });

    if (heroDynamicText) {
        const phrases = [
            "Código estructurado, sistemas reales e interfaces Liquid Glass.",
            "Aplicaciones en producción: Vitalia, KRONOS, PromoKiosco y ObrBarber.",
            "Firebase Realtime, Python, SQL y diseño interactivo en 60/120 FPS."
        ];
        let phraseIdx = 0;
        setInterval(() => {
            phraseIdx = (phraseIdx + 1) % phrases.length;
            heroDynamicText.style.opacity = '0';
            setTimeout(() => {
                heroDynamicText.textContent = phrases[phraseIdx];
                heroDynamicText.style.opacity = '1';
            }, 260);
        }, 4200);
    }

    // ============================================================
    //  3B. FILTRO INTERACTIVO DE HERRAMIENTAS (STACK)
    // ============================================================
    const stackChips = document.querySelectorAll('.stack-chip');
    const stackItems = document.querySelectorAll('#stackGrid .stack-item');
    stackChips.forEach(chip => {
        chip.addEventListener('click', () => {
            stackChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const filter = chip.dataset.stackFilter;
            stackItems.forEach(item => {
                const match = filter === 'all' || item.dataset.group === filter;
                item.classList.toggle('is-dimmed', !match);
                item.classList.toggle('is-highlighted', filter !== 'all' && match);
            });
        });
    });


    // ============================================================
    //  4. MENÚ MÓVIL
    // ============================================================
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const dropdown = document.querySelector('.dropdown');
    const dropdownToggle = document.querySelector('.dropdown-toggle');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-xmark');
            } else {
                icon.classList.replace('fa-xmark', 'fa-bars');
                if (dropdown) dropdown.classList.remove('open');
            }
        });

        if (dropdownToggle && dropdown) {
            dropdownToggle.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    dropdown.classList.toggle('open');
                }
            });
        }

        document.querySelectorAll('.nav-links a:not(.dropdown-toggle)').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    navLinks.classList.remove('active');
                    mobileToggle.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
                    if (dropdown) dropdown.classList.remove('open');
                }
            });
        });
    }


    // ============================================================
    //  5. PARTÍCULAS
    // ============================================================
    const particlesContainer = document.getElementById('particles-container');
    if (particlesContainer && window.innerWidth > 768) {
        for (let i = 0; i < 20; i++) {
            const p = document.createElement('div');
            p.classList.add('particle');
            const size = Math.random() * 4 + 1;
            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.left = `${Math.random() * 100}vw`;
            p.style.animationDuration = `${Math.random() * 15 + 10}s`;
            p.style.animationDelay = `${Math.random() * 10}s`;
            particlesContainer.appendChild(p);
        }
    }


    // ============================================================
    //  6. PROJECTS — DESTACADOS + CASCADA 2×SLIDE + GRID "TODOS" DE A 2
    // ============================================================
    const featuredProjectsGrid = document.getElementById('featuredProjectsGrid');
    const projectsTrack = document.getElementById('projectsTrack');
    const projectsSliderWrapper = document.getElementById('projectsSliderWrapper');
    const projectsBentoGrid = document.getElementById('projectsBentoGrid');
    const projectsDuoTrack = document.getElementById('projectsDuoTrack');
    const projectsDuoPagination = document.getElementById('projectsDuoPagination');
    const sliderDotsContainer = document.getElementById('sliderDots');
    const projectsLiveCounter = document.getElementById('projectsLiveCounter');
    const filterButtons = document.querySelectorAll('.proj-filter-btn');
    const viewModeButtons = document.querySelectorAll('.view-mode-btn');

    let currentSlide = 0;
    let totalSlides = 1;
    let currentDuoPage = 0;
    let totalDuoPages = 1;
    let activeProjectFilter = 'all';
    let activeViewMode = 'cascade'; // 'cascade' (2 superpuestos en cascada) | 'grid' (Todos paginado/desplazable de a 2)

    function createCardLinksBadges(project) {
        const webChip = project.webUrl
            ? `<a href="${project.webUrl}" target="_blank" rel="noopener" class="card-quick-link live" onclick="event.stopPropagation()"><i class="fa-solid fa-globe"></i> ${project.webLabel ? 'Figma' : 'Web'}</a>`
            : (project.canvaUrl
                ? `<a href="${project.canvaUrl}" target="_blank" rel="noopener" class="card-quick-link canva" onclick="event.stopPropagation()"><i class="fa-solid fa-display"></i> Canva</a>`
                : `<span class="card-quick-link pending"><i class="fa-regular fa-clock"></i> ${project.webStatus || 'Demo pend.'}</span>`);

        const repoChip = project.repoUrl
            ? `<a href="${project.repoUrl}" target="_blank" rel="noopener" class="card-quick-link repo" onclick="event.stopPropagation()"><i class="fa-brands fa-github"></i> Repo</a>`
            : `<span class="card-quick-link pending" title="Repositorio ${project.repoStatus || 'pendiente'}"><i class="fa-brands fa-github"></i> ${project.repoStatus || 'Pendiente'}</span>`;

        return `${webChip}${repoChip}`;
    }

    function buildFeaturedProjects() {
        if (!featuredProjectsGrid) return;
        const featuredList = projectsData
            .map((proj, origIndex) => ({ proj, origIndex }))
            .filter(item => item.proj.featured)
            .sort((a, b) => (a.proj.featuredOrder || 99) - (b.proj.featuredOrder || 99));

        featuredProjectsGrid.innerHTML = featuredList.map(({ proj, origIndex }) => {
            const totalMedia = (proj.appSlides?.length || 0) + (proj.canvaSlides?.length || 0);
            return `
                <article class="featured-card" onclick="openModal(${origIndex})">
                    <div class="featured-card-thumb">
                        <img src="${proj.mainImage}" alt="${proj.title}" loading="lazy">
                        <span class="featured-pill-badge"><i class="fa-solid fa-star"></i> Destacado</span>
                        <span class="featured-media-count">${totalMedia} vistas</span>
                    </div>
                    <div class="featured-card-body">
                        <span class="featured-cat">${proj.category}</span>
                        <h3>${proj.title}</h3>
                        <p>${proj.description}</p>
                        <div class="featured-card-actions">
                            <button type="button" class="btn-featured-summary" onclick="event.stopPropagation(); openModal(${origIndex}, { showSummary: true })">
                                <i class="fa-solid fa-list-check"></i> Ver resumen
                            </button>
                            <div class="card-quick-links">
                                ${createCardLinksBadges(proj)}
                            </div>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    function createProjectCardHTML(project, origIndex, extraClass = '') {
        const appCount = project.appSlides ? project.appSlides.length : 0;
        const canvaCount = project.canvaSlides ? project.canvaSlides.length : 0;
        const totalMedia = appCount + canvaCount;
        const badgeHTML = project.hasDiagrams
            ? `<span class="diagram-badge"><i class="fa-solid fa-sitemap"></i> ${project.diagramLabel}</span>`
            : `<span class="diagram-badge subtle"><i class="fa-solid fa-images"></i> ${totalMedia} vistas</span>`;

        return `
            <article class="proyecto-card-new is-active-slide ${extraClass}" data-project="${origIndex}" role="button" tabindex="0" aria-label="Abrir detalles del proyecto ${project.title}" onclick="openModal(${origIndex})" onkeydown="if(event.target===this&&(event.key==='Enter'||event.key===' ')){event.preventDefault();openModal(${origIndex});}">
                <div class="proyecto-info">
                    <div class="proyecto-meta-top">
                        <span class="proyecto-category">${project.category}</span>
                        ${badgeHTML}
                    </div>
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="proyecto-tags">
                        ${project.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                    </div>
                    <div class="proyecto-card-footer">
                        <div class="card-cta-group">
                            <button class="btn-ver-proyecto" onclick="event.stopPropagation(); openModal(${origIndex})">
                                <span>Ver Proyecto</span> <i class="fa-solid fa-expand"></i>
                            </button>
                            <button type="button" class="btn-card-summary" onclick="event.stopPropagation(); openModal(${origIndex}, { showSummary: true })">
                                <i class="fa-solid fa-list-check"></i> Ver resumen
                            </button>
                        </div>
                        <div class="card-quick-links">
                            ${createCardLinksBadges(project)}
                        </div>
                    </div>
                </div>
                <div class="proyecto-img-side">
                    <img src="${project.mainImage}" alt="${project.title}" loading="lazy">
                    <div class="proyecto-img-overlay">
                        <i class="fa-solid fa-layer-group"></i>
                        <span>${appCount > 0 && canvaCount > 0 ? `Slider Dual (${appCount} App • ${canvaCount} Canva)` : `Abrir ${totalMedia} diapositivas`}</span>
                    </div>
                </div>
                <span class="mobile-card-chevron" aria-hidden="true"><i class="fa-solid fa-chevron-right"></i></span>
            </article>
        `;
    }

    function getFilteredProjects() {
        return projectsData
            .map((proj, origIndex) => ({ proj, origIndex }))
            .filter(item => {
                if (activeProjectFilter === 'all') return true;
                if (activeProjectFilter === 'destacados') return Boolean(item.proj.featured);
                return item.proj.filterGroup === activeProjectFilter;
            });
    }

    function updateCounterLabel(filteredCount) {
        if (!projectsLiveCounter) return;
        if (activeViewMode === 'grid') {
            projectsLiveCounter.textContent = `Página ${currentDuoPage + 1} / ${totalDuoPages} • De a 2 (${filteredCount} total)`;
        } else {
            projectsLiveCounter.textContent = `Slide ${currentSlide + 1} / ${totalSlides} • ${filteredCount} proyectos`;
        }
    }

    function goToDuoPage(pageIdx, smooth = true) {
        if (!projectsDuoTrack) return;
        if (pageIdx < 0) pageIdx = totalDuoPages - 1;
        if (pageIdx >= totalDuoPages) pageIdx = 0;
        currentDuoPage = pageIdx;

        const pageWidth = projectsDuoTrack.clientWidth;
        projectsDuoTrack.scrollTo({
            left: currentDuoPage * pageWidth,
            behavior: smooth ? 'smooth' : 'auto'
        });

        if (projectsDuoPagination) {
            projectsDuoPagination.querySelectorAll('.duo-page-btn').forEach((btn, i) => {
                btn.classList.toggle('active', i === currentDuoPage);
            });
        }
        updateCounterLabel(getFilteredProjects().length);
    }

    if (projectsDuoTrack) {
        let duoScrollTimer = null;
        projectsDuoTrack.addEventListener('scroll', () => {
            clearTimeout(duoScrollTimer);
            duoScrollTimer = setTimeout(() => {
                const w = Math.max(1, projectsDuoTrack.clientWidth);
                const idx = Math.min(totalDuoPages - 1, Math.max(0, Math.round(projectsDuoTrack.scrollLeft / w)));
                if (idx !== currentDuoPage) {
                    currentDuoPage = idx;
                    if (projectsDuoPagination) {
                        projectsDuoPagination.querySelectorAll('.duo-page-btn').forEach((btn, i) => {
                            btn.classList.toggle('active', i === currentDuoPage);
                        });
                    }
                    updateCounterLabel(getFilteredProjects().length);
                }
            }, 60);
        }, { passive: true });
    }

    function buildProjectCards() {
        const filtered = getFilteredProjects();
        currentSlide = 0;
        currentDuoPage = 0;

        const pairs = [];
        for (let i = 0; i < filtered.length; i += 2) {
            pairs.push(filtered.slice(i, i + 2));
        }

        if (activeViewMode === 'grid') {
            if (projectsSliderWrapper) projectsSliderWrapper.hidden = true;
            if (sliderDotsContainer) sliderDotsContainer.hidden = true;
            if (projectsBentoGrid) projectsBentoGrid.hidden = false;

            totalDuoPages = Math.max(1, pairs.length);
            if (projectsDuoTrack) {
                projectsDuoTrack.innerHTML = pairs.map((pair, pIdx) => `
                    <div class="projects-duo-page" data-duo-page="${pIdx}">
                        ${pair.map(({ proj, origIndex }) => createProjectCardHTML(proj, origIndex, 'bento-mode-card')).join('')}
                    </div>
                `).join('');
                projectsDuoTrack.scrollLeft = 0;
            }

            if (projectsDuoPagination) {
                projectsDuoPagination.innerHTML = `
                    <button class="duo-nav-btn" id="duoPrevBtn" aria-label="Página anterior"><i class="fa-solid fa-chevron-left"></i> Anterior</button>
                    <div class="duo-pages-list">
                        ${pairs.map((_, i) => `<button class="duo-page-btn ${i === 0 ? 'active' : ''}" data-page="${i}">${i + 1}</button>`).join('')}
                    </div>
                    <button class="duo-nav-btn" id="duoNextBtn" aria-label="Página siguiente">Siguiente <i class="fa-solid fa-chevron-right"></i></button>
                `;
                projectsDuoPagination.querySelector('#duoPrevBtn')?.addEventListener('click', () => goToDuoPage(currentDuoPage - 1));
                projectsDuoPagination.querySelector('#duoNextBtn')?.addEventListener('click', () => goToDuoPage(currentDuoPage + 1));
                projectsDuoPagination.querySelectorAll('.duo-page-btn').forEach(btn => {
                    btn.addEventListener('click', () => goToDuoPage(parseInt(btn.dataset.page, 10) || 0));
                });
            }

            updateCounterLabel(filtered.length);
            if (typeof window.__bindDynamicLiquidGlass === 'function') window.__bindDynamicLiquidGlass();
            return;
        }

        // Modo Carrusel en Cascada: 2 cards superpuestas en cascada por slide
        if (projectsSliderWrapper) projectsSliderWrapper.hidden = false;
        if (sliderDotsContainer) sliderDotsContainer.hidden = false;
        if (projectsBentoGrid) projectsBentoGrid.hidden = true;
        if (!projectsTrack) return;

        projectsTrack.innerHTML = '';
        totalSlides = Math.max(1, pairs.length);

        pairs.forEach((pair, slideIdx) => {
            const slideEl = document.createElement('div');
            slideEl.className = 'projects-cascade-slide' + (slideIdx === 0 ? ' is-current-slide' : '');
            const topCard = pair[0]
                ? createProjectCardHTML(pair[0].proj, pair[0].origIndex, 'cascade-card-top')
                : '';
            const bottomCard = pair[1]
                ? createProjectCardHTML(pair[1].proj, pair[1].origIndex, 'cascade-card-bottom')
                : '';
            slideEl.innerHTML = topCard + bottomCard;
            projectsTrack.appendChild(slideEl);
        });

        projectsTrack.style.transform = 'translateX(0%)';

        if (sliderDotsContainer) {
            sliderDotsContainer.innerHTML = '';
            pairs.forEach((_, i) => {
                const dot = document.createElement('button');
                dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
                dot.setAttribute('aria-label', `Grupo de proyectos ${i + 1}`);
                dot.addEventListener('click', () => goToSlide(i));
                sliderDotsContainer.appendChild(dot);
            });
        }

        updateCounterLabel(filtered.length);
        if (typeof window.__bindDynamicLiquidGlass === 'function') window.__bindDynamicLiquidGlass();
    }

    let slideBlurTimer = null;
    function goToSlide(index) {
        if (activeViewMode !== 'cascade') return;
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        currentSlide = index;

        if (projectsTrack) {
            projectsTrack.classList.add('is-sliding');
            projectsTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

            const slideEls = projectsTrack.querySelectorAll('.projects-cascade-slide');
            slideEls.forEach((sl, i) => {
                sl.classList.toggle('is-current-slide', i === currentSlide);
            });

            clearTimeout(slideBlurTimer);
            slideBlurTimer = setTimeout(() => {
                projectsTrack.classList.remove('is-sliding');
            }, 420);
        }

        if (sliderDotsContainer) {
            const dots = sliderDotsContainer.querySelectorAll('.slider-dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentSlide);
            });
        }

        updateCounterLabel(getFilteredProjects().length);
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeProjectFilter = btn.dataset.filter || 'all';
            buildProjectCards();
        });
    });

    viewModeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            viewModeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeViewMode = btn.dataset.view || 'cascade';
            buildProjectCards();
        });
    });

    // Nav buttons
    const prevSliderBtn = document.querySelector('.slider-prev');
    const nextSliderBtn = document.querySelector('.slider-next');

    if (prevSliderBtn) {
        prevSliderBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    }
    if (nextSliderBtn) {
        nextSliderBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
    }

    // Swipe support
    if (projectsTrack) {
        let touchStartX = 0;
        let touchEndX = 0;

        projectsTrack.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        projectsTrack.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            if (touchEndX < touchStartX - 50) goToSlide(currentSlide + 1);
            if (touchEndX > touchStartX + 50) goToSlide(currentSlide - 1);
        }, { passive: true });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('projectModal');
        if (modal && modal.classList.contains('active')) return; // skip if modal open
        if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
        if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    });

    // Build on load
    buildFeaturedProjects();
    buildProjectCards();


    // ============================================================
    //  7. MODAL DE PROYECTOS — SLIDER DUAL (APP/WEB vs CANVA) + VER RESUMEN + WEB & REPO
    // ============================================================
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalDetails = document.getElementById('modalDetails');
    const modalTags = document.getElementById('modalTags');
    const modalGalleryTrack = document.getElementById('modalGalleryTrack');
    const modalGalleryCounter = document.getElementById('modalGalleryCounter');
    const modalSlideCaption = document.getElementById('modalSlideCaption');
    const modalThumbsStrip = document.getElementById('modalThumbsStrip');
    const modalActions = document.getElementById('modalActions');
    const btnSliderApp = document.getElementById('btnSliderApp');
    const btnSliderCanva = document.getElementById('btnSliderCanva');
    const countAppSlides = document.getElementById('countAppSlides');
    const countCanvaSlides = document.getElementById('countCanvaSlides');
    const btnToggleSummary = document.getElementById('btnToggleSummary');
    const modalSummaryPanel = document.getElementById('modalSummaryPanel');
    const modalSummaryList = document.getElementById('modalSummaryList');
    const modalHighlightStat = document.getElementById('modalHighlightStat');
    const modalManualSection = document.getElementById('modalManualSection');
    const manualKicker = document.getElementById('manualKicker');
    const manualHeading = document.getElementById('manualHeading');
    const manualBadge = document.getElementById('manualBadge');
    const manualTabs = document.getElementById('manualTabs');
    const manualBody = document.getElementById('manualBody');

    function renderProjectManual(manual) {
        if (!modalManualSection || !manualTabs || !manualBody) return;
        if (!manual || !Array.isArray(manual.tabs) || !manual.tabs.length) {
            modalManualSection.hidden = true;
            manualTabs.innerHTML = '';
            manualBody.innerHTML = '';
            return;
        }

        if (manualKicker) manualKicker.textContent = manual.kicker || 'MANUAL DE USUARIO';
        if (manualHeading) manualHeading.textContent = manual.heading || 'Guía de Uso';
        if (manualBadge) manualBadge.textContent = manual.badge || '';

        const activateTab = (tabId) => {
            const tabData = manual.tabs.find(t => t.id === tabId) || manual.tabs[0];
            manualTabs.querySelectorAll('.manual-tab-btn').forEach(btn => {
                const isActive = btn.dataset.manualTab === tabData.id;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
            manualBody.innerHTML = tabData.html;
        };

        manualTabs.innerHTML = manual.tabs.map((tab, i) => `
            <button type="button" class="manual-tab-btn ${i === 0 ? 'active' : ''}" data-manual-tab="${tab.id}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}">
                <i class="fa-solid ${tab.icon || 'fa-circle-info'}"></i> <span>${tab.label}</span>
            </button>
        `).join('');

        manualTabs.querySelectorAll('.manual-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => activateTab(btn.dataset.manualTab));
        });

        activateTab(manual.tabs[0].id);
        modalManualSection.hidden = false;
    }

    let activeModalProject = null;
    let activeDeckMode = 'app'; // 'app' | 'canva'
    let activeModalSlides = [];
    let activeModalSlideIdx = 0;

    function isVideoAsset(slideItem) {
        if (slideItem.type === 'video') return true;
        return /\.(mp4|webm|ogg)(\?|$)/i.test(slideItem.src || '');
    }

    function setSummaryOpen(isOpen) {
        if (!modalSummaryPanel || !btnToggleSummary) return;
        modalSummaryPanel.hidden = !isOpen;
        modalSummaryPanel.classList.toggle('is-open', isOpen);
        btnToggleSummary.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        const label = btnToggleSummary.querySelector('span');
        if (label) label.textContent = isOpen ? 'Ocultar resumen' : 'Ver resumen';
    }

    if (btnToggleSummary) {
        btnToggleSummary.addEventListener('click', () => {
            const currentlyOpen = !modalSummaryPanel.hidden;
            setSummaryOpen(!currentlyOpen);
        });
    }

    function renderModalSlide(idx) {
        if (!modalGalleryTrack) return;
        if (!activeModalSlides.length) {
            const emptyMsg = activeDeckMode === 'canva'
                ? 'Este proyecto no posee presentación Canva separada. Explorá la pestaña "App / Web" o visitá la demo en vivo.'
                : 'Este proyecto se documenta mediante diapositivas y diagramas en la pestaña "Canva / Diagramas".';
            modalGalleryTrack.innerHTML = `
                <div class="modal-empty-deck">
                    <i class="fa-solid ${activeDeckMode === 'canva' ? 'fa-sitemap' : 'fa-laptop-code'}"></i>
                    <p>${emptyMsg}</p>
                </div>
            `;
            if (modalGalleryCounter) modalGalleryCounter.textContent = '0 / 0';
            if (modalSlideCaption) modalSlideCaption.textContent = activeDeckMode === 'canva' ? 'Sin slides Canva' : 'Ver en pestaña Canva / Diagramas';
            return;
        }

        activeModalSlideIdx = (idx + activeModalSlides.length) % activeModalSlides.length;
        const current = activeModalSlides[activeModalSlideIdx];

        if (isVideoAsset(current)) {
            modalGalleryTrack.innerHTML = `
                <video class="modal-stage-media" src="${current.src}" controls playsinline preload="metadata"></video>
            `;
        } else {
            modalGalleryTrack.innerHTML = `
                <img class="modal-stage-media" src="${current.src}" alt="${current.caption || 'Diapositiva'}" />
            `;
        }

        if (modalGalleryCounter) {
            const deckTag = activeDeckMode === 'canva' ? 'Canva' : 'App';
            modalGalleryCounter.textContent = `${deckTag} • ${activeModalSlideIdx + 1} / ${activeModalSlides.length}`;
        }
        if (modalSlideCaption) {
            modalSlideCaption.textContent = current.caption || '';
        }
        if (modalThumbsStrip) {
            modalThumbsStrip.querySelectorAll('.modal-thumb-btn').forEach((b, i) => {
                b.classList.toggle('active', i === activeModalSlideIdx);
            });
        }
    }

    function switchModalDeck(mode) {
        if (!activeModalProject) return;
        activeDeckMode = mode;
        const list = mode === 'canva'
            ? (activeModalProject.canvaSlides || [])
            : (activeModalProject.appSlides || []);

        activeModalSlides = list.map((item, i) =>
            typeof item === 'string' ? { src: item, caption: `${activeModalProject.title} — Vista ${i + 1}` } : item
        );

        if (btnSliderApp && btnSliderCanva) {
            btnSliderApp.classList.toggle('active', mode === 'app');
            btnSliderApp.setAttribute('aria-selected', mode === 'app' ? 'true' : 'false');
            btnSliderCanva.classList.toggle('active', mode === 'canva');
            btnSliderCanva.setAttribute('aria-selected', mode === 'canva' ? 'true' : 'false');
        }

        if (modalThumbsStrip) {
            modalThumbsStrip.innerHTML = activeModalSlides.map((sl, i) => `
                <button class="modal-thumb-btn ${i === 0 ? 'active' : ''}" data-slide-idx="${i}" title="${sl.caption || `Slide ${i + 1}`}">
                    ${isVideoAsset(sl)
                    ? `<span class="thumb-video-icon"><i class="fa-solid fa-play"></i></span>`
                    : `<img src="${sl.src}" alt="Miniatura ${i + 1}" loading="lazy">`}
                </button>
            `).join('');
            modalThumbsStrip.querySelectorAll('.modal-thumb-btn').forEach(btn => {
                btn.addEventListener('click', () => renderModalSlide(parseInt(btn.dataset.slideIdx, 10) || 0));
            });
        }

        renderModalSlide(0);
    }

    if (btnSliderApp) btnSliderApp.addEventListener('click', () => switchModalDeck('app'));
    if (btnSliderCanva) btnSliderCanva.addEventListener('click', () => switchModalDeck('canva'));

    window.openModal = function (index, options = {}) {
        const project = projectsData[index];
        if (!project) return;
        activeModalProject = project;

        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalDetails.textContent = project.details;

        // Resumen (puntos clave y destacado)
        if (modalHighlightStat) {
            modalHighlightStat.textContent = project.highlightStat || project.category;
        }
        if (modalSummaryList) {
            const points = project.summaryPoints || [project.description];
            modalSummaryList.innerHTML = points
                .map(pt => `<li><i class="fa-solid fa-check-double"></i><span>${pt}</span></li>`)
                .join('');
        }
        setSummaryOpen(Boolean(options.showSummary));

        // Tags
        modalTags.innerHTML = '';
        project.tags.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = tag;
            modalTags.appendChild(span);
        });

        // Manual de Usuario interactivo (si el proyecto lo incluye)
        renderProjectManual(project.userManual || null);

        // Contadores de Slider Dual
        const appLen = (project.appSlides || []).length;
        const canvaLen = (project.canvaSlides || []).length;
        if (countAppSlides) countAppSlides.textContent = appLen;
        if (countCanvaSlides) countCanvaSlides.textContent = canvaLen;

        // Abrir en la pestaña con contenido disponible (o la solicitada)
        const initialDeck = options.deck || (appLen > 0 ? 'app' : 'canva');
        switchModalDeck(initialDeck);

        // Construir botones claros a Web/Demo, Repo y Canva con estado/fallback explícito
        if (modalActions) {
            const buttons = [];

            if (project.webUrl) {
                buttons.push(`
                    <a href="${project.webUrl}" class="btn-modal-link primary" target="_blank" rel="noopener">
                        <i class="fa-solid fa-globe"></i> ${project.webLabel || 'Abrir Web / Demo'}
                    </a>
                `);
            } else if (project.canvaUrl) {
                buttons.push(`
                    <a href="${project.canvaUrl}" class="btn-modal-link primary" target="_blank" rel="noopener">
                        <i class="fa-solid fa-display"></i> Abrir Presentación Canva
                    </a>
                `);
            } else {
                buttons.push(`
                    <span class="btn-modal-link is-disabled" aria-disabled="true">
                        <i class="fa-regular fa-clock"></i> Web / Demo: ${project.webStatus || 'En desarrollo'}
                    </span>
                `);
            }

            if (project.repoUrl) {
                buttons.push(`
                    <a href="${project.repoUrl}" class="btn-modal-link repo-btn" target="_blank" rel="noopener">
                        <i class="fa-brands fa-github"></i> Ver Repositorio
                    </a>
                `);
            } else {
                buttons.push(`
                    <span class="btn-modal-link is-disabled" aria-disabled="true">
                        <i class="fa-brands fa-github"></i> Repo: ${project.repoStatus || 'Pendiente'}
                    </span>
                `);
            }

            if (project.webUrl && project.canvaUrl) {
                buttons.push(`
                    <a href="${project.canvaUrl}" class="btn-modal-link canva-secondary" target="_blank" rel="noopener">
                        <i class="fa-solid fa-sitemap"></i> Abrir Canva / Diagramas
                    </a>
                `);
            }

            modalActions.innerHTML = buttons.join('');
            if (typeof window.__bindDynamicLiquidGlass === 'function') window.__bindDynamicLiquidGlass();
        }

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeModal = function () {
        modal.classList.remove('active');
        const vid = modalGalleryTrack ? modalGalleryTrack.querySelector('video') : null;
        if (vid) vid.pause();
        document.body.style.overflow = '';
    };

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') renderModalSlide(activeModalSlideIdx - 1);
        if (e.key === 'ArrowRight') renderModalSlide(activeModalSlideIdx + 1);
    });

    window.prevGalleryImage = function () {
        renderModalSlide(activeModalSlideIdx - 1);
    };

    window.nextGalleryImage = function () {
        renderModalSlide(activeModalSlideIdx + 1);
    };


    // ============================================================
    //  8. SCROLL-DRIVEN COLOR MORPHING & ANIMATED TOPOGRAPHY BG
    // ============================================================
    const navbar = document.querySelector('.navbar');
    const topoCanvas = document.getElementById('topoCanvas');
    const topoCtx = topoCanvas ? topoCanvas.getContext('2d') : null;

    // Paleta base: Negro -> Rojo oscuro -> Azul noche -> Blanco -> Naranja oscuro -> Contacto -> Footer negro
    const colorStops = [
        { selector: '.section-inicio', bg: [10, 10, 10], accent: [217, 37, 37], nav: [12, 12, 14, 0.52] },
        { selector: '.section-sobremi', bg: [92, 6, 6], accent: [197, 160, 89], nav: [35, 5, 5, 0.55] },
        { selector: '.section-herramientas', bg: [10, 22, 40], accent: [74, 144, 217], nav: [10, 22, 40, 0.55] },
        { selector: '.section-proyectos', bg: [240, 240, 240], accent: [217, 37, 37], nav: [20, 20, 22, 0.68] },
        { selector: '.section-redes', bg: [31, 15, 0], accent: [230, 126, 34], nav: [26, 13, 0, 0.55] },
        { selector: '.section-trayectoria', bg: [26, 10, 0], accent: [230, 126, 34], nav: [24, 10, 0, 0.55] },
        { selector: '.section-contacto', bg: [13, 9, 7], accent: [197, 160, 89], nav: [14, 11, 10, 0.58] },
        { selector: '.barber-footer', bg: [5, 5, 5], accent: [197, 160, 89], nav: [10, 10, 10, 0.62] }
    ];
    const scrollProgressBar = document.getElementById('scrollProgressBar');
    const scrollParallaxHeadings = document.querySelectorAll('.section-heading');

    const resolvedStops = colorStops
        .map(stop => ({ ...stop, el: document.querySelector(stop.selector) }))
        .filter(stop => stop.el);

    let currentBgRGB = [10, 10, 10];

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function lerpRGB(c1, c2, t) {
        return [
            Math.round(lerp(c1[0], c2[0], t)),
            Math.round(lerp(c1[1], c2[1], t)),
            Math.round(lerp(c1[2], c2[2], t))
        ];
    }

    let scrollRafPending = false;
    function updateScrollVisuals() {
        scrollRafPending = false;
        if (resolvedStops.length === 0) return;

        const scrollMid = window.scrollY + window.innerHeight * 0.45;
        let currentIdx = 0;
        for (let i = 0; i < resolvedStops.length - 1; i++) {
            const startY = resolvedStops[i].el.offsetTop + resolvedStops[i].el.offsetHeight * 0.25;
            if (scrollMid >= startY) {
                currentIdx = i;
            }
        }

        const curr = resolvedStops[currentIdx];
        const next = resolvedStops[Math.min(currentIdx + 1, resolvedStops.length - 1)];

        const startPos = curr.el.offsetTop + curr.el.offsetHeight * 0.25;
        const endPos = next.el.offsetTop + next.el.offsetHeight * 0.25;
        const span = Math.max(1, endPos - startPos);
        const progress = curr === next ? 0 : Math.min(1, Math.max(0, (scrollMid - startPos) / span));

        const bg = lerpRGB(curr.bg, next.bg, progress);
        const accent = lerpRGB(curr.accent, next.accent, progress);
        const navBg = lerpRGB(curr.nav, next.nav, progress);
        const navAlpha = lerp(curr.nav[3], next.nav[3], progress).toFixed(2);

        currentBgRGB = bg;
        document.body.style.backgroundColor = `rgb(${bg[0]}, ${bg[1]}, ${bg[2]})`;
        document.documentElement.style.setProperty('--ambient-color', `rgb(${accent[0]}, ${accent[1]}, ${accent[2]})`);
        document.documentElement.style.setProperty('--ambient-rgba', `rgba(${accent[0]}, ${accent[1]}, ${accent[2]}, 0.52)`);
        document.documentElement.style.setProperty('--ambient-soft', `rgba(${accent[0]}, ${accent[1]}, ${accent[2]}, 0.17)`);

        if (navbar) {
            navbar.style.background = `rgba(${navBg[0]}, ${navBg[1]}, ${navBg[2]}, ${navAlpha})`;
            navbar.classList.toggle('is-scrolled', window.scrollY > 36);
        }

        // Barra de progreso Liquid Glass iOS 26 & refracción dinámica al scrollear
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        if (scrollProgressBar) {
            scrollProgressBar.style.transform = `scaleX(${scrollRatio})`;
        }
        document.documentElement.style.setProperty('--scroll-glint', `${(scrollRatio * 100).toFixed(1)}%`);
        document.documentElement.style.setProperty('--scroll-deg', `${(scrollRatio * 360).toFixed(1)}deg`);

        // Actualizar píldora activa del Dynamic Island según sección visible
        if (typeof window.__syncActiveNavSection === 'function') {
            window.__syncActiveNavSection(curr.selector);
        }

        // Parallax suave en títulos de sección al scrollear
        const vh = window.innerHeight;
        scrollParallaxHeadings.forEach(h => {
            const rect = h.getBoundingClientRect();
            const rel = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
            if (Math.abs(rel) < 1.2) {
                h.style.setProperty('--heading-shift', `${(rel * 14).toFixed(1)}px`);
            }
        });
    }

    window.addEventListener('scroll', () => {
        if (!scrollRafPending) {
            scrollRafPending = true;
            requestAnimationFrame(updateScrollVisuals);
        }
    }, { passive: true });

    updateScrollVisuals();

    // ============================================================
    //  9. TOPOGRAFÍA ANIMADA (Estilo Pinterest Contour Lines)
    // ============================================================
    if (topoCanvas && topoCtx) {
        let width = 0;
        let height = 0;
        const cols = 42;
        const rows = 26;
        const field = new Float32Array((cols + 1) * (rows + 1));

        function resizeTopo() {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            width = window.innerWidth;
            height = window.innerHeight;
            topoCanvas.width = Math.floor(width * dpr);
            topoCanvas.height = Math.floor(height * dpr);
            topoCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resizeTopo();
        window.addEventListener('resize', resizeTopo, { passive: true });

        // Campo escalar orgánico suave para curvas de nivel topográficas
        function topoHeight(x, y, t) {
            return (
                Math.sin(x * 1.15 + t * 0.45) * Math.cos(y * 1.05 - t * 0.35) +
                0.55 * Math.sin(x * 2.1 - y * 1.6 + t * 0.3) +
                0.35 * Math.cos(x * 0.7 + y * 2.3 - t * 0.25)
            );
        }

        function interp(v1, v2, level) {
            const diff = v2 - v1;
            if (Math.abs(diff) < 1e-5) return 0.5;
            return (level - v1) / diff;
        }

        let startTime = performance.now();
        function renderTopography(now) {
            const t = (now - startTime) * 0.00055;
            const scrollOffset = window.scrollY * 0.0006;

            topoCtx.clearRect(0, 0, width, height);

            // Llenar grilla
            for (let j = 0; j <= rows; j++) {
                const ny = (j / rows) * 4.2 + scrollOffset;
                for (let i = 0; i <= cols; i++) {
                    const nx = (i / cols) * 5.2;
                    field[j * (cols + 1) + i] = topoHeight(nx, ny, t);
                }
            }

            // Adaptar color y carácter de las curvas según luminancia y modo (Programador vs Barbería)
            const lum = (0.299 * currentBgRGB[0] + 0.587 * currentBgRGB[1] + 0.114 * currentBgRGB[2]) / 255;
            let lineColor;
            if (lum > 0.55) {
                lineColor = 'rgba(20, 22, 30, 0.16)';
            } else if (currentPersona === 'barber') {
                lineColor = 'rgba(235, 190, 118, 0.21)';
            } else {
                lineColor = 'rgba(185, 218, 255, 0.19)';
            }

            topoCtx.strokeStyle = lineColor;
            topoCtx.lineWidth = 1.25;
            topoCtx.lineCap = 'round';

            const cellW = width / cols;
            const cellH = height / rows;
            const levels = [-1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2];

            topoCtx.beginPath();
            for (let l = 0; l < levels.length; l++) {
                const lv = levels[l];
                for (let j = 0; j < rows; j++) {
                    const y0 = j * cellH;
                    const y1 = y0 + cellH;
                    const rowOff = j * (cols + 1);
                    const nextRowOff = rowOff + (cols + 1);

                    for (let i = 0; i < cols; i++) {
                        const a = field[rowOff + i];
                        const b = field[rowOff + i + 1];
                        const c = field[nextRowOff + i + 1];
                        const d = field[nextRowOff + i];

                        const mask =
                            (a > lv ? 8 : 0) |
                            (b > lv ? 4 : 0) |
                            (c > lv ? 2 : 0) |
                            (d > lv ? 1 : 0);

                        if (mask === 0 || mask === 15) continue;

                        const x0 = i * cellW;
                        const x1 = x0 + cellW;

                        const topX = x0 + interp(a, b, lv) * cellW;
                        const rightY = y0 + interp(b, c, lv) * cellH;
                        const bottomX = x0 + interp(d, c, lv) * cellW;
                        const leftY = y0 + interp(a, d, lv) * cellH;

                        switch (mask) {
                            case 1: case 14:
                                topoCtx.moveTo(x0, leftY); topoCtx.lineTo(bottomX, y1); break;
                            case 2: case 13:
                                topoCtx.moveTo(bottomX, y1); topoCtx.lineTo(x1, rightY); break;
                            case 3: case 12:
                                topoCtx.moveTo(x0, leftY); topoCtx.lineTo(x1, rightY); break;
                            case 4: case 11:
                                topoCtx.moveTo(topX, y0); topoCtx.lineTo(x1, rightY); break;
                            case 5:
                                topoCtx.moveTo(x0, leftY); topoCtx.lineTo(topX, y0);
                                topoCtx.moveTo(bottomX, y1); topoCtx.lineTo(x1, rightY); break;
                            case 6: case 9:
                                topoCtx.moveTo(topX, y0); topoCtx.lineTo(bottomX, y1); break;
                            case 7: case 8:
                                topoCtx.moveTo(x0, leftY); topoCtx.lineTo(topX, y0); break;
                            case 10:
                                topoCtx.moveTo(topX, y0); topoCtx.lineTo(x1, rightY);
                                topoCtx.moveTo(x0, leftY); topoCtx.lineTo(bottomX, y1); break;
                        }
                    }
                }
            }
            topoCtx.stroke();

            requestAnimationFrame(renderTopography);
        }

        requestAnimationFrame(renderTopography);
    }

    // ============================================================
    //  10. ULTRA LIQUID GLASS iOS 26 — DYNAMIC ISLAND PILL, DAMPED 3D TILT & MAGNETIC LERP
    // ============================================================
    const navLiquidPill = document.getElementById('navLiquidPill');
    const navLinksWrap = document.querySelector('.nav-links');
    const topNavLinks = Array.from(document.querySelectorAll('.menu-principal > li > a'));
    let activeNavAnchor = topNavLinks[0] || null;
    let hoveredNavAnchor = null;

    function moveLiquidPillTo(anchor) {
        if (!navLiquidPill || !navLinksWrap || !anchor || window.innerWidth <= 768) {
            if (navLiquidPill) navLiquidPill.style.setProperty('--pill-o', '0');
            return;
        }
        const navRect = navLinksWrap.getBoundingClientRect();
        const linkRect = anchor.getBoundingClientRect();
        const x = linkRect.left - navRect.left;
        navLiquidPill.style.setProperty('--pill-x', `${x.toFixed(1)}px`);
        navLiquidPill.style.setProperty('--pill-w', `${linkRect.width.toFixed(1)}px`);
        navLiquidPill.style.setProperty('--pill-o', '1');
    }

    const sectionToHref = {
        '.section-inicio': '#inicio',
        '.section-sobremi': '#sobre-mi',
        '.section-herramientas': '#sobre-mi',
        '.section-proyectos': '#proyectos',
        '.section-redes': '#redes',
        '.section-trayectoria': '#sobre-mi',
        '.section-contacto': '#contacto'
    };

    window.__syncActiveNavSection = function (sectionSelector) {
        const targetHref = sectionToHref[sectionSelector];
        if (!targetHref) return;
        const found = topNavLinks.find(a => a.getAttribute('href') === targetHref);
        if (found && found !== activeNavAnchor) {
            activeNavAnchor = found;
            if (!hoveredNavAnchor) moveLiquidPillTo(activeNavAnchor);
        }
    };

    topNavLinks.forEach(anchor => {
        anchor.addEventListener('mouseenter', () => {
            hoveredNavAnchor = anchor;
            moveLiquidPillTo(anchor);
        });
    });

    if (navLinksWrap) {
        navLinksWrap.addEventListener('mouseleave', () => {
            hoveredNavAnchor = null;
            moveLiquidPillTo(activeNavAnchor);
        });
    }

    window.addEventListener('resize', () => {
        moveLiquidPillTo(hoveredNavAnchor || activeNavAnchor);
    }, { passive: true });

    requestAnimationFrame(() => moveLiquidPillTo(activeNavAnchor));

    // Física con inercia (lerp) para pantallas con puntero preciso (> 768px)
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches && window.innerWidth > 768;
    if (hasFinePointer) {
        const boundSet = new WeakSet();
        const cardStates = [];
        const btnStates = [];

        let physicsRunning = false;
        function wakePhysics() {
            if (!physicsRunning) {
                physicsRunning = true;
                requestAnimationFrame(stepPhysics);
            }
        }

        function registerDynamicGlass() {
            document.querySelectorAll(
                '.tarjeta-sobremi, .stack-item, .proyecto-card-new, .ig-wrapper, .carta-trayectoria, .contact-card'
            ).forEach(el => {
                if (boundSet.has(el)) return;
                boundSet.add(el);
                const st = {
                    el,
                    rx: 0, ry: 0, trx: 0, try_: 0,
                    mx: 50, my: 25, tmx: 50, tmy: 25,
                    angle: 135, active: false
                };
                el.addEventListener('mousemove', (e) => {
                    const rect = el.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const nx = (x / rect.width) - 0.5;
                    const ny = (y / rect.height) - 0.5;

                    st.tmx = (x / rect.width) * 100;
                    st.tmy = (y / rect.height) * 100;
                    st.try_ = nx * 7.5;
                    st.trx = -ny * 7.5;
                    st.angle = (Math.atan2(ny, nx) * 180 / Math.PI) + 90;
                    st.active = true;
                    wakePhysics();
                }, { passive: true });

                el.addEventListener('mouseleave', () => {
                    st.trx = 0;
                    st.try_ = 0;
                    st.active = false;
                    wakePhysics();
                }, { passive: true });
                cardStates.push(st);
            });

            document.querySelectorAll(
                '.btn-cv, .btn-ver-proyecto, .btn-follow, .btn-modal-link, .slider-nav, .scroll-down-btn, .social-icons a'
            ).forEach(el => {
                if (boundSet.has(el)) return;
                boundSet.add(el);
                const st = { el, tx: 0, ty: 0, ttx: 0, tty: 0, active: false };
                el.addEventListener('mousemove', (e) => {
                    const rect = el.getBoundingClientRect();
                    const dx = e.clientX - (rect.left + rect.width / 2);
                    const dy = e.clientY - (rect.top + rect.height / 2);
                    st.ttx = dx * 0.24;
                    st.tty = dy * 0.24;
                    st.active = true;
                    wakePhysics();
                }, { passive: true });

                el.addEventListener('mouseleave', () => {
                    st.ttx = 0;
                    st.tty = 0;
                    st.active = false;
                    wakePhysics();
                }, { passive: true });
                btnStates.push(st);
            });
        }

        window.__bindDynamicLiquidGlass = registerDynamicGlass;
        registerDynamicGlass();

        function stepPhysics() {
            let moving = false;

            for (let i = 0; i < cardStates.length; i++) {
                const s = cardStates[i];
                const drx = s.trx - s.rx;
                const dry = s.try_ - s.ry;
                const dmx = s.tmx - s.mx;
                const dmy = s.tmy - s.my;

                if (Math.abs(drx) > 0.01 || Math.abs(dry) > 0.01 || (s.active && (Math.abs(dmx) > 0.05 || Math.abs(dmy) > 0.05))) {
                    s.rx += drx * 0.12;
                    s.ry += dry * 0.12;
                    s.mx += dmx * 0.18;
                    s.my += dmy * 0.18;

                    s.el.style.setProperty('--rx', `${s.rx.toFixed(2)}deg`);
                    s.el.style.setProperty('--ry', `${s.ry.toFixed(2)}deg`);
                    s.el.style.setProperty('--mx', `${s.mx.toFixed(1)}%`);
                    s.el.style.setProperty('--my', `${s.my.toFixed(1)}%`);
                    s.el.style.setProperty('--rim-angle', `${s.angle.toFixed(1)}deg`);
                    moving = true;
                } else if (!s.active && (s.rx !== 0 || s.ry !== 0)) {
                    s.rx = 0;
                    s.ry = 0;
                    s.el.style.setProperty('--rx', '0deg');
                    s.el.style.setProperty('--ry', '0deg');
                }
            }

            for (let i = 0; i < btnStates.length; i++) {
                const b = btnStates[i];
                const dtx = b.ttx - b.tx;
                const dty = b.tty - b.ty;

                if (Math.abs(dtx) > 0.02 || Math.abs(dty) > 0.02) {
                    b.tx += dtx * 0.16;
                    b.ty += dty * 0.16;
                    b.el.style.setProperty('--tx', `${b.tx.toFixed(2)}px`);
                    b.el.style.setProperty('--ty', `${b.ty.toFixed(2)}px`);
                    b.el.style.setProperty('--ibx', `${(b.tx * 0.38).toFixed(2)}px`);
                    b.el.style.setProperty('--iby', `${(b.ty * 0.38).toFixed(2)}px`);
                    moving = true;
                } else if (!b.active && (b.tx !== 0 || b.ty !== 0)) {
                    b.tx = 0;
                    b.ty = 0;
                    b.el.style.setProperty('--tx', '0px');
                    b.el.style.setProperty('--ty', '0px');
                    b.el.style.setProperty('--ibx', '0px');
                    b.el.style.setProperty('--iby', '0px');
                }
            }

            if (moving) {
                requestAnimationFrame(stepPhysics);
            } else {
                physicsRunning = false;
            }
        }
    }

});

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { techLogos } from './tech-logos'
import './archive.css'
import './mobile.css'
import './editorial-mobile.css'
import './project-covers.css'
import './air-draw.css'
import './navigation.css'
import './scene-framing.css'
import './case-study.css'
import './collection.css'
import './about.css'
import './performance.css'
import './first-impression.css'
import './readability.css'
import entryDesktop from './assets/room/studio-desktop-v2.webp'
import entryMobile from './assets/room/studio-mobile-v2.webp'
import automationDesktop from './assets/cinematic/automation-desk-desktop-v2.webp'
import aboutDesktop from './assets/cinematic/about-window-desktop-v2.webp'
import aboutMobile from './assets/cinematic/about-chair-mobile-v2.webp'
import archiveDesktop from './assets/cinematic/project-archive-desktop-v1.webp'
import archiveMobile from './assets/cinematic/project-archive-mobile-v1.webp'
import duralonIcon from './assets/projects/duralon-app/duralon-app-icon-v2.webp'
import duralonCatalogStory from './assets/projects/duralon-app/duralon-catalog-story-v1.webp'
import duralonProductStory from './assets/projects/duralon-app/duralon-product-story-v1.webp'
import duralonOrderStory from './assets/projects/duralon-app/duralon-order-story-v1.webp'
import duralonSectionsStory from './assets/projects/duralon-app/duralon-sections-story-v1.webp'
import duralonAccountStory from './assets/projects/duralon-app/duralon-account-story-v1.webp'
import papinianoInicio from './assets/projects/papiniano/papiniano-inicio-v1.webp'
import papinianoRespuesta from './assets/projects/papiniano/papiniano-respuesta-v1.webp'
import papinianoBoletin from './assets/projects/papiniano/papiniano-boletin-v1.webp'
import papinianoEscrito from './assets/projects/papiniano/papiniano-escrito-v1.webp'
import papinianoFuente from './assets/projects/papiniano/papiniano-fuente-v1.webp'
import airDrawDemo from './assets/projects/air-draw/air-draw-demo.webp'
import airDrawLeaderboard from './assets/projects/air-draw/air-draw-leaderboard-v1.png'
import jojoDemo from './assets/projects/jojo-fan-hub/jojo-demo.webp'
import toolboxDemo from './assets/projects/toolbox/toolbox-demo.webp'
import inventoryAccess from './assets/projects/inventory/inventory-access.webp'
import wmsLogin from './assets/projects/wms-materia-prima/wms-login-v1.png'
import paradasMaquinas from './assets/projects/jf-paradas/paradas-maquinas-v1.webp'
import paradasDetenidas from './assets/projects/jf-paradas/paradas-detenidas-v1.webp'
import paradasImpresion from './assets/projects/jf-paradas/paradas-impresion-v1.webp'
import paradasEficiencia from './assets/projects/jf-paradas/paradas-eficiencia-v1.webp'
import paradasHistorial from './assets/projects/jf-paradas/paradas-historial-v1.webp'
import ordenesInicio from './assets/projects/jf-ordenes/ordenes-inicio-v1.webp'
import ordenesEscaneo from './assets/projects/jf-ordenes/ordenes-escaneo-v1.webp'
import ordenesTiempos from './assets/projects/jf-ordenes/ordenes-tiempos-v1.webp'
import ordenesLinea from './assets/projects/jf-ordenes/ordenes-linea-v1.webp'
import ordenesTecnicos from './assets/projects/jf-ordenes/ordenes-tecnicos-v1.webp'
import wmsDashboard from './assets/projects/wms-materia-prima/wms-dashboard-v1.png'
import calidadWelcome from './assets/projects/calidad-app/calidad-welcome-v1.webp'
import calidadDashboard from './assets/projects/calidad-app/calidad-dashboard-v2.png'
import calidadReports from './assets/projects/calidad-app/calidad-reports-v2.png'
import calidadProcess from './assets/projects/calidad-app/calidad-process-v1.png'
import calidadOrder from './assets/projects/calidad-app/calidad-order-v2.png'
import jfEfficiency from './assets/projects/jf-produccion/jf-efficiency-v2.webp'
import jfLossAnalysis from './assets/projects/jf-produccion/jf-loss-analysis-v1.webp'
import jfQuality from './assets/projects/jf-produccion/jf-quality-v1.webp'
import jfLogin from './assets/projects/jf-produccion/jf-login-v1.webp'
import ojoSafeDemo from './assets/projects/ojosafe/ojosafe-demo.webp'
import bluewavePipeline from './assets/projects/bluewave/bluewave-pipeline-v1.webp'
import bluewaveWorkflows from './assets/projects/bluewave/bluewave-workflows-v1.webp'
import bluewaveExecutionLog from './assets/projects/bluewave/bluewave-execution-log-v1.webp'
import bluewaveVideoPoster from './assets/projects/bluewave/bluewave-video-poster.jpg'
import { copy, englishProjects, type Language, type ProjectLocale } from './portfolio-copy'

type View = 'home' | 'projects' | 'archive' | 'about'
type Project = { id: string; number: string; title: string; eyebrow: string; description: string; challenge: string; outcome: string; proof: string; status: string; repository?: string; website?: string; caseStudy?: string; appStore?: string; googlePlay?: string; privateCode?: boolean; role?: string; icon?: string; visual?: 'quality' | 'materials' | 'production'; cardCover?: { src: string; alt: string; orientation: 'landscape' | 'portrait' }; screenshots?: { src: string; alt: string }[]; video?: { src: string; poster: string; loop?: boolean; card?: { src: string; poster: string; fit: 'contain' | 'cover' } }; galleryEyebrow?: string; galleryLabel?: string; galleryLayout?: 'mobile' | 'desktop' | 'demo'; stack: string[]; tone: 'amber' | 'blue' | 'green'; flow: string[]; impactContext?: string; impactStatus?: string; impact?: { title: string; detail: string }[] }

const catalogProjects: Project[] = [
  { id: 'legal-docs', number: '01', video: { src: '/videos/papiniano-es.mp4', poster: '/videos/papiniano-es.jpg', loop: true, card: { src: '/videos/cards/papiniano.mp4', poster: '/videos/cards/papiniano.jpg', fit: 'cover' } }, eyebrow: 'IA LEGAL · SAAS EN LÍNEA', title: 'Papiniano', description: 'Oficina digital con inteligencia artificial para abogados de República Dominicana: responde con sentencias de la Suprema Corte y leyes citadas con la página exacta, redacta escritos y lleva expedientes y agenda.', challenge: 'Un abogado pierde horas buscando jurisprudencia en el Boletín Judicial y redactando escritos desde cero, y un chat de IA general responde de memoria: puede inventar sentencias o mezclar leyes de otros países.', outcome: 'El abogado le pregunta como a un colega y recibe la respuesta con la sentencia y la ley citadas; al tocar la cita se abre la página del documento oficial. Después le pide el escrito, lo ajusta en una hoja al lado de la conversación y lo baja en Word o PDF.', proof: 'En línea, con planes para un abogado o para un despacho de hasta 10 y 7 días de prueba gratis. Lee más de 28.000 sentencias de la Suprema Corte con búsqueda por palabras y por significado (PostgreSQL + pgvector), y el Boletín Judicial se carga solo cada día. Los datos personales de los clientes no se le mandan a la IA (Ley 172-13). Nació como el generador de solicitudes de un departamento legal, donde ahorraba cerca de cinco horas por semana.', status: 'SaaS en línea', repository: 'https://github.com/yeisondev001/sistema-de-solicitudes-legales', website: 'https://sistema-de-solicitudes-legales.onrender.com/', role: 'Creador y arquitecto: diseñé el producto y construí la app de punta a punta, del buscador de jurisprudencia a la redacción de escritos.', cardCover: { src: papinianoRespuesta, alt: 'Papiniano responde con la sentencia citada y el enlace a su página', orientation: 'landscape' }, screenshots: [{ src: papinianoInicio, alt: 'Página pública de Papiniano para abogados de República Dominicana' }, { src: papinianoRespuesta, alt: 'Respuesta de Papiniano con una sentencia de la Suprema Corte citada' }, { src: papinianoBoletin, alt: 'La cita abre la página del Boletín Judicial dentro de la app' }, { src: papinianoEscrito, alt: 'Instancia redactada al lado de la conversación y descargada en Word' }, { src: papinianoFuente, alt: 'Comparación entre un chat general y Papiniano, que muestra la fuente' }], galleryEyebrow: 'PRODUCTO EN LÍNEA', galleryLabel: 'PAPINIANO · DATOS DE EJEMPLO', galleryLayout: 'desktop', stack: ['React', 'FastAPI', 'PostgreSQL', 'RAG'], tone: 'amber', flow: ['El abogado pregunta', 'Busca en sentencias y leyes', 'Responde con la cita y su página', 'Redacta el escrito en Word'], impactContext: 'PARA EL ABOGADO', impactStatus: 'EN LÍNEA', impact: [{ title: '+28.000 sentencias', detail: 'de la Suprema Corte, con su página' }, { title: 'Escritos en Word y PDF', detail: 'redactados al lado de la conversación' }, { title: 'Expedientes y agenda', detail: 'por caso, compartidos en el despacho' }, { title: 'Ley 172-13', detail: 'los datos del cliente no van a la IA' }] },
  { id: 'duralon-orders', number: '02', video: { src: '/videos/duralon-app-es.mp4', poster: '/videos/duralon-app-es.jpg', loop: true, card: { src: '/videos/cards/duralon-app.mp4', poster: '/videos/cards/duralon-app.jpg', fit: 'contain' } }, eyebrow: 'MOBILE + ERP · EN PRODUCCIÓN', title: 'Plásticos Duralón', description: 'Canal B2B 24/7 que convierte pedidos por teléfono y WhatsApp en órdenes trazables, conectadas automáticamente con el ERP.', challenge: 'Los clientes mayoristas dependían de llamadas y WhatsApp. Sus precios vivían en el ERP, no había visibilidad inmediata de existencias y el equipo debía digitar cada pedido de nuevo.', outcome: 'La app y el portal muestran catálogo, precios por cliente y estado de cada pedido. Las órdenes llegan al ERP sin duplicados, incluso cuando una conexión se interrumpe.', proof: 'Producto activo en Android, iOS y web. Sincroniza 1,205 códigos de precio cada 30 minutos y procesa eventos de operación sin exponer información corporativa.', status: 'Disponible en iOS y Android', appStore: 'https://apps.apple.com/app/id6805665865', googlePlay: 'https://play.google.com/store/apps/details?id=com.plasticosduralon.app', privateCode: true, caseStudy: 'https://github.com/yeisondev001/app-pedidos-b2b-case-study', role: 'Desarrollo full-stack: experiencia móvil y web, backend, integración con ERP, publicación en tiendas y mantenimiento.', icon: duralonIcon, cardCover: { src: duralonCatalogStory, alt: 'Campaña visual de catálogo disponible 24 horas de Duralón', orientation: 'portrait' }, screenshots: [{ src: duralonCatalogStory, alt: 'Campaña visual de Duralón con catálogo disponible 24 horas' }, { src: duralonProductStory, alt: 'Detalle de producto en la aplicación móvil de Duralón' }, { src: duralonOrderStory, alt: 'Pedido con cotización y confirmación en Duralón' }, { src: duralonSectionsStory, alt: 'Secciones organizadas del catálogo de Duralón' }, { src: duralonAccountStory, alt: 'Cuenta, pedidos y cotizaciones disponibles en Duralón' }], galleryEyebrow: 'PRODUCTO EN PRODUCCIÓN', galleryLabel: 'RECORRIDO REAL DE LA APLICACIÓN', galleryLayout: 'mobile', stack: ['iOS', 'Android', 'ERP privado'], tone: 'blue', flow: ['Precios por cliente', 'Cliente prepara pedido', 'Validación y reintento', 'ERP recibe la orden'], impactContext: 'IMPACTO EN LA EMPRESA', impact: [{ title: '≈RD$120 M', detail: 'procesados en pedidos B2B y traslados internos, con más de 50,000 unidades de producto' }, { title: '1,205 códigos', detail: 'de precio sincronizados cada 30 minutos' }, { title: '0 pedidos atascados', detail: 'con reintentos automáticos e idempotencia' }, { title: '3 plataformas', detail: 'Android, iOS y web conectadas al ERP' }] },
  { id: 'jf-paradas', number: '06', video: { src: '/videos/jf-paradas-es.mp4', poster: '/videos/jf-paradas-es.jpg', loop: true, card: { src: '/videos/cards/jf-paradas.mp4', poster: '/videos/cards/jf-paradas.jpg', fit: 'cover' } }, eyebrow: 'PLANTA · TIEMPO REAL', title: 'JF Paradas', description: 'Muestra en tiempo real qué máquina está detenida, por qué y qué departamento tiene que actuar, desde tablets compartidas en la planta.', challenge: 'La planta necesitaba saber en todo momento qué máquina estaba detenida y por qué, para medir la eficiencia y coordinar los cambios de molde y de orden entre producción, mecánicos y calidad.', outcome: 'Cada parada se abre y se cierra con su motivo y su departamento, los cambios de molde y de orden se guían paso a paso y los reportes muestran la eficiencia por máquina, turno y planta.', proof: 'Web y tablets Android en uso diario: 33 máquinas de inyección en vivo, además de impresión y ensamble. Login por código a través del servidor, acceso por tablet según el departamento y una versión mínima obligatoria para que todas trabajen con las mismas reglas.', status: 'Sistema privado en producción', privateCode: true, caseStudy: 'https://github.com/yeisondev001/jf-paradas-case-study', role: 'Creador y arquitecto: definí la arquitectura y el producto, dirigí al equipo de desarrollo y participé en el código.', cardCover: { src: paradasMaquinas, alt: 'Máquinas en tiempo real con su estado, motivo de parada y avance de la orden', orientation: 'landscape' }, screenshots: [{ src: paradasMaquinas, alt: 'Todas las máquinas de producción en tiempo real' }, { src: paradasDetenidas, alt: 'Máquinas detenidas con el motivo y el tiempo de cada parada' }, { src: paradasImpresion, alt: 'Máquinas del área de impresión' }, { src: paradasEficiencia, alt: 'Informe de eficiencia por máquina y turno' }, { src: paradasHistorial, alt: 'Historial de paradas por máquina con motivo y duración' }], galleryEyebrow: 'SISTEMA EMPRESARIAL EN PRODUCCIÓN', galleryLabel: 'JF PARADAS · RECORRIDO REAL', galleryLayout: 'desktop', stack: ['Flutter', 'Firebase', 'Tiempo real'], tone: 'amber', flow: ['El operador reporta la parada', 'El departamento responsable actúa', 'La máquina arranca', 'Eficiencia por turno'], impactContext: 'EN PLANTA', impactStatus: 'EN PRODUCCIÓN', impact: [{ title: '33 máquinas', detail: 'de inyección en vivo' }, { title: 'Tiempo real', detail: 'estado de cada máquina al instante' }, { title: 'Por departamento', detail: 'producción, mantenimiento, molde y calidad' }, { title: 'Eficiencia', detail: 'por máquina, turno y planta' }] },
  { id: 'jf-ordenes', number: '07', video: { src: '/videos/jf-ordenes-es.mp4', poster: '/videos/jf-ordenes-es.jpg', loop: true, card: { src: '/videos/cards/jf-ordenes.mp4', poster: '/videos/cards/jf-ordenes.jpg', fit: 'contain' } }, eyebrow: 'MANTENIMIENTO · PILOTO EN PLANTA', title: 'JF Órdenes de Trabajo', description: 'Convierte cada falla que Producción reporta en una orden de trabajo con tiempos medidos por etapa y un responsable en cada paso.', challenge: 'Las reparaciones no tenían tiempos reales ni un responsable claro: no se sabía quién tenía cada orden ni cuánto tardaba cada etapa.', outcome: 'La orden nace sola desde JF Paradas, el encargado la asigna y el técnico demuestra cada etapa escaneando el QR de la máquina. El servidor sella las horas y el encargado lo ve en vivo.', proof: 'En piloto en planta: 8 máquinas gestionadas y el resto medido en sombra. App Flutter para Zebra TC57 y tablets, con Cloud Functions que llevan la máquina de estados, mantenimientos preventivos, requisiciones de repuestos y una TV para el taller.', status: 'Sistema privado · piloto en planta', privateCode: true, caseStudy: 'https://github.com/yeisondev001/jf-ordenes-trabajo-case-study', role: 'Creador y arquitecto: máquina de estados en el servidor, escaneo por QR, tiempos sellados por el servidor e integración con JF Paradas; dirigí su desarrollo.', cardCover: { src: ordenesTiempos, alt: 'Orden en reparación con los tiempos de cada etapa medidos', orientation: 'portrait' }, screenshots: [{ src: ordenesInicio, alt: 'Inicio del encargado con órdenes sin asignar, en curso y técnicos disponibles' }, { src: ordenesLinea, alt: 'Detalle de una orden con la línea de tiempo de cada etapa' }, { src: ordenesEscaneo, alt: 'El técnico escanea la máquina para registrar su llegada' }, { src: ordenesTiempos, alt: 'Orden en reparación con los tiempos de llegada y diagnóstico medidos' }, { src: ordenesTecnicos, alt: 'Técnicos ocupados con la orden que tiene cada uno' }], galleryEyebrow: 'SISTEMA EMPRESARIAL EN PLANTA', galleryLabel: 'ÓRDENES DE TRABAJO · DATOS DE PRUEBA', galleryLayout: 'mobile', stack: ['Flutter', 'Cloud Functions', 'QR'], tone: 'green', flow: ['Producción reporta la falla', 'El encargado asigna', 'El técnico escanea cada etapa', 'Tiempos medidos por etapa'], impactContext: 'CÓMO FUNCIONA', impactStatus: 'PILOTO EN PLANTA', impact: [{ title: 'QR por etapa', detail: 'llegada y entrega se demuestran escaneando' }, { title: 'Hora del servidor', detail: 'el teléfono no puede alterar los tiempos' }, { title: 'Un técnico, una orden', detail: 'las demás esperan en su cola' }, { title: 'En vivo', detail: 'el encargado ve cada paso al instante' }] },
  { id: 'inventory', number: '06', eyebrow: 'OPERACIONES SAAS', title: 'Inventario multi-tienda', description: 'Centraliza productos, almacenes y movimientos para varias tiendas sin mezclar sus datos.', challenge: 'Operar múltiples clientes desde una sola plataforma manteniendo seguridad, roles y aislamiento por tienda.', outcome: 'Una API multi-tenant con autenticación JWT, permisos por rol y trazabilidad de movimientos de inventario.', proof: 'Incluye API documentada, pruebas, migraciones, despliegue con Docker y paneles separados para cada rol.', status: 'Repositorio disponible', repository: 'https://github.com/yeisondev001/Inventario', cardCover: { src: inventoryAccess, alt: 'Acceso al sistema de inventario Shelf', orientation: 'landscape' }, screenshots: [{ src: inventoryAccess, alt: 'Pantalla de acceso de Shelf, sistema de gestión de inventario' }], galleryEyebrow: 'INTERFAZ DEL PRODUCTO', galleryLabel: 'ACCESO SEGURO · SISTEMA MULTI-TIENDA', galleryLayout: 'desktop', stack: ['.NET 8', 'SQL Server', 'JWT'], tone: 'green', flow: ['Usuario se autentica', 'Tenant se identifica', 'Movimiento se registra', 'Stock se actualiza'] },
  { id: 'calidad-app', number: '03', video: { src: '/videos/calidad-app-es.mp4', poster: '/videos/calidad-app-es.jpg', loop: true, card: { src: '/videos/cards/calidad-app.mp4', poster: '/videos/cards/calidad-app.jpg', fit: 'contain' } }, eyebrow: 'CALIDAD INDUSTRIAL · EN PRODUCCIÓN', title: 'Calidad App', description: 'Digitaliza el control de calidad de inyección: reemplaza hojas de papel por muestreos trazables desde equipos Zebra y un tablero en tiempo real.', challenge: 'Las pruebas se anotaban en papel: no había trazabilidad de orden, máquina, auditor ni hora. Además, el equipo de calidad no sabía qué máquina debía revisar a continuación.', outcome: 'Cada muestreo queda ligado a la orden, producto, máquina y auditor. El plan diario prioriza lo que toca revisar, oculta máquinas detenidas y permite responder a desviaciones con evidencia.', proof: 'En operación desde septiembre de 2026: 2,724 muestreos digitales, control de 38 máquinas y un tablero web para seguimiento de calidad en tiempo real.', status: 'Sistema privado en producción', privateCode: true, caseStudy: 'https://github.com/yeisondev001/calidad-app-case-study', role: 'Diseño y desarrollo integral de la solución móvil y web: flujo de muestreo, trazabilidad, reconocimiento facial, alertas e indicadores.', cardCover: { src: calidadDashboard, alt: 'Panel operativo de Calidad App con órdenes y seguimiento diario', orientation: 'portrait' }, screenshots: [{ src: calidadWelcome, alt: 'Acceso de Calidad App con reconocimiento facial y usuario de paradas' }, { src: calidadDashboard, alt: 'Panel de calidad con órdenes asignadas y seguimiento de planta' }, { src: calidadReports, alt: 'Informes de calidad con estados y trazabilidad de órdenes' }, { src: calidadProcess, alt: 'Control del proceso de inyección e impresión en Calidad App' }, { src: calidadOrder, alt: 'Detalle de una orden con rondas de piso y laboratorio' }], galleryEyebrow: 'SISTEMA EMPRESARIAL EN PRODUCCIÓN', galleryLabel: 'CALIDAD APP · RECORRIDO REAL', galleryLayout: 'mobile', stack: ['Zebra TC52', 'Calidad', 'Sistema privado'], tone: 'amber', flow: ['Orden identifica contexto', 'Auditor registra muestra', 'Evidencia y firma', 'Tablero prioriza acción'], impactContext: 'IMPACTO MEDIDO · SEP–OCT 2026', impactStatus: 'EN PRODUCCIÓN', impact: [{ title: '2,724 muestreos', detail: 'digitales en poco más de un mes' }, { title: '×25 uso semanal', detail: 'de 72 a 1,837 muestreos' }, { title: '38 máquinas', detail: 'y 168 órdenes con trazabilidad' }, { title: '12 retenciones', detail: 'abiertas y resueltas con evidencia' }] },
  { id: 'wms-materia-prima', number: '04', video: { src: '/videos/wms-materia-prima-es.mp4', poster: '/videos/wms-materia-prima-es.jpg', loop: true, card: { src: '/videos/cards/wms-materia-prima.mp4', poster: '/videos/cards/wms-materia-prima.jpg', fit: 'contain' } }, eyebrow: 'WMS · OPERACIÓN INDUSTRIAL', title: 'WMS materia prima', description: 'Da trazabilidad a la materia prima desde la recepción hasta la máquina mediante QR, silos, mezclas y requisiciones.', challenge: 'No había una forma confiable de saber dónde estaba cada saco o paleta, qué contenía cada silo ni con qué materiales se preparaba una mezcla.', outcome: 'Cada paleta se identifica con QR, las mezclas se registran por tandas y las requisiciones obligan a documentar el motivo del consumo o faltante.', proof: 'Sistema web y Android con escáner, impresión de QR en Zebra y registros que permiten rastrear recepción, movimiento, mezcla y consumo operativo.', status: 'Sistema privado en producción', privateCode: true, caseStudy: 'https://github.com/yeisondev001/wms-materia-prima-case-study', role: 'Diseño y desarrollo de la solución web y Android, trazabilidad con QR, flujos de mezcla, requisiciones e integración con la operación de planta.', cardCover: { src: wmsDashboard, alt: 'Panel operativo del WMS de materia prima de Duralón', orientation: 'portrait' }, screenshots: [{ src: wmsLogin, alt: 'Acceso al WMS de materia prima de Duralón' }, { src: wmsDashboard, alt: 'Panel del WMS con recepción, movimientos y órdenes operativas' }], galleryEyebrow: 'SISTEMA EMPRESARIAL EN PRODUCCIÓN', galleryLabel: 'WMS MATERIA PRIMA · RECORRIDO REAL', galleryLayout: 'mobile', stack: ['Flutter', 'QR', 'Sistema privado'], tone: 'blue', flow: ['Recepción identifica paleta', 'Movimiento actualiza ubicación', 'Mezcla registra tandas', 'Máquina consume trazable'], impactContext: 'IMPACTO OPERATIVO', impactStatus: 'EN PRODUCCIÓN', impact: [{ title: 'QR por paleta', detail: 'rastreable desde recepción hasta máquina' }, { title: 'Silos visibles', detail: 'con composición estimada por referencia' }, { title: 'Mezclas por tanda', detail: 'con ticket y paletas de origen' }, { title: 'Merma visible', detail: 'en requisiciones, devoluciones y reproceso' }] },
  { id: 'jf-produccion', number: '05', video: { src: '/videos/jf-produccion-es.mp4', poster: '/videos/jf-produccion-es.jpg', loop: true, card: { src: '/videos/cards/jf-produccion-es.mp4', poster: '/videos/cards/jf-produccion-es.jpg', fit: 'cover' } }, eyebrow: 'PRODUCCIÓN · SISTEMA INTERNO', title: 'JFProducción', description: 'Unifica ERP, planta y gerencia en una sola fuente para corregir datos, medir eficiencia y explicar pérdidas.', challenge: 'Las órdenes se duplicaban, los materiales de producción quedaban mal asignados y los indicadores de planta no coincidían con el informe de gerencia.', outcome: 'El sistema valida cambios contra el ERP, corrige reglas de materiales y muestra eficiencia, paradas, ciclo alto y desperdicio por máquina, motivo y orden.', proof: 'Sistema web activo para producción, calidad y gerencia. Incluye historial de correcciones, permisos en vivo, vista móvil, pantalla para piso y exportación a Excel.', status: 'Sistema privado en producción', privateCode: true, caseStudy: 'https://github.com/yeisondev001/jf-produccion-case-study', role: 'Desarrollo integral de sincronización ERP, reglas de producción, tableros de eficiencia y pérdidas, trazabilidad, pruebas automatizadas e integración de IA de solo lectura.', cardCover: { src: jfEfficiency, alt: 'Tablero de eficiencia del sistema de producción', orientation: 'landscape' }, screenshots: [{ src: jfEfficiency, alt: 'Tablero de eficiencia con indicadores por planta, impresión y ensamble' }, { src: jfLossAnalysis, alt: 'Análisis de pérdidas con ciclos altos, paradas y desperdicio' }, { src: jfQuality, alt: 'Resumen de calidad con rondas, conformidad y muestreo' }, { src: jfLogin, alt: 'Acceso al Sistema de Producción de Duralón' }], galleryEyebrow: 'SISTEMA EMPRESARIAL EN PRODUCCIÓN', galleryLabel: 'PRODUCCIÓN · RECORRIDO REAL', galleryLayout: 'desktop', stack: ['Vue 3', 'Firebase', 'ERP'], tone: 'green', flow: ['ERP sincroniza cambios', 'Reglas validan producción', 'Tableros explican pérdidas', 'Gerencia decide con datos'], impactContext: 'IMPACTO MEDIDO', impactStatus: 'EN PRODUCCIÓN', impact: [{ title: '1,510 órdenes', detail: 'duplicadas, unificadas' }, { title: '5,919 materiales', detail: 'corregidos en hojas de producción' }, { title: '4,630 → 1,077', detail: 'diferencias de catálogo reducidas' }, { title: '32,750 kg', detail: 'de existencias recuperadas en pantalla' }] },
]
const primaryProjectIds = ['duralon-orders', 'legal-docs', 'calidad-app', 'wms-materia-prima', 'jf-produccion']
const projects = primaryProjectIds.map(id => catalogProjects.find(project => project.id === id)).filter((project): project is Project => Boolean(project))
// BlueWave va en séptimo lugar de la Colección, justo después de JF Producción.
const archiveProjects: Project[] = [
  ...catalogProjects,
  { id: 'bluewave-ghl', number: '11', eyebrow: 'AUTOMATIZACIÓN CRM · GOHIGHLEVEL', title: 'BlueWave Plumbing', description: 'Sistema de captación y seguimiento en GoHighLevel para una empresa de plomería: responde al instante, agenda estimados y pide reseñas sin trabajo manual.', challenge: 'Los negocios de servicios pierden clientes porque nadie responde ni da seguimiento a tiempo, y cada mensaje, recordatorio y reseña depende de que alguien se acuerde.', outcome: 'Cada solicitud crea el contacto, lo etiqueta, lo califica y lo mete al pipeline; sale un correo con el enlace para agendar, la oportunidad avanza sola y otro flujo recupera las citas perdidas.', proof: 'Demo build para una plomería ficticia en Tampa con 4 técnicos. Cada flujo se probó con un contacto ficticio y se revisaron sus registros de ejecución paso a paso; así se encontraron y corrigieron 4 errores antes de entregar.', status: 'Demo build · GoHighLevel', role: 'Diseño y construcción completos en GoHighLevel: pipeline, formularios, calendario, campos, etiquetas, plantillas, 8 workflows y pruebas con registros de ejecución.', cardCover: { src: bluewaveWorkflows, alt: 'Lista de los 8 workflows de BlueWave publicados en GoHighLevel', orientation: 'landscape' }, screenshots: [{ src: bluewaveWorkflows, alt: 'Los 8 workflows de BlueWave publicados en GoHighLevel' }, { src: bluewavePipeline, alt: 'Pipeline principal de BlueWave con sus etapas y probabilidades' }, { src: bluewaveExecutionLog, alt: 'Registro de ejecución de un workflow probado con un contacto ficticio' }], video: { src: '/videos/bluewave-demo.mp4', poster: bluewaveVideoPoster }, galleryEyebrow: 'DEMO BUILD EN GOHIGHLEVEL', galleryLabel: 'WORKFLOWS · PIPELINE · REGISTROS', galleryLayout: 'desktop', stack: ['GoHighLevel', 'Workflows', 'CRM'], tone: 'blue', flow: ['Formulario de solicitud', 'Contacto etiquetado y calificado', 'Estimado agendado', 'Reseña y reactivación'], impactContext: 'ALCANCE DEL SISTEMA', impactStatus: 'DEMO BUILD', impact: [{ title: '8 workflows', detail: 'publicados y probados' }, { title: '7 etapas', detail: 'de lead nuevo a reactivación' }, { title: '14 plantillas', detail: '10 SMS y 4 correos' }, { title: '4 errores', detail: 'encontrados y corregidos con los logs' }] },
  { id: 'air-draw', number: '07', eyebrow: 'HOBBY · VISIÓN POR COMPUTADORA', title: 'Air Draw', description: 'Juego experimental que detecta la mano con cámara y permite dibujar figuras en el aire para puntuarlas con geometría.', challenge: 'Crear una experiencia de interacción gestual fluida sin entrenar un modelo propio para reconocer los trazos.', outcome: 'Una demo web y de escritorio que sigue el índice, suaviza el trazo y puntúa círculo, triángulo, cuadrado, espiral y flor.', proof: 'Proyecto hobby publicado con dos implementaciones: Python + OpenCV para escritorio y JavaScript + Canvas para navegador. La cámara se procesa localmente y el tablero registra puntuaciones de quienes lo prueban.', status: 'Repositorio disponible', repository: 'https://github.com/yeisondev001/air-draw', screenshots: [{ src: airDrawDemo, alt: 'Demostración animada de Air Draw detectando una mano y trazando figuras' }, { src: airDrawLeaderboard, alt: 'Tablero de puntajes de Air Draw con partidas registradas' }], galleryEyebrow: 'DEMO DEL PROYECTO', galleryLabel: 'CÁMARA LOCAL · TABLERO DE PUNTAJES', galleryLayout: 'demo', stack: ['MediaPipe', 'OpenCV', 'Canvas', 'Geometría'], tone: 'blue', flow: ['Cámara local', '21 landmarks', 'Trazo suavizado', 'Puntuación 0–100'], impactContext: 'EXPERIMENTO TÉCNICO', impact: [{ title: '40+ personas', detail: 'han probado la experiencia' }, { title: 'Dos versiones', detail: 'web y escritorio' }, { title: '21 landmarks', detail: 'detectados por MediaPipe' }, { title: 'Cámara local', detail: 'sin enviar frames a un servidor' }] },
  { id: 'jojo-fan-hub', number: '08', eyebrow: 'HOBBY · APP MÓVIL FLUTTER', title: 'JoJoFanHub', description: 'Aplicación móvil interactiva sobre Phantom Blood que reúne contenido, multimedia y un minijuego de batalla por turnos.', challenge: 'Unificar navegación, contenido multimedia y una experiencia de juego con animaciones coherentes dentro de una aplicación móvil.', outcome: 'Una app en Flutter con navegación persistente, transiciones Hero, reproductores de video y una batalla con estados, Hamon y ataques especiales.', proof: 'Proyecto académico publicado para Android y web. La demo muestra la interfaz, las animaciones y el flujo de juego de principio a fin.', status: 'Repositorio disponible', repository: 'https://github.com/yeisondev001/JoJoFanHub', screenshots: [{ src: jojoDemo, alt: 'Demostración animada de JoJoFanHub' }], galleryEyebrow: 'DEMO DE LA APLICACIÓN', galleryLabel: 'FLUTTER · ANIMACIONES · MULTIMEDIA', galleryLayout: 'demo', stack: ['Flutter', 'Dart', 'Media', 'UI Motion'], tone: 'amber', flow: ['Hub de contenido', 'Navegación Hero', 'Multimedia', 'Batalla por turnos'], impactContext: 'EXPLORACIÓN MÓVIL', impact: [{ title: 'Flutter', detail: 'aplicación móvil y web' }, { title: '8 pantallas', detail: 'con estado preservado' }, { title: 'Multimedia', detail: 'video y contenido integrado' }, { title: 'Juego', detail: 'sistema de batalla por turnos' }] },
  { id: 'toolbox', number: '09', eyebrow: 'HOBBY · UTILIDADES CON APIS', title: 'Caja de Herramientas', description: 'Aplicación Flutter que reúne siete utilidades conectadas a APIs públicas dentro de una experiencia con animaciones y feedback háptico.', challenge: 'Transformar un conjunto de utilidades independientes en una experiencia móvil memorable, clara y táctil.', outcome: 'Una caja de herramientas interactiva con CustomPainter, sonidos generados por código y módulos para clima, Pokémon, universidades y más.', proof: 'Proyecto hobby publicado en Flutter. La demo presenta la apertura de la caja, las tarjetas animadas y las herramientas conectadas a servicios externos.', status: 'Repositorio disponible', repository: 'https://github.com/yeisondev001/toolbox', screenshots: [{ src: toolboxDemo, alt: 'Demostración animada de Caja de Herramientas' }], galleryEyebrow: 'DEMO DE LA APLICACIÓN', galleryLabel: 'FLUTTER · APIS · CUSTOMPAINTER', galleryLayout: 'demo', stack: ['Flutter', 'APIs', 'CustomPainter', 'UX Motion'], tone: 'green', flow: ['Caja interactiva', 'Tarjetas animadas', 'API externa', 'Resultado útil'], impactContext: 'EXPLORACIÓN DE UX', impact: [{ title: '7 utilidades', detail: 'en una sola aplicación' }, { title: '6 APIs', detail: 'conectadas en tiempo real' }, { title: 'CustomPainter', detail: 'gráficos vectoriales propios' }, { title: 'Feedback', detail: 'sonido y vibración háptica' }] },
  { id: 'ojosafe', number: '10', eyebrow: 'VISIÓN POR COMPUTADORA · SEGURIDAD INDUSTRIAL', title: 'OjoSafe', description: 'MVP de visión por computadora que identifica casco y chaleco de seguridad en cámara o video para detectar incumplimientos de EPP.', challenge: 'Convertir una señal de cámara en evidencia útil para seguridad industrial, filtrando detecciones irrelevantes y evitando alertas por eventos momentáneos.', outcome: 'Analiza cada escena con YOLO, distingue EPP correcto de infracciones y espera una falta sostenida antes de guardar evidencia o preparar una alerta.', proof: 'MVP técnico publicado: funciona con webcam, archivos de video y cámaras RTSP; incluye HUD de cumplimiento, registro SQLite y soporte de alertas por Telegram.', status: 'MVP técnico · repositorio disponible', repository: 'https://github.com/yeisondev001/OjoSafe', screenshots: [{ src: ojoSafeDemo, alt: 'Demostración animada de OjoSafe: detecta la falta de casco, cambia a cumplimiento al ponerlo y envía la alerta a Telegram' }], galleryEyebrow: 'DEMO DEL PROYECTO', galleryLabel: 'WEBCAM EN VIVO · ALERTA EN TELEGRAM', galleryLayout: 'demo', stack: ['Python', 'YOLOv8', 'OpenCV', 'Telegram'], tone: 'amber', flow: ['Video o cámara', 'YOLO detecta EPP', 'Infracción sostenida', 'Alerta y evidencia'], impactContext: 'CAPACIDADES DEL MVP', impactStatus: 'MVP TÉCNICO', impact: [{ title: 'Casco + chaleco', detail: 'detección de EPP por persona' }, { title: 'Tiempo real', detail: 'webcam, video o RTSP' }, { title: 'Umbral de alerta', detail: 'evita avisos por eventos fugaces' }, { title: 'Trazabilidad', detail: 'captura y registro SQLite' }] },
]

// Un solo orden para todo el sitio (los cinco sistemas principales primero), así cada proyecto tiene el mismo número en Proyectos y en Colección.
const projectOrder = [...primaryProjectIds, ...archiveProjects.map(project => project.id).filter(id => !primaryProjectIds.includes(id))]
const projectNumber = (id: string) => String(projectOrder.indexOf(id) + 1).padStart(2, '0')

function localizeProject(project: Project, language: Language): Project {
  if (language === 'es') return project
  const translation: ProjectLocale | undefined = englishProjects[project.id]
  if (!translation) return project
  const { cardCoverAlt, screenshotAlts, ...fields } = translation
  return {
    ...project,
    ...fields,
    cardCover: project.cardCover ? { ...project.cardCover, alt: cardCoverAlt ?? project.cardCover.alt } : undefined,
    screenshots: project.screenshots?.map((screenshot, index) => ({ ...screenshot, alt: screenshotAlts?.[index] ?? screenshot.alt })),
  }
}

function Icon({ name }: { name: 'home' | 'folder' | 'user' | 'arrow' | 'mail' | 'close' | 'github' | 'linkedin' | 'link' | 'spark' | 'download' | 'apple' | 'play' | 'whatsapp' }) {
  const props = { viewBox: '0 0 24 24', 'aria-hidden': true }
  if (name === 'home') return <svg {...props}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" /></svg>
  if (name === 'folder') return <svg {...props}><path d="M3.5 6.5h6l1.8 2H20a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V8a1.5 1.5 0 0 1 1-1.5Z" /></svg>
  if (name === 'user') return <svg {...props}><circle cx="12" cy="8" r="3.5" /><path d="M4.5 21c.8-4 3.3-6 7.5-6s6.7 2 7.5 6" /></svg>
  if (name === 'mail') return <svg {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
  if (name === 'close') return <svg {...props}><path d="m6 6 12 12M18 6 6 18" /></svg>
  if (name === 'github') return <svg {...props}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9c0-1.1.1-1.6-.5-2.2 2.1-.2 4.4-1 4.4-5a3.9 3.9 0 0 0-1.1-2.7 3.6 3.6 0 0 0-.1-2.7s-.8-.3-2.8 1.1a9.7 9.7 0 0 0-5 0C8.9 5.2 8.1 5.5 8.1 5.5A3.6 3.6 0 0 0 8 8.2a3.9 3.9 0 0 0-1.1 2.7c0 4 2.3 4.8 4.4 5-.6.6-.6 1.3-.6 2.2V22" /></svg>
  if (name === 'linkedin') return <svg {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
  if (name === 'link') return <svg {...props}><path d="M10 14a4.5 4.5 0 0 0 6.4.1l2.1-2.1a4.5 4.5 0 0 0-6.4-6.4L11 6.7" /><path d="M14 10a4.5 4.5 0 0 0-6.4-.1l-2.1 2.1a4.5 4.5 0 0 0 6.4 6.4l1.1-1.1" /></svg>
  if (name === 'spark') return <svg {...props}><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" /></svg>
  if (name === 'download') return <svg {...props}><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M4 20h16" /></svg>
  if (name === 'whatsapp') return <svg viewBox="0 0 24 24" aria-hidden="true" style={{ fill: 'currentColor', stroke: 'none' }}><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.08.9.92-3-.2-.31A8.2 8.2 0 1 1 12.04 20.1Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.18-.53.06a6.7 6.7 0 0 1-3.3-2.88c-.25-.43.25-.4.71-1.32.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.4-.55-.41h-.47c-.16 0-.43.06-.65.3-.22.25-.85.83-.85 2.03s.87 2.36 1 2.52c.12.16 1.7 2.6 4.12 3.65 1.5.65 2.1.7 2.86.59.46-.07 1.46-.6 1.66-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" /></svg>
  if (name === 'apple') return <svg viewBox="0 0 384 512" aria-hidden="true" style={{ fill: 'currentColor', stroke: 'none' }}><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5c0 26.2 4.8 53.3 14.4 80.5 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.7-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.6-89-61.6-91.2zM260.2 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" /></svg>
  if (name === 'play') return <svg viewBox="0 0 512 512" aria-hidden="true" style={{ fill: 'currentColor', stroke: 'none' }}><path d="M325.3 234.3 104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.8 25.3 35.3v441.3c0 15.5 8.7 28.5 21.7 35.3l256.4-256L47 0zm425.6 225.6-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18.1-14.3 18.1-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" /></svg>
  return <span aria-hidden="true">→</span>
}

// Cada tecnología del stack lleva su logo; las que no tienen uno libre (C#, SQL Server, pgvector y RAG) usan un trazo propio.
function TechChip({ name, hidden }: { name: string; hidden?: boolean }) {
  const logo = techLogos[name]
  const line = name === 'RAG' ? <><path d="M12 21H6.5A1.5 1.5 0 0 1 5 19.5v-15A1.5 1.5 0 0 1 6.5 3H13l5 5v3" /><path d="M13 3v5h5M8.5 9h2.5M8.5 13h3" /><circle cx="16.5" cy="16.5" r="3" /><path d="m18.7 18.7 2.3 2.3" /></> : name === 'C#' ? <><path d="M12 2.5 20.5 7.25v9.5L12 21.5l-8.5-4.75v-9.5Z" /><path d="m10.6 8.8-.9 6.4M14.3 8.8l-.9 6.4M8.6 10.8h6.9M8.2 13.2h6.9" /></> : <><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" /><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" /></>
  return <li aria-hidden={hidden || undefined}><svg viewBox="0 0 24 24" aria-hidden="true" className={logo ? 'is-logo' : 'is-line'}>{logo ? <path d={logo} /> : line}</svg>{name}</li>
}

// Fila del Work Stack: carrusel infinito que frena suave (no se detiene) al acercar el mouse.
function StackRow({ label, items, reverse }: { label: string; items: string[]; reverse: boolean }) {
  const track = useRef<HTMLUListElement>(null)
  const half = Array.from({ length: Math.ceil(8 / items.length) }, () => items).flat()
  useEffect(() => {
    const el = track.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const anim = el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: half.length * 2600, iterations: Infinity, direction: reverse ? 'reverse' : 'normal' })
    let target = 1, frame = 0
    const ease = () => {
      anim.playbackRate += (target - anim.playbackRate) * 0.12
      if (Math.abs(target - anim.playbackRate) < 0.01) { anim.playbackRate = target; frame = 0; return }
      frame = requestAnimationFrame(ease)
    }
    const go = (to: number) => { target = to; if (!frame) frame = requestAnimationFrame(ease) }
    const row = el.closest('article')
    const slow = (e: PointerEvent) => { if (e.pointerType === 'mouse') go(0.25) }
    const fast = (e: PointerEvent) => { if (e.pointerType === 'mouse') go(1) }
    row?.addEventListener('pointerenter', slow); row?.addEventListener('pointerleave', fast)
    return () => { cancelAnimationFrame(frame); row?.removeEventListener('pointerenter', slow); row?.removeEventListener('pointerleave', fast); anim.cancel() }
  }, [half.length, reverse])
  return <article><b>{label}</b><div className="stack-marquee"><ul ref={track} className="tech-list stack-track">{half.map((name, k) => <TechChip key={`a${k}`} name={name} />)}{half.map((name, k) => <TechChip key={`b${k}`} name={name} hidden />)}</ul></div></article>
}

// El resaltado de la barra es una sola pieza que se desliza hasta el botón marcado; si no hay ninguno, se desvanece.
// Se guarda el nodo en estado para volver a medir cuando la barra reaparece (por ejemplo, al cerrar un proyecto).
function useSlide(active: number, labels: string) {
  const [nav, setNav] = useState<HTMLElement | null>(null)
  useLayoutEffect(() => {
    if (!nav) return
    const place = () => {
      const button = nav.querySelectorAll('button')[active]
      nav.classList.toggle('has-slide', Boolean(button))
      if (!button) return
      nav.style.setProperty('--slide-x', `${button.offsetLeft}px`)
      nav.style.setProperty('--slide-w', `${button.offsetWidth}px`)
    }
    place()
    // La primera colocación es directa; las siguientes se animan.
    const ready = requestAnimationFrame(() => nav.classList.add('is-ready'))
    const observer = new ResizeObserver(place)
    observer.observe(nav)
    return () => { cancelAnimationFrame(ready); observer.disconnect() }
  }, [nav, active, labels])
  return setNav
}

// En el celular el fondo fijo no se ve (cada apartado lleva su propia foto), así que ahí se sirve un píxel vacío en vez de descargar la foto.
// En escritorio la escena activa se pide primero y las demás esperan su turno.
const blankPixel = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
function ScenePhoto({ desktop, active, name }: { desktop: string; active: boolean; name: string }) {
  return <picture className={`scene-photo scene-photo-${name} ${active ? 'is-active' : ''}`} style={{ '--scene-backdrop': `url(${desktop})` } as React.CSSProperties} aria-hidden={!active}><source media="(max-width: 700px)" srcSet={blankPixel} /><img src={desktop} alt="" fetchPriority={active ? 'high' : 'low'} decoding="async" /><span className={`scene-vignette vignette-${name}`} /></picture>
}

// Cada vista y cada proyecto tienen su propia URL: el botón atrás funciona y se pueden compartir enlaces directos.
const viewPaths: Record<View, string> = { home: '/', projects: '/proyectos', archive: '/coleccion', about: '/sobre-mi' }
const projectPath = (id: string) => `/proyecto/${id}`
type Route = { view: View; projectId: string | null }
type HistoryState = { view?: View; inApp?: boolean } | null

function readRoute(): Route {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const projectId = path.match(/^\/proyecto\/([\w-]+)$/)?.[1]
  if (projectId && archiveProjects.some(project => project.id === projectId)) {
    // Si el proyecto se abrió dentro del sitio se conserva la vista de fondo; en un enlace directo se elige la más lógica.
    const fallback: View = projects.some(project => project.id === projectId) ? 'projects' : 'archive'
    return { view: (window.history.state as HistoryState)?.view ?? fallback, projectId }
  }
  const view = (Object.keys(viewPaths) as View[]).find(key => viewPaths[key] === path) ?? 'home'
  return { view, projectId: null }
}

function savedLanguage(): Language {
  // Un enlace con ?lang=es (o ?lang=en) abre el sitio en ese idioma, para compartirlo según a quién va dirigido.
  const requested = new URLSearchParams(window.location.search).get('lang')
  if (requested === 'es' || requested === 'en') return requested
  try { return localStorage.getItem('portfolio-language') === 'es' ? 'es' : 'en' } catch { return 'en' }
}

// El sitio se recorre bajando: Inicio, Proyectos y Sobre mí (con Contacto) van en una sola página; Colección queda aparte.
const flowViews: View[] = ['home', 'projects', 'about']
const scrollToFlow = (view: View, behavior: ScrollBehavior) => {
  if (view === 'home') window.scrollTo({ top: 0, behavior })
  else document.getElementById(`flow-${view}`)?.scrollIntoView({ behavior, block: 'start' })
}
// Apartado que cruza la franja central de la pantalla, la misma que vigila el observador de la página continua.
const visibleFlowView = () => {
  const line = window.innerHeight * 0.475
  const section = [...document.querySelectorAll('[data-flow-view]')].find(item => { const box = item.getBoundingClientRect(); return box.top <= line && box.bottom > line })
  return section?.getAttribute('data-flow-view') as View | undefined
}
type Heading = View | 'contact'

function App() {
  const [route, setRoute] = useState<Route>(readRoute)
  const { view, projectId } = route
  const [language, setLanguage] = useState<Language>(savedLanguage)
  const text = copy[language]
  const localizedProjects = projects.map(project => localizeProject(project, language))
  const localizedArchiveProjects = archiveProjects.map(project => localizeProject(project, language))
  const selected = projectId ? localizedArchiveProjects.find(project => project.id === projectId) ?? null : null
  const flow = view !== 'archive'
  const pageTitle = selected?.title ?? { home: '', projects: text.nav.projects, archive: text.nav.collection, about: text.nav.about }[view]

  useEffect(() => {
    // Normaliza la entrada inicial (rutas desconocidas vuelven al inicio) y guarda la vista para el botón atrás.
    const initial = readRoute()
    const canonical = initial.projectId ? projectPath(initial.projectId) : viewPaths[initial.view]
    window.history.replaceState({ view: initial.view }, '', canonical + window.location.hash)
    const onPopState = () => setRoute(readRoute())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.querySelector('meta[name="description"]')?.setAttribute('content', text.meta.description)
    try { localStorage.setItem('portfolio-language', language) } catch { /* Sin almacenamiento el idioma solo dura la visita. */ }
  }, [language, text.meta.description])

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} · Yeison Rojas` : 'Yeison Rojas · Software Engineer'
  }, [pageTitle])

  // Al entrar a la página continua se baja al apartado de la URL; luego la barra de abajo sigue el apartado que se ve.
  const viewRef = useRef(view)
  viewRef.current = view
  const followFlow = (next?: View) => {
    if (!next || next === viewRef.current || window.location.pathname.startsWith('/proyecto/')) return
    window.history.replaceState({ view: next }, '', viewPaths[next])
    setRoute({ view: next, projectId: null })
  }
  // Al tocar una pestaña el sitio se desplaza solo: esa pestaña queda marcada hasta que se detiene, sin marcar los apartados que cruza.
  const [heading, setHeading] = useState<Heading | null>(null)
  const headingRef = useRef<Heading | null>(null)
  const stopHeading = useRef(() => {})
  const headTo = (target: Heading) => {
    stopHeading.current()
    headingRef.current = target
    setHeading(target)
    let idle = window.setTimeout(done, 400)
    function settle() { window.clearTimeout(idle); idle = window.setTimeout(done, 160) }
    function stop() { window.clearTimeout(idle); window.removeEventListener('scroll', settle); headingRef.current = null; setHeading(null) }
    function done() { stop(); followFlow(visibleFlowView()) }
    window.addEventListener('scroll', settle, { passive: true })
    stopHeading.current = stop
  }
  const go = (next: View) => {
    if (flow && flowViews.includes(next)) {
      window.history.replaceState({ view: next }, '', viewPaths[next])
      setRoute({ view: next, projectId: null })
      headTo(next)
      scrollToFlow(next, 'smooth')
      return
    }
    if (next !== view || projectId) window.history.pushState({ view: next }, '', viewPaths[next])
    setRoute({ view: next, projectId: null })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  // Contacto vive al final de "Sobre mí": se cambia de vista y luego se desplaza a la tarjeta.
  const goContact = () => {
    headTo('contact')
    if (flow) {
      window.history.replaceState({ view: 'about' }, '', `${viewPaths.about}#contacto`)
      setRoute({ view: 'about', projectId: null })
      document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    window.history.pushState({ view: 'about' }, '', `${viewPaths.about}#contacto`)
    setRoute({ view: 'about', projectId: null })
    // Si el desplazamiento suave no arranca (por ejemplo, sin cuadros pintados todavía), se salta directo a la tarjeta.
    window.setTimeout(() => {
      const card = document.getElementById('contacto')
      if (!card) return
      const start = window.scrollY
      card.scrollIntoView({ behavior: 'smooth', block: 'center' })
      window.setTimeout(() => { if (window.scrollY === start) card.scrollIntoView({ behavior: 'instant', block: 'center' }) }, 450)
    }, 80)
  }
  // Contacto es el final de Sobre mí: la pestaña Contacto se marca mientras se ve su tarjeta.
  const [atContact, setAtContact] = useState(false)
  useEffect(() => {
    if (!flow) { setAtContact(false); return }
    const card = document.getElementById('contacto')
    if (!card) return
    const observer = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting), { threshold: 0.6 })
    observer.observe(card)
    return () => observer.disconnect()
  }, [flow])
  // La foto de Sobre mí entra en cuanto su apartado asoma por abajo, para no dejar un hueco vacío al terminar Proyectos.
  const [aboutInSight, setAboutInSight] = useState(false)
  useEffect(() => {
    if (!flow) { setAboutInSight(false); return }
    const section = document.getElementById('flow-about')
    if (!section) return
    const observer = new IntersectionObserver(([entry]) => setAboutInSight(entry.isIntersecting), { rootMargin: '0px 0px 15% 0px' })
    observer.observe(section)
    return () => observer.disconnect()
  }, [flow])
  const scene: View = view === 'projects' && aboutInSight ? 'about' : view
  // La barra de arriba sigue el desplazamiento: línea de avance, versión compacta y, en móvil, se esconde pasado el inicio
  // mientras la de pestañas sube a ocupar su lugar (nav-lifted); al volver al inicio baja y empuja la burbuja de música (nav-landed).
  const headerRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const root = document.documentElement
    let lifted = header.classList.contains('is-tucked')
    let move: Animation | undefined
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const room = root.scrollHeight - window.innerHeight
      header.style.setProperty('--progress', room > 0 ? String(Math.min(1, y / room)) : '0')
      header.classList.toggle('is-compact', y > 40)
      // Sube al dejar atrás la foto de inicio (dos tercios de pantalla) y baja al volver cerca del inicio (un tercio);
      // los umbrales distintos evitan que rebote cerca del límite.
      const next = y > window.innerHeight * (lifted ? 0.33 : 0.66)
      if (next === lifted) return
      lifted = next
      header.classList.toggle('is-tucked', lifted)
      // La barra de pestañas cambia de ancla (abajo o arriba) y viaja desde donde se ve ahora, aunque vaya a medio camino.
      // Así su destino no depende del alto de la pantalla, que en el celular cambia mientras el navegador esconde su barra.
      const bar = document.querySelector<HTMLElement>('.tab-bar')
      const from = bar?.getBoundingClientRect().top
      move?.cancel()
      root.classList.toggle('nav-lifted', lifted)
      root.classList.toggle('nav-landed', !lifted)
      if (!bar || from === undefined || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const shift = from - bar.getBoundingClientRect().top
      if (shift) move = bar.animate([{ transform: `translateY(${shift}px)` }, { transform: 'none' }], { duration: 800, easing: 'cubic-bezier(.55,0,.2,1)' })
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [view])
  useEffect(() => {
    if (!flow) return
    if (viewRef.current !== 'home') scrollToFlow(viewRef.current, 'instant')
    const observer = new IntersectionObserver(entries => {
      if (headingRef.current) return
      const visible = entries.find(entry => entry.isIntersecting)
      followFlow(visible?.target.getAttribute('data-flow-view') as View | undefined)
    }, { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('[data-flow-view]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [flow])
  const openProject = (project: Project) => {
    window.history.pushState({ view, inApp: true }, '', projectPath(project.id))
    setRoute({ view, projectId: project.id })
  }
  // Si el proyecto se abrió desde el sitio, cerrar equivale a volver atrás; si llegó por enlace directo, se reemplaza la URL.
  const closeProject = () => {
    if ((window.history.state as HistoryState)?.inApp) { window.history.back(); return }
    window.history.replaceState({ view }, '', viewPaths[view])
    setRoute({ view, projectId: null })
  }
  const at: Heading = heading ?? (atContact ? 'contact' : view)
  const siteLinks = [
    { id: 'projects', label: text.nav.projects, active: at === 'projects', onClick: () => go('projects') },
    { id: 'archive', label: text.nav.collection, active: at === 'archive', onClick: () => go('archive') },
    { id: 'about', label: text.nav.about, active: at === 'about', onClick: () => go('about') },
    { id: 'contact', label: text.nav.contact, active: at === 'contact', onClick: goContact },
  ]
  const siteNavRef = useSlide(siteLinks.findIndex(link => link.active), siteLinks.map(link => link.label).join())
  const tabs = [
    { id: 'home', icon: 'home' as const, label: text.nav.home, active: at === 'home', onClick: () => go('home') },
    { id: 'projects', icon: 'folder' as const, label: text.nav.projects, active: at === 'projects' || at === 'archive', onClick: () => go('projects') },
    { id: 'about', icon: 'user' as const, label: text.nav.about, active: at === 'about', onClick: () => go('about') },
    { id: 'contact', icon: 'mail' as const, label: text.nav.contact, active: at === 'contact', onClick: goContact },
  ]
  const tabBarRef = useSlide(tabs.findIndex(tab => tab.active), tabs.map(tab => tab.label).join())
  return <main className={`portfolio scene-${view}`}>
    {/* Primer elemento al usar Tab: salta el menú y lleva el foco al contenido sin tocar la URL. */}
    <a className="skip-link" href="#contenido" onClick={event => { event.preventDefault(); document.getElementById('contenido')?.focus() }}>{text.header.skip}</a>
    <div className="scene-stage"><ScenePhoto name="entry" desktop={entryDesktop} active={scene === 'home'} /><ScenePhoto name="projects" desktop={automationDesktop} active={scene === 'projects'} /><ScenePhoto name="archive" desktop={archiveDesktop} active={scene === 'archive'} /><ScenePhoto name="about" desktop={aboutDesktop} active={scene === 'about'} /><div className="ambient-light amber-light" /><div className="ambient-light blue-light" /><div className="film-grain" /></div>
    <header className="site-header" ref={headerRef}><button className="identity" onClick={() => go('home')} aria-label={text.header.home}><span className="identity-mark" aria-hidden="true">YR</span><b>YEISON ROJAS</b><small>{text.header.role}</small></button><nav className="site-nav" ref={siteNavRef} aria-label={text.nav.aria}>{siteLinks.map(link => <button key={link.id} type="button" className={link.active ? 'is-active' : ''} aria-current={link.active ? 'page' : undefined} onClick={link.onClick}>{link.label}</button>)}<i className="nav-slide" aria-hidden="true" /></nav><div className="header-actions" aria-label={text.header.links}><a className="header-social" href="https://www.linkedin.com/in/yeison-rojas-henriquez/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a><a className="header-social" href="https://github.com/yeisondev001" target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a><button className="language-toggle" type="button" onClick={() => setLanguage(current => current === 'en' ? 'es' : 'en')} aria-label={text.header.language} aria-pressed={language === 'es'}><span className={language === 'en' ? 'is-active' : ''}>EN</span><i aria-hidden="true" /><span className={language === 'es' ? 'is-active' : ''}>ES</span></button><a className="cv-download" href={text.cv.href} download={text.cv.file}><Icon name="download" /><span>CV</span></a></div><span className="scroll-progress" aria-hidden="true" /></header>
    <div id="contenido" className="skip-target" tabIndex={-1} />
    {flow ? <div className="mobile-flow"><div id="flow-home" data-flow-view="home"><Home go={go} openProject={openProject} featured={localizedProjects[0]} text={text} /></div><div id="flow-projects" data-flow-view="projects"><Projects go={go} openProject={openProject} projects={localizedProjects} text={text} /></div><div id="flow-about" data-flow-view="about"><About text={text} projects={localizedArchiveProjects} openProject={openProject} /></div></div> : <Archive openProject={openProject} projects={localizedArchiveProjects} text={text} />}
    {!selected && <i className="tab-scrim" aria-hidden="true" />}
    {!selected && <nav className="tab-bar" ref={tabBarRef} aria-label={text.nav.aria}><i className="tab-bar-bg" aria-hidden="true" /><svg className="tab-notch" viewBox="0 0 112 44" aria-hidden="true"><path d="M18.21 0A10 10 0 0 1 28.15 11.05A28 28 0 1 0 83.85 11.05A10 10 0 0 1 93.79 0" /></svg>{tabs.map(tab => <button key={tab.id} type="button" className={tab.active ? 'is-active' : ''} aria-current={tab.active ? 'page' : undefined} onClick={tab.onClick}><Icon name={tab.icon} /><span>{tab.label}</span></button>)}<i className="nav-slide" aria-hidden="true" /></nav>}
    {selected && <ProjectDialog project={selected} close={closeProject} text={text} />}
    <MusicBubble text={text} />
  </main>
}

// La entrada resume el valor sin hacer clic: rol, cifras y el proyecto destacado.
function Home({ go, openProject, featured, text }: { go: (view: View) => void; openProject: (project: Project) => void; featured?: Project; text: typeof copy.en }) {
  const home = text.home
  const featuredCover = featured?.cardCover ?? featured?.screenshots?.[0]
  // La tarjeta destacada muestra un resultado que no esté ya en las cifras de arriba, para no repetirlo.
  const compact = (value: string) => value.replace(/\s/g, '')
  const repeatsStat = (title: string) => text.about.stats.some(stat => compact(title).startsWith(compact(stat.value)) && !/^[\d.,]/.test(compact(title).slice(compact(stat.value).length)))
  const featuredImpact = featured?.impact?.find(item => !repeatsStat(item.title)) ?? featured?.impact?.[0]
  return <section className="home-view" aria-label={home.aria}><figure className="mobile-home-hero"><picture><source media="(max-width: 700px)" srcSet={entryMobile} /><img src={entryDesktop} alt={home.imageAlt} fetchPriority="high" /></picture><figcaption>{home.caption}</figcaption></figure><div className="intro-card"><p className="kicker kicker-split">{home.kicker.split(' | ').map((part, index, parts) => <span key={part}>{part}{index < parts.length - 1 && ' |'}</span>)}</p><h1>{home.lead}<br /><em>{home.accent}</em></h1><p>{home.body}</p><dl className="home-stats">{text.about.stats.map(stat => <div key={stat.label}><dt>{stat.value}</dt><dd>{stat.label}</dd></div>)}</dl><button className="text-action" onClick={() => go('archive')}>{home.action} <Icon name="arrow" /></button>{featured && <button type="button" className="home-featured" onClick={() => openProject(featured)}>{featuredCover && <img src={featuredCover.src} alt="" />}<span><small>{home.featured}</small><b>{featured.title}</b>{featuredImpact && <em>{featuredImpact.title} {featuredImpact.detail}</em>}</span><Icon name="arrow" /></button>}</div><button className="scene-hotspot home-project-link" onClick={() => go('projects')}><span><Icon name="spark" /></span><b>{home.station}</b><small>{home.stationHint}</small></button><p className="scene-hint">{home.hint} <span>•</span> {home.hintEnd}</p></section> }
// Foto que abre cada apartado en el celular; espera a acercarse a la pantalla para descargarse (en escritorio está oculta y no se descarga).
function SceneMoment({ desktop, mobile, caption }: { desktop: string; mobile: string; caption: string }) { return <figure className="scene-moment"><picture><source media="(max-width: 700px)" srcSet={mobile} /><img src={desktop} alt="" loading="lazy" decoding="async" /></picture><figcaption>{caption}</figcaption></figure> }
function Projects({ go, openProject, projects, text }: { go: (view: View) => void; openProject: (project: Project) => void; projects: Project[]; text: typeof copy.en }) { const content = text.projects; return <section className="content-view projects-view"><SceneMoment desktop={automationDesktop} mobile={automationDesktop} caption={content.caption} /><div className="content-heading"><p className="kicker">{content.kicker}</p><h2>{content.lead}<br /><em>{content.accent}</em></h2><p>{content.body}</p></div><div className="project-list">{projects.map((project, index) => <ProjectCard project={project} key={project.id} index={index} open={() => openProject(project)} text={text} />)}</div><button className="all-projects-action" onClick={() => go('archive')}><span><Icon name="spark" /></span><div><small>{content.allKicker}</small><b>{content.all}</b></div><Icon name="arrow" /></button></section> }
// Categoría de cada proyecto para los filtros de Colección.
type Category = 'production' | 'labs' | 'hobby'
const projectCategory: Record<string, Category> = { 'duralon-orders': 'production', 'legal-docs': 'production', 'calidad-app': 'production', 'wms-materia-prima': 'production', 'jf-produccion': 'production', 'jf-ordenes': 'production', 'jf-paradas': 'production', inventory: 'labs', ojosafe: 'labs', 'bluewave-ghl': 'labs', 'air-draw': 'hobby', 'jojo-fan-hub': 'hobby', toolbox: 'hobby' }

function Archive({ openProject, projects, text }: { openProject: (project: Project) => void; projects: Project[]; text: typeof copy.en }) {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const ordered = [...projects].sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id))
  const filters = (['all', 'production', 'labs', 'hobby'] as const).map(id => ({ id, label: text.archive.filters[id], count: id === 'all' ? ordered.length : ordered.filter(project => projectCategory[project.id] === id).length }))
  const visible = filter === 'all' ? ordered : ordered.filter(project => projectCategory[project.id] === filter)
  return <section className="content-view archive-view">
    <SceneMoment desktop={archiveDesktop} mobile={archiveMobile} caption={text.archive.caption} />
    <div className="content-heading">
      <p className="kicker">{text.archive.kicker}</p>
      <h1>{text.archive.lead}<br /><em>{text.archive.accent}</em></h1>
      <p>{text.archive.body}</p>
    </div>
    <div className="collection-filters" role="group" aria-label={text.archive.filterLabel}>{filters.map(item => <button key={item.id} type="button" className={filter === item.id ? 'is-active' : ''} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label} <span>{item.count}</span></button>)}</div>
    <div className="collection-grid">{visible.map((project, index) => { const preview = project.cardCover ?? project.screenshots?.[0]; return <article className={`collection-tile ${project.tone}`} key={project.id} style={{ '--delay': `${index * 70}ms` } as React.CSSProperties}><button onClick={() => openProject(project)} aria-label={`${text.common.open} ${project.title}`}><div className="collection-preview">{preview && <img src={preview.src} alt="" loading="lazy" />}<span>{projectNumber(project.id)}</span></div><p>{project.eyebrow}</p><h2>{project.title}</h2>{project.impact ? <strong>{project.impact[0].title}</strong> : <small>{project.stack.join(' · ')}</small>}<Icon name="arrow" /></button></article> })}</div>
  </section>
}
function ProjectCard({ project, index, open, text }: { project: Project; index: number; open: () => void; text: typeof copy.en }) { const cover = project.cardCover; const featured = index === 0 && project.impact; return <article className={`project-card project-${project.id} ${project.tone} ${featured ? 'is-featured' : ''}`} style={{ '--delay': `${index * 90}ms` } as React.CSSProperties}><button className="project-click-target" onClick={open} aria-label={`${text.common.open} ${project.title}`} /><div className={`project-art ${cover ? `has-cover is-${cover.orientation}` : project.icon ? 'with-icon' : project.visual ? `is-system visual-${project.visual}` : ''}`}><span>{projectNumber(project.id)}</span>{project.video?.card ? <CardVideo key={project.video.card.src} card={project.video.card} /> : cover ? <CoverRotation project={project} cover={cover} index={index} /> : project.icon ? <img src={project.icon} alt="" /> : project.visual ? <div className="system-signal" aria-hidden="true"><i /><i /><i /><b>{project.status}</b></div> : <><i /><i /><i /></>}</div><div className="card-copy"><p className="card-eyebrow">{project.eyebrow}</p><h3>{project.title}</h3>{!featured && project.impact && <strong className="card-metric">{project.impact[0].title}</strong>}<p>{project.description}</p>{featured && <dl className="card-impact">{project.impact!.slice(0, 2).map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.detail}</dd></div>)}</dl>}<div>{project.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div></div><span className="card-arrow"><Icon name="arrow" /></span></article> }
// La portada de la tarjeta rota entre las capturas del proyecto; cada tarjeta arranca desfasada para no cambiar todas a la vez.
// Burbuja de música de fondo: apagada al entrar y solo suena cuando el visitante la toca.
// Pista: "Lofi Study" de FASSounds en Pixabay (licencia de contenido de Pixabay, uso comercial sin atribución).
// Si se activa el sonido de un video de proyecto, la música se pausa para no mezclarse.
const projectSoundEvent = 'portfolio:project-sound'
function MusicBubble({ text }: { text: typeof copy.en }) {
  const ref = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const pause = () => ref.current?.pause()
    window.addEventListener(projectSoundEvent, pause)
    return () => window.removeEventListener(projectSoundEvent, pause)
  }, [])
  const toggle = () => {
    const el = ref.current
    if (!el) return
    if (el.paused) { el.volume = 0.45; void el.play().catch(() => setPlaying(false)) } else el.pause()
  }
  return <>
    <audio ref={ref} src="/audio/portfolio-ambient.mp3" loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <button type="button" className={`music-bubble ${playing ? 'is-playing' : ''}`} onClick={toggle} aria-pressed={playing} aria-label={playing ? text.music.pause : text.music.play} title={playing ? text.music.pause : text.music.play}>
      {playing ? <span className="music-bars" aria-hidden="true"><i /><i /><i /><i /></span> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="16" r="2.5" /></svg>}
    </button>
  </>
}
// Mientras hay un proyecto abierto, las vistas previas de las tarjetas de atrás se detienen.
const dialogEvent = 'portfolio:dialog'
let dialogOpen = false
// Vista previa en la tarjeta: un clip corto y sin sonido que solo corre mientras se ve en pantalla.
// La portada y el clip se piden cuando la tarjeta se acerca, para no competir con la foto de la entrada.
function CardVideo({ card }: { card: NonNullable<NonNullable<Project['video']>['card']> }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); observer.disconnect() } }, { rootMargin: '600px 0px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const el = ref.current
    if (!el || !near || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let inView = false
    const sync = () => { if (inView && !dialogOpen) void el.play().catch(() => {}); else el.pause() }
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync() }, { threshold: 0.25 })
    observer.observe(el)
    window.addEventListener(dialogEvent, sync)
    return () => { observer.disconnect(); window.removeEventListener(dialogEvent, sync) }
  }, [near])
  return <video ref={ref} className={`card-video fit-${card.fit}`} src={near ? card.src : undefined} poster={near ? card.poster : undefined} muted loop playsInline preload="metadata" aria-hidden="true" />
}
function CoverRotation({ project, cover, index }: { project: Project; cover: NonNullable<Project['cardCover']>; index: number }) {
  const slides = [cover, ...(project.screenshots ?? []).filter(screenshot => screenshot.src !== cover.src)]
  const [active, setActive] = useState(0)
  useEffect(() => {
    if (slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = 0
    const start = window.setTimeout(() => { setActive(current => (current + 1) % slides.length); timer = window.setInterval(() => setActive(current => (current + 1) % slides.length), 4200) }, 2600 + index * 900)
    return () => { window.clearTimeout(start); window.clearInterval(timer) }
  }, [slides.length, index])
  return <>{slides.map((slide, slideIndex) => <img key={slide.src} src={slide.src} alt={slideIndex === active ? slide.alt : ''} aria-hidden={slideIndex !== active} className={slideIndex === active ? 'is-active' : ''} loading={slideIndex ? 'lazy' : undefined} />)}</>
}
// Proyectos del puesto actual: se abren desde el bloque «Ahora» de Sobre mí.
const currentJobProjects = ['duralon-orders', 'calidad-app', 'wms-materia-prima', 'jf-produccion']
const contactEmail = 'yeisonrojas03@gmail.com'

// Certificado abierto como tarjeta sobre la misma página: sale volando desde su nombre en la lista,
// gira hasta quedar de frente y al cerrarse regresa al mismo lugar.
// Guarda las imágenes precargadas para que el navegador no las suelte ni vuelva a pedirlas al abrir la tarjeta.
const preloadedCerts = new Map<string, HTMLImageElement>()
type OpenCertificate = { name: string; issuer: string; image: string; verify?: string; issued: string; from: HTMLElement; peek?: { cx: number; cy: number; width: number } }
function CertificateCard({ cert, labels, close, onReveal }: { cert: OpenCertificate; labels: typeof copy.en.about; close: () => void; onReveal: () => void }) {
  const card = useRef<HTMLDivElement>(null)
  const backdrop = useRef<HTMLDivElement>(null)
  const closing = useRef(false)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // Transformación que pone la tarjeta encima del nombre del certificado, para animar desde y hacia ahí.
  const fromChip = () => {
    const el = card.current
    if (!el) return 'none'
    const a = cert.from.getBoundingClientRect(), b = el.getBoundingClientRect()
    const dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2)
    return `translate(${dx}px, ${dy}px) scale(${Math.max(a.width / b.width, 0.12)}) rotateX(55deg) rotateZ(-6deg)`
  }
  // Móvil y pantallas táctiles: sin vuelo ni inclinación 3D, solo un fundido corto con un pequeño ascenso.
  const calm = typeof window !== 'undefined' && window.matchMedia('(max-width: 700px), (hover: none)').matches
  // Si el certificado se asomó antes, la tarjeta arranca (y vuelve) desde ese mismo sitio, tamaño e inclinación.
  const fromPeek = () => {
    const el = card.current, frame = el?.querySelector<HTMLElement>('.cert-frame'), p = cert.peek
    if (!el || !frame || !p) return null
    const b = el.getBoundingClientRect(), f = frame.getBoundingClientRect()
    const s = p.width / f.width, a = (-3 * Math.PI) / 180
    const ox = f.left + f.width / 2 - (b.left + b.width / 2), oy = f.top + f.height / 2 - (b.top + b.height / 2)
    const rx = ox * Math.cos(a) - oy * Math.sin(a), ry = ox * Math.sin(a) + oy * Math.cos(a)
    const dx = p.cx - (b.left + b.width / 2) - s * rx, dy = p.cy - (b.top + b.height / 2) - s * ry
    return `translate(${dx}px, ${dy}px) scale(${s}) rotate(-3deg)`
  }
  // Solo se animan transform y opacity (los resuelve la tarjeta gráfica). El marco de la tarjeta vive en ::before;
  // al abrir arranca invisible y se funde junto con los datos y el botón de cerrar, así al principio solo se ve el diploma.
  const fadeChrome = (opening: boolean) => {
    const el = card.current
    if (!el) return
    const frames = opening ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }]
    const timing: KeyframeAnimationOptions = opening ? { duration: 420, delay: 200, easing: 'ease-out', fill: 'backwards' } : { duration: 180, easing: 'ease-in', fill: 'forwards' }
    el.animate(frames, { ...timing, pseudoElement: '::before' })
    el.querySelectorAll<HTMLElement>('.cert-meta, .cert-close').forEach(node => node.animate(frames, timing))
  }
  useEffect(() => {
    const el = card.current
    let cancelled = false
    document.body.classList.add('cert-lock')
    el?.querySelector<HTMLElement>('.cert-close')?.focus({ preventScroll: true })
    backdrop.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduced ? 150 : calm ? 220 : 320, easing: 'ease-out', fill: 'both' })
    // Espera a que la imagen esté decodificada (máximo 400 ms) para que la tarjeta nunca llegue vacía.
    const img = el?.querySelector('img')
    const ready = img ? Promise.race([img.decode().catch(() => {}), new Promise(done => window.setTimeout(done, 400))]) : Promise.resolve()
    void ready.then(() => {
      if (!el || closing.current || cancelled) return
      if (reduced) { el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, fill: 'both' }); onReveal(); return }
      if (calm) { el.animate([{ opacity: 0, transform: 'translateY(18px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }); onReveal(); return }
      const start = fromPeek()
      if (start) {
        el.animate([{ transform: start, opacity: 1 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' })
        fadeChrome(true)
        onReveal()
        return
      }
      el.animate([{ transform: fromChip(), opacity: 0.35 }, { transform: 'rotateX(-6deg) scale(1.02)', opacity: 1, offset: 0.72 }, { transform: 'none', opacity: 1 }], { duration: 760, easing: 'cubic-bezier(.2,.85,.25,1)', fill: 'both' })
      onReveal()
    })
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') dismiss() }
    window.addEventListener('keydown', onKey)
    return () => { cancelled = true; window.removeEventListener('keydown', onKey); document.body.classList.remove('cert-lock') }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const dismiss = () => {
    if (closing.current) return
    closing.current = true
    const el = card.current
    backdrop.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduced ? 120 : calm ? 200 : 360, easing: 'ease-in', fill: 'both' })
    const done = () => { close(); cert.from.focus({ preventScroll: true }) }
    if (!el || reduced) { window.setTimeout(done, 120); return }
    if (calm) { el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(14px) scale(.97)' }], { duration: 220, easing: 'cubic-bezier(.4,0,1,1)', fill: 'both' }).onfinish = done; return }
    const back = fromPeek()
    if (back) { fadeChrome(false); el.animate([{ transform: 'none', opacity: 1 }, { transform: back, opacity: 1 }], { duration: 400, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' }).onfinish = done; return }
    el.animate([{ transform: 'none', opacity: 1 }, { transform: fromChip(), opacity: 0 }], { duration: 440, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'both' }).onfinish = done
  }
  // En un portal sobre <body>: así ninguna animación de la página padre desplaza la capa fija.
  return createPortal(<div className="cert-layer" role="dialog" aria-modal="true" aria-label={cert.name}>
    <div ref={backdrop} className="cert-backdrop" onClick={dismiss} />
    <div ref={card} className="cert-card">
      <div className="cert-frame"><img src={cert.image} decoding="async" alt={`${cert.name} · ${cert.issuer}`} /><i className="cert-shine" aria-hidden="true" /></div>
      <div className="cert-meta"><div><b>{cert.name}</b><span>{cert.issuer}{cert.issued && ` · ${cert.issued}`}</span></div>{cert.verify && <a href={cert.verify} target="_blank" rel="noreferrer"><Icon name="link" /> {labels.certVerify}</a>}</div>
      <button type="button" className="cert-close" onClick={dismiss} aria-label={labels.certClose}><Icon name="close" /></button>
    </div>
  </div>, document.body)
}
// Icono de certificado (diploma con líneas y sello con cinta), usado en el sello y el botón de cada certificación.
function CertIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 15m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" /><path d="M13 17.5v4.5l2 -1.5l2 1.5v-4.5" /><path d="M10 19h-5a2 2 0 0 1 -2 -2v-10c0 -1.1 .9 -2 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -1 1.73" /><path d="M6 9l12 0" /><path d="M6 12l3 0" /><path d="M6 15l1 0" /></svg> }

function About({ text, projects, openProject }: { text: typeof copy.en; projects: Project[]; openProject: (project: Project) => void }) {
  const about = text.about
  const built = currentJobProjects.map(id => projects.find(project => project.id === id)).filter((project): project is Project => Boolean(project))
  // "Escríbeme" abre el programa de correo, que muchos equipos no tienen configurado; copiar el correo siempre funciona.
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const [cert, setCert] = useState<OpenCertificate | null>(null)
  // Vista previa al pasar el mouse (solo escritorio): el certificado se asoma sobre la tarjeta, ampliado y un poco torcido.
  // Es un único elemento que se desliza de una tarjeta a otra. Al pulsar, el certificado grande arranca desde esa misma posición, tamaño e inclinación.
  const [peek, setPeek] = useState<{ image: string; cx: number; cy: number; width: number; out?: boolean } | null>(null)
  const peekTimer = useRef(0)
  const hideTimer = useRef(0)
  const opening = useRef(false)
  const hidePeek = (now = false) => {
    window.clearTimeout(peekTimer.current)
    window.clearTimeout(hideTimer.current)
    if (now) { setPeek(null); return }
    // Margen de 70 ms: si el mouse pasa a otra tarjeta, la vista previa se desliza hasta ella en vez de desaparecer y volver a salir.
    hideTimer.current = window.setTimeout(() => {
      setPeek(current => current && { ...current, out: true })
      hideTimer.current = window.setTimeout(() => setPeek(null), 200)
    }, 70)
  }
  const showPeek = (event: React.PointerEvent<HTMLElement>, image: string) => {
    if (opening.current || event.pointerType !== 'mouse' || !window.matchMedia('(min-width: 701px)').matches) return
    const card = event.currentTarget.getBoundingClientRect()
    const thumb = event.currentTarget.querySelector('img')
    const ratio = thumb && thumb.naturalWidth ? thumb.naturalHeight / thumb.naturalWidth : 0.72
    const width = Math.min(460, window.innerWidth - 32)
    const half = (width * ratio) / 2
    const cx = Math.min(Math.max(card.left + card.width / 2, 16 + width / 2), window.innerWidth - 16 - width / 2)
    const cy = Math.min(Math.max(card.top + card.height / 2 - 6, 96 + half), window.innerHeight - 16 - half)
    window.clearTimeout(peekTimer.current)
    window.clearTimeout(hideTimer.current)
    const next = { image, cx, cy, width }
    if (peek) setPeek(next)
    else peekTimer.current = window.setTimeout(() => setPeek(next), 90)
  }
  useEffect(() => {
    if (!peek) return
    const hide = () => { if (!opening.current) setPeek(null) }
    window.addEventListener('scroll', hide, { passive: true })
    return () => window.removeEventListener('scroll', hide)
  }, [peek])
  // Las imágenes de los certificados se descargan cuando la lista se acerca a la pantalla,
  // así la tarjeta ya las tiene listas al abrirse en vez de esperar la descarga.
  const certsRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = certsRef.current
    if (!el) return
    const images = about.certs.flatMap(item => 'image' in item && item.image ? [item.image] : [])
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      images.forEach(src => { if (preloadedCerts.has(src)) return; const img = new Image(); img.decoding = 'async'; img.src = src; preloadedCerts.set(src, img); void img.decode().catch(() => {}) })
    }, { rootMargin: '900px 0px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [about.certs])
  const waLink = `https://wa.me/18298019374?text=${encodeURIComponent(about.whatsappText)}`
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(contactEmail); setCopyState('copied') } catch { setCopyState('failed') }
    window.setTimeout(() => setCopyState('idle'), 2400)
  }
  return <section className="content-view about-view"><SceneMoment desktop={aboutDesktop} mobile={aboutMobile} caption={about.caption} />
    <div className="content-heading"><p className="kicker">{about.kicker}</p><h2>{about.lead}<br /><em>{about.accent}</em></h2><p>{about.body}</p></div>
    {/* El puesto actual vive en la trayectoria (sin repetirlo en un bloque aparte) y enlaza a los sistemas construidos allí. */}
    <section className="timeline about-timeline"><p className="detail-label">{about.timeline}</p>{about.experience.map((job, index) => <article key={job.period} className={index === 0 ? 'is-current' : ''}>{index === 0 ? <p className="about-now-label"><i /> {about.now} · {job.period}</p> : <small>{job.period}</small>}<h3>{job.title}{'place' in job && <span> · {job.place}</span>}</h3>{index === 0 ? <div className="about-now-systems"><p className="detail-label">{about.nowSystems}</p><div>{built.map(project => <button key={project.id} type="button" onClick={() => openProject(project)}>{project.title} <Icon name="arrow" /></button>)}</div></div> : <p>{job.body}</p>}</article>)}</section>
    <section className="stack-block about-stack"><p className="detail-label">{about.stack}</p><div>{about.stackGroups.map((group, i) => <StackRow key={group.label} label={group.label} items={group.items.split(' · ')} reverse={i % 2 === 1} />)}</div></section>
    {/* Certificaciones: un bloque discreto, después del stack, sin competir con los proyectos. */}
    <section ref={certsRef} className="stack-block about-certs"><p className="detail-label">{about.certsLabel}<span className="cert-count"> · {about.certs.length}</span></p><p className="cert-hint">{about.certHint}</p><ul>{about.certs.map(cert => <li key={cert.name}>{'image' in cert && cert.image ? <button type="button" className="cert-open" onPointerEnter={event => showPeek(event, cert.image!)} onPointerLeave={() => { if (!opening.current) hidePeek() }} onClick={event => { window.clearTimeout(peekTimer.current); window.clearTimeout(hideTimer.current); opening.current = true; setCert({ name: cert.name, issuer: cert.issuer, image: cert.image!, verify: 'verify' in cert ? cert.verify : undefined, issued: cert.issued ?? '', from: event.currentTarget, peek: peek && !peek.out && peek.image === cert.image ? { cx: peek.cx, cy: peek.cy, width: peek.width } : undefined }) }} aria-label={`${about.certView}: ${cert.name}`}><span className="cert-thumb" aria-hidden="true"><img src={cert.image} alt="" loading="lazy" decoding="async" /></span><span className="cert-info"><b>{cert.name}</b><span>{cert.issuer}</span>{'verify' in cert && cert.verify ? <span className="cert-chip is-verified"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7" /></svg>{about.certVerifiable}</span> : <span className="cert-chip"><CertIcon />{about.certBadge}</span>}</span><em><CertIcon />{about.certView}</em></button> : <><b>{cert.name}</b><span>{cert.issuer}</span></>}</li>)}</ul></section>
    {peek && createPortal(<div className={`cert-peek${peek.out ? ' is-out' : ''}`} style={{ '--x': `${peek.cx - peek.width / 2}px`, '--y': `${peek.cy}px`, width: peek.width } as React.CSSProperties} aria-hidden="true"><img key={peek.image} src={peek.image} alt="" /></div>, document.body)}
    {cert && <CertificateCard cert={cert} labels={about} close={() => { opening.current = false; hidePeek(true); setCert(null) }} onReveal={() => hidePeek(true)} />}
    <div className="contact-card about-actions" id="contacto"><div><p className="kicker">{about.contact}</p><h3>{about.contactTitle}</h3></div><div className="about-actions-buttons"><a className="is-primary" href={waLink} target="_blank" rel="noreferrer"><Icon name="whatsapp" /> {about.whatsapp}</a><a href="mailto:yeisonrojas03@gmail.com"><Icon name="mail" /> {about.contactAction}</a><button type="button" onClick={copyEmail} aria-live="polite"><Icon name="link" /> {copyState === 'copied' ? about.copied : copyState === 'failed' ? contactEmail : about.copyEmail}</button><a href={text.cv.href} download={text.cv.file}><Icon name="download" /> {about.cv}</a><a href="https://www.linkedin.com/in/yeison-rojas-henriquez/" target="_blank" rel="noreferrer"><Icon name="link" /> LinkedIn</a></div></div>
  </section>
}
function ProjectDialog({ project, close, text }: { project: Project; close: () => void; text: typeof copy.en }) {
  const dialog = useRef<HTMLElement>(null)
  const closeRef = useRef(close)
  useEffect(() => { closeRef.current = close })
  // Al abrir, el foco entra al modal; Escape lo cierra, Tab no se escapa a la página de atrás y al cerrar vuelve a la tarjeta.
  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    dialog.current?.querySelector<HTMLElement>('.dialog-close')?.focus({ preventScroll: true })
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); closeRef.current(); return }
      if (event.key !== 'Tab' || !dialog.current) return
      const focusable = [...dialog.current.querySelectorAll<HTMLElement>('a[href], button, video[controls]')]
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKeyDown)
    dialogOpen = true
    window.dispatchEvent(new Event(dialogEvent))
    return () => { document.removeEventListener('keydown', onKeyDown); previous?.focus({ preventScroll: true }); dialogOpen = false; window.dispatchEvent(new Event(dialogEvent)) }
  }, [])
  return <div className="dialog-backdrop" role="presentation" onMouseDown={close}><article ref={dialog} className={`project-dialog ${project.impact ? 'has-impact' : ''}`} role="dialog" aria-modal="true" aria-labelledby="project-title" onMouseDown={event => event.stopPropagation()}><header><div><p className="kicker">{project.eyebrow}</p><h2 id="project-title">{project.title}</h2></div><button className="dialog-close" onClick={close} aria-label={text.common.close}><Icon name="close" /></button></header><p className="dialog-description">{project.description}</p><ProofBadges project={project} text={text} />{project.video && <section className="project-video"><p className="detail-label">{text.dialog.video}</p><ProjectVideo key={project.video.src} video={project.video} text={text} /></section>}{project.screenshots && <AppGallery project={project} text={text} />}<ol className="case-study"><li className="case-challenge"><span>01</span><p className="detail-label">{text.dialog.caseChallenge}</p><p>{project.challenge}</p></li><li className="case-built"><span>02</span><p className="detail-label">{text.dialog.caseBuilt}</p><p>{project.role ?? project.proof}</p></li><li className="case-result"><span>03</span><p className="detail-label">{text.dialog.caseResult}</p><p>{project.outcome}</p></li></ol>{project.impact && <section className="impact-showcase"><div className="impact-heading"><p className="detail-label">{project.impactContext ?? text.dialog.impact}</p><span><i /> {project.impactStatus ?? text.dialog.active}</span></div><div className="impact-grid">{project.impact.map(item => <article key={item.title}><strong>{item.title}</strong><small>{item.detail}</small></article>)}</div></section>}<Flow flow={project.flow} tone={project.tone} text={text} />{project.role && <section className="demo-frame"><div className="demo-topbar"><i /><i /><i /><span>{text.common.evidence}</span></div><p>{project.proof}</p></section>}<footer className="project-links">{project.website && <a href={project.website} target="_blank" rel="noreferrer"><span><Icon name="link" /> {text.dialog.website}</span></a>}{project.repository && <a href={project.repository} target="_blank" rel="noreferrer"><span><Icon name="github" /> {text.dialog.repository}</span></a>}{project.caseStudy && <a href={project.caseStudy} target="_blank" rel="noreferrer"><span><Icon name="github" /> {text.dialog.caseStudy}</span></a>}{project.appStore && <a href={project.appStore} target="_blank" rel="noreferrer"><span><Icon name="apple" /> App Store</span></a>}{project.googlePlay && <a href={project.googlePlay} target="_blank" rel="noreferrer"><span><Icon name="play" /> Google Play</span></a>}{project.privateCode ? <span><Icon name="spark" /> {text.dialog.private}</span> : <span><Icon name="spark" /> {project.status}</span>}</footer></article></div>
}
// Los recorridos en bucle arrancan en silencio (los navegadores no permiten sonido automático);
// el botón deja escuchar la música sin buscar el control de volumen.
function ProofBadges({ project, text }: { project: Project; text: typeof copy.en }) {
  const stores = project.appStore || project.googlePlay
  const internal = !stores && project.privateCode && !project.repository && !project.website
  if (!stores && !internal) return null
  return <div className={`proof-badges ${stores ? 'is-stores' : 'is-internal'}`}>
    <span className="proof-live"><i /> {stores ? text.dialog.liveOnStores : text.dialog.internalUse}</span>
    {project.appStore && <a className="store-badge" href={project.appStore} target="_blank" rel="noreferrer"><Icon name="apple" /><small>{text.dialog.availableOn}</small><b>App Store</b></a>}
    {project.googlePlay && <a className="store-badge" href={project.googlePlay} target="_blank" rel="noreferrer"><Icon name="play" /><small>{text.dialog.availableOn}</small><b>Google Play</b></a>}
    {internal && <span className="proof-note">{text.dialog.internalNote}</span>}
  </div>
}

function ProjectVideo({ video, text }: { video: NonNullable<Project['video']>; text: typeof copy.en }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)
  // Hasta que llega el primer cuadro, el recuadro muestra un brillo de carga en vez de quedarse en negro.
  const [ready, setReady] = useState(false)
  const toggle = () => { const el = ref.current; if (!el) return; el.muted = !el.muted; if (!el.muted) void el.play(); setMuted(el.muted) }
  if (!video.loop) return <video controls preload="none" playsInline poster={video.poster} src={video.src} />
  return <div className="project-video-frame"><video ref={ref} className={ready ? 'is-loaded' : 'is-loading'} onLoadedData={() => setReady(true)} controls playsInline autoPlay muted loop preload="auto" poster={video.poster} src={video.src} onVolumeChange={e => { setMuted(e.currentTarget.muted); if (!e.currentTarget.muted) window.dispatchEvent(new Event(projectSoundEvent)) }} /><button type="button" className="project-video-sound" onClick={toggle}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" />{muted ? <path d="M17 9l4 6M21 9l-4 6" /> : <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />}</svg>{muted ? text.dialog.soundOn : text.dialog.soundOff}</button></div>
}

function AppGallery({ project, text }: { project: Project; text: typeof copy.en }) { const screenshots = project.screenshots ?? []; return <section className={`app-gallery ${project.galleryLayout === 'desktop' ? 'is-landscape' : ''} ${project.galleryLayout === 'mobile' ? 'is-mobile' : ''} ${project.galleryLayout === 'demo' ? 'is-demo' : ''}`} aria-label={project.galleryLabel ?? text.dialog.appGallery}><div className="app-gallery-heading"><p className="detail-label">{project.galleryEyebrow ?? text.dialog.published}</p><span>{project.galleryLabel ?? text.dialog.appGallery}</span></div><div className="app-gallery-track">{screenshots.map(screenshot => <GalleryShot key={screenshot.src} screenshot={screenshot} label={`${text.dialog.expand}: ${screenshot.alt}`} />)}</div>{project.galleryLayout === 'desktop' && <p className="gallery-hint">{text.common.galleryHint}</p>}</section> }
// Cada captura muestra un brillo de carga hasta que llega la imagen, en vez de un recuadro blanco vacío.
function GalleryShot({ screenshot, label }: { screenshot: { src: string; alt: string }; label: string }) { const [loaded, setLoaded] = useState(false); return <figure className={loaded ? undefined : 'is-loading'}><a href={screenshot.src} target="_blank" rel="noreferrer" aria-label={label}><img src={screenshot.src} alt={screenshot.alt} loading="lazy" onLoad={() => setLoaded(true)} onError={() => setLoaded(true)} /></a></figure> }
function Flow({ flow, tone, text }: { flow: string[]; tone: Project['tone']; text: typeof copy.en }) { return <section className={`flow flow-${tone}`}><p className="detail-label">{text.dialog.flow}</p><div className="flow-steps">{flow.map((step, index) => <div className="flow-step" key={step}><span>{String(index + 1).padStart(2, '0')}</span><b>{step}</b></div>)}</div></section> }
export default App

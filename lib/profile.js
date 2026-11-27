/**
 * Datos editables del portafolio.
 * - Foto: coloca el archivo en public/avatar.png
 * - Correo, celular, GitHub y LinkedIn: completa los campos de abajo
 * - Certificados: agrega objetos en `certificates`
 * - Repositorio: completa `repo` en cada proyecto cuando tengas la URL definitiva
 */

export const profile = {
  name: "Cristian Fitata",
  initials: "CF",
  role: "AI Agent Architect & Systems Automation Engineer",
  tagline:
    "Especialista en arquitectura de agentes conversacionales (RAG/LangGraph), automatización enterprise, integración de infraestructura cloud AWS y pipelines de telefonía IP.",
  availability: "Available for System Architecture Consultancy / Engineering roles",
  email: "cristianfitata@gmail.com",
  phone: "+57 321 490 7487",
  whatsapp: "https://wa.me/573214907487",
  github: "https://github.com/Fitata2021",
  linkedin: "https://www.linkedin.com/in/cristianfitatadev",
  avatar: "/avatar.png",
};

export const nav = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "especializacion", label: "Especialización" },
  { id: "experiencia", label: "Experiencia" },
  { id: "proyectos", label: "Proyectos" },
  { id: "certificaciones", label: "Formación y certificaciones" },
  { id: "contacto", label: "Contacto" },
];

export const about = [
  "Diseño sistemas distribuidos desde primeros principios: el límite de cada agente, el camino del dato y el punto en el que una persona sigue siendo responsable.",
  "Observabilidad, cumplimiento y costo en la nube entran en el diagrama inicial. Un pipeline RAG o un robot contra un terminal legado se juzga por latencia, tokens, rastros de auditoría y lo que cuesta dejarlo encendido.",
];

export const skillGroups = [
  {
    title: "AI & Core Automation",
    items: [
      "Python",
      "LangChain",
      "LangGraph",
      "RAG Systems",
      "Vector DBs (Qdrant)",
      "Embeddings",
      "AWS Bedrock (Claude, Cohere)",
      "Tiktoken",
      "UiPath (RPA)",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS EC2",
      "AWS Lambda",
      "CloudWatch",
      "CloudTrail",
      "IAM",
      "AWS CLI",
      "Docker",
      "CI/CD",
      "Enterprise Deployment Pipelines",
    ],
  },
  {
    title: "Telephony & Networks",
    items: [
      "Asterisk PBX",
      "RTP",
      "Real-Time Voice Agents",
      "WebChat Launchers",
    ],
  },
  {
    title: "Governance & Standards",
    items: ["ISO/IEC 27001:2022 Annex A", "AICPA SOC 2 Compliance Mapping"],
  },
];

export const experience = [
  {
    role: "Senior AI Agent & Automation Engineer",
    company: "ITS Solutions",
    period: "Actual",
    current: true,
    points: [
      "Diseño y despliegue de arquitectura modular para agentes de IA conversacionales y pipelines RAG avanzados usando Python, LangGraph y LangChain.",
      "Implementación e integración de modelos de lenguaje en AWS Bedrock y vectorización con Qdrant.",
      "Orquestación de flujos de automatización complejos integrando emuladores de terminal de sistemas legados (AS400) con RPA (UiPath) y motores de IA.",
      "Configuración y hardening de infraestructura Cloud en AWS bajo estándares estrictos de auditoría y compliance (SOC 2, ISO 27001).",
    ],
  },
];

export const projects = [
  {
    title: "Enterprise Conversational AI & RAG Pipeline Architecture",
    description:
      "Agente conversacional modular con recuperación semántica, monitoreo de costos por tokens en tiempo real e integración con plataformas enterprise.",
    stack: ["Python", "LangGraph", "Qdrant", "AWS Bedrock", "Tiktoken"],
    repo: "https://github.com/Fitata2021/realismo-magico-project",
  },
  {
    title: "AS400 Legacy Terminal RPA & AI Integration Workflow",
    description:
      "Solución de automatización end-to-end que conecta emuladores relacionales AS400 con agentes inteligentes y bots de RPA para procesamiento operativo.",
    stack: ["UiPath", "Python", "AS400 API", "AWS"],
    repo: "https://github.com/Fitata2021/realismo-magico-project",
  },
  {
    title: "Hybrid IP Telephony & Real-Time AI Voice Streaming",
    description:
      "Integración de flujos RTP de telefonía Asterisk con servicios conversacionales de latencia ultrabaja.",
    stack: ["Asterisk", "RTP Protocol", "Python", "Cloud Voice Gateway"],
    repo: "https://github.com/Fitata2021/realismo-magico-project",
  },
];

export const education = [
  {
    title: "Ingeniería de Software",
    school: "Politécnico Grancolombiano",
  },
  {
    title: "Tecnología en análisis y desarrollo de software",
    school: "Servicio Nacional de Aprendizaje",
  }
];

export const compliance = [
  {
    title: "ISO/IEC 27001:2022 Annex A",
    text: "Mapeo de controles de acceso, registro, cifrado y relación con proveedores sobre la plataforma de agentes y el despliegue en AWS.",
  },
  {
    title: "AICPA SOC 2",
    text: "Mapeo a criterios de seguridad y disponibilidad: IAM, CloudTrail, CloudWatch y el rastro de lo que el agente decidió.",
  },
];

export const certificates = [
  // { name: "AWS Certified Solutions Architect", image: "/certs/aws.png", href: "" },
];

export const certificateSlots = [
  "Certificación de arquitectura AWS",
  "Certificación cloud AWS",
  "Otro certificado",
];

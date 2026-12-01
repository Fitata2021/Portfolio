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
    "Ingeniero de Software especializado en el diseño y despliegue de agentes inteligentes, flujos orquestados (RAG, búsqueda híbrida y reranking con LangChain y LangGraph) y automatización enterprise, respaldado por desarrollo backend en Python/FastAPI y Java/Spring Boot, bases de datos MySQL, contenedores Docker e interfaces web modernas con React y Next.js.",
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
  "Combino el análisis y la ingeniería de software para resolver cuellos de botella reales. Antes de elegir un modelo o escribir código, converso con las áreas involucradas para ubicar los puntos críticos donde una solución de IA o automatización aporta valor medible, defino los límites del sistema y establezco dónde sigue siendo indispensable la intervención humana.",
  "La observabilidad, el cumplimiento, la trazabilidad y el costo en la nube forman parte del diseño inicial. Ya sea un agente conversacional en producción, un motor de búsqueda y matching de talento o un flujo de automatización conectado a sistemas existentes y legados (como AS/400 o RPA con UiPath), cada solución se evalúa por su latencia, consumo de tokens, rastro de auditoría y costo operativo.",
];

export const skillGroups = [
  {
    title: "AI & Core Automation",
    items: [
      "Python",
      "LangChain",
      "LangGraph",
      "RAG Systems & Hybrid Search / Reranking",
      "Vector DBs (Qdrant, FAISS, Pinecone)",
      "Embeddings & Tiktoken",
      "AWS Bedrock, OpenAI, Anthropic, Ollama",
      "LangSmith",
      "UiPath (RPA) & Legacy / AS/400 Automation",
    ],
  },
  {
    title: "Backend, Frontend & Databases",
    items: [
      "Python",
      "FastAPI",
      "Java & Spring Boot",
      "MySQL",
      "React & Next.js",
      "JavaScript & Node.js",
      "WebChat Launchers / Embedded Widgets",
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
    title: "Governance & Standards",
    items: ["ISO/IEC 27001:2022 Annex A", "AICPA SOC 2 Compliance Mapping"],
  },
];

export const experience = [
  {
    role: "Líder Técnico de Soluciones IA & Automatización",
    company: "ITS Solutions",
    period: "Actual",
    current: true,
    points: [
      "Descubrimiento con stakeholders y arquiImplementacióntectura de agentes: Levantamiento de requerimientos y análisis de procesos con áreas de negocio y operación para detectar puntos críticos donde aplicar IA, diseñando y desplegando soluciones como un agente comercial embebido vía webchat y un agente matcher inteligente de candidatos.",
      "Orquestación de agentes y RAG híbrido: Construcción de flujos conversacionales y motores de búsqueda/perfilamiento con Python, LangChain y LangGraph, combinando consultas sobre MySQL, recuperación semántica (Qdrant / FAISS) y reranking.",
      "Backend, modelos y observabilidad: Desarrollo de servicios con FastAPI (con base en APIs REST y Java/Spring Boot), integración con AWS Bedrock y OpenAI, y monitoreo/trazabilidad de ejecuciones mediante LangSmith",
      "Contenedores y despliegue en AWS: Empaquetamiento y operación de servicios con Docker y Docker Compose sobre AWS (incluyendo EC2), cuidando configuración, costos operativos y alineación con controles de auditoría y compliance (SOC 2, ISO/IEC 27001)",
      "Automatización de procesos y sistemas legados: Integración de flujos automatizados conectando motores de IA y RPA (UiPath) con sistemas existentes y emuladores de terminal de sistemas legados (AS/400).",
    ],
  },
];

export const projects = [
  {
    title: "Enterprise Conversational AI & RAG Pipeline Architecture",
    description:
      "Agente conversacional en producción embebido vía webchat, con orquestación modular, recuperación semántica, monitoreo de costos por tokens y trazabilidad de ejecuciones.",
    stack: ["Python", "LangGraph", "Qdrant", "AWS Bedrock", "Tiktoken", "LangChain", "LangSmith"],
    repo: "https://github.com/Fitata2021/realismo-magico-project",
  },
  {
    title: "Intelligent Candidate Matching & Hybrid Search Engine",
    description:
      "Motor de búsqueda y perfilamiento inteligente de candidatos que combina consultas relacionales, recuperación semántica y reranking para agilizar procesos de selección.",
    stack: ["Python", "FastAPI", "LangGraph", "MySQL", "Qdrant", "FAISS", "AWS Bedrock"],
    repo: "https://github.com/Fitata2021/realismo-magico-project",
  },
  {
    title: "IPERC Risk Matrix Generator",
    description:
      "Sistema agéntico para automatizar la generación de matrices IPERC de seguridad industrial mediante consulta normativa, razonamiento asistido por IA y exportación a Excel.",
    stack: ["Python", "FastAPI", "LangChain", "AWS Bedrock", "Claude", "Docker", "Excel"],
    repo: "https://github.com/Fitata2021/realismo-magico-project",
  },
];

export const education = [
  {
    title: "Ingeniería de Software",
    school: "Institución Universitaria Politécnico Grancolombiano",
  },
  {
    title: "Tecnología en Análisis y Desarrollo de Software",
    school: "Servicio Nacional de Aprendizaje",
  },
];

export const compliance = [
  {
    title: "Diplomado en Fundamentos, Técnicas y Aplicaciones de la Inteligencia Artificial",
    text: "Institución Universitaria Politécnico Grancolombiano.",
  }
];

export const certificates = [
  // { name: "AWS Certified Solutions Architect", image: "/certs/aws.png", href: "" },
  {
    name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    image: "/certs/azure.svg",
    href: "https://learn.microsoft.com/en-us/users/cristiandanielfitatagarcia-0756/credentials/9157ced9eff696b8",
  },
  {
    name: "Alura Certified: Oracle Next Education F2 T5 Back-end",
    image: "/certs/alura.jpeg",
    href: "https://app.aluracursos.com/user/cristianfitata/program/6/certificate",
  },
  {
    name: "Alura Certified: Business Agility G5 - ONE",
    image: "/certs/alura.jpeg",
    href: "https://app.aluracursos.com/degree/certificate/18dabea4-89ae-43f5-bc04-11e78978cd4d",
  },
  {
    name: "Academlo Academy Certified: Full Stack Web Development",
    image: "/certs/academlo.jpeg",
    href: "https://verified.sertifier.com/en/verify/36498048553344/",
  },
];

export const certificateSlots = [
  "Certificación de arquitectura AWS",
  "Certificación cloud AWS",
  "Otro certificado",
];

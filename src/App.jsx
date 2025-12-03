import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Instagram } from 'lucide-react'
import { useState, useEffect } from 'react'

// ============================================
// DATOS PERSONALIZABLES - EDITA AQUÍ
// ============================================

// TODO: Cambia esta URL por la ruta de tu foto de perfil
const PROFILE_IMAGE = '/211A1948-168B-414B-B05D-7F598652128C_1_105_c.jpeg' // O usa una URL externa como 'https://example.com/photo.jpg'

// TODO: Cambia estos datos por los tuyos
const PERSONAL_INFO = {
  name: 'David',
  title: 'Customer Service Specialist | Aspiring Support Analyst',
  description: 'Apasionado por brindar soluciones excepcionales y crear experiencias positivas para los clientes. Buscando oportunidades en una Startup',
  about: 'Me encanta hacer preguntas a cada rato, por fuera del trabajo hago deporte, me creo emprendedor, intento mantener un "balance" mientras me digo que por estar joven más tengo que chambear. Dentro del trabajo soy un profesional especializado en atención al cliente con experiencia en resolución de problemas, comunicación efectiva y gestión de relaciones con clientes.', 
  
  objective: 'Mi objetivo es poder ser parte de Truora como Support Analyst, donde pueda combinar mis habilidades de servicio al cliente con análisis técnico para resolver problemas complejos, mejorar la satisfacción del cliente y poder ir a los offsites de Truora. Si me quieren conocer, pueden hacerlo haciendome parte del equipo... y pues en la entrevista tambien claro :D. La foto es un gancho a ver si al menos paso a la entrevista.'
}

// TODO: Cambia estos enlaces por tus redes sociales
const SOCIAL_LINKS = {
  github: 'https://github.com/DRamirezGonzalez/Python-Prep',
  linkedin: 'https://www.linkedin.com/in/ramirezdav/',
  email: 'mailto:d.ramirezgon19@gmail.com',
  instagram: 'https://www.instagram.com/parlandoando_/?hl=es',
}

// TODO: Edita este array para modificar tu experiencia laboral
// Solo cambia el texto, no necesitas tocar el HTML más abajo
const experienceData = [
  {
    id: 1,
    title: 'Especialista en Servicio al Cliente',
    company: 'Íkualo Wallet - Fintech para Inmigrantes',
    period: '10/2025 - Presente',
    description: 'Revisión de procesos KYC (Know Your Customer) para asegurar precisión y completitud en los datos de identificación. Brindar soporte técnico a clientes y guiarlos hacia soluciones rápidas y efectivas. Documentar y escalar problemas de cuentas a equipos internos. Realizar seguimientos proactivos y comunicar actualizaciones de la plataforma.',
    technologies: ['KYC', 'Customer Support', 'Fintech', 'Account Management'],
  },
  {
    id: 2,
    title: 'Co-Founder y Product Owner',
    company: 'Runity',
    period: '09/2024 - Presente',
    description: 'Plataforma digital enfocada en corredores. Definí la visión del producto y construí el marco técnico inicial. Diseñé y prioricé funcionalidades desde cero mediante entrevistas con clientes para asegurar escalabilidad. Impulsé un enfoque AI-Native que aceleró el tiempo de comercialización. Gestioné relaciones con prospectos y socios estratégicos para el crecimiento del negocio.',
    technologies: ['Product Management', 'AI-Native', 'Product Design', 'Business Development'],
  },
  {
    id: 3,
    title: 'Representante de Servicio al Cliente Trilingüe',
    company: 'Callzilla - Life Fitness (Alemania, Austria, Suiza)',
    period: '10/2023 - 10/2025',
    description: 'Atención al cliente trilingüe para Life Fitness en Alemania, Austria y Suiza. Logré un CSAT del 85% y resolví más de 4,500 solicitudes en un año (promedio de 100 por semana). Preparé cotizaciones utilizando Exact y coordiné con departamentos de logística, facturación y ventas. Entrené e integré a ocho nuevos miembros del equipo con capacitación de 2 semanas. Cumplí consistentemente con todos los KPI establecidos.',
    technologies: ['Zendesk', 'Jira', 'Exact', 'Microsoft Office', 'CRM', 'Trilingüe (ES/DE/EN)'],
  },
  {
    id: 4,
    title: 'Asistente Educativo',
    company: 'Jardín de Infancia "Familienzentrum Kita Kunterbunt" - Warendorf, Alemania',
    period: '09/2022 - 08/2023',
    description: 'Trabajo Voluntario en Alemania. Asistí a educadores en el cuidado y actividades de niños. Supervisé actividades de desarrollo físico, intelectual y social. Gestioné tareas administrativas y coordiné logística para excursiones y eventos educativos. Mejoré habilidades de comunicación y resolución de problemas en alemán.',
    technologies: ['Educación Infantil', 'Gestión Administrativa', 'Alemán', 'Coordinación de Eventos'],
  },
]

// TODO: Cambia este ID por el ID de tu video de YouTube
// El ID es la parte después de "watch?v=" en la URL de YouTube
// Ejemplo: https://www.youtube.com/watch?v=dQw4w9WgXcQ -> ID: dQw4w9WgXcQ
const YOUTUBE_VIDEO_ID = 'JfB3LZ1XFak' 

// ============================================
// COMPONENTES
// ============================================

const SocialButton = ({ icon: Icon, href, label, delay = 0 }) => {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="glass p-4 rounded-full hover:glass-strong transition-all duration-300 group"
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      aria-label={label}
    >
      <Icon className="w-6 h-6 text-white group-hover:text-cyan-300 transition-colors" />
    </motion.a>
  )
}

const ExperienceCard = ({ experience, index }) => {
  return (
    <motion.div
      className="glass rounded-2xl p-6 mb-6 hover:glass-strong transition-all duration-300"
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
        <div>
          <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
            {experience.title}
          </h3>
          <p className="text-lg text-cyan-300 font-semibold">{experience.company}</p>
        </div>
        <span className="text-sm text-gray-300 mt-2 md:mt-0 md:ml-4 whitespace-nowrap">
          {experience.period}
        </span>
      </div>
      <p className="text-gray-300 mb-4 leading-relaxed">{experience.description}</p>
      <div className="flex flex-wrap gap-2">
        {experience.technologies.map((tech, idx) => (
          <span
            key={idx}
            className="px-3 py-1 rounded-full text-sm glass-strong text-cyan-200 border border-cyan-400/30"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

function App() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 md:px-8 overflow-hidden">
        {/* Background gradient animation */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-cyan-900/50 to-blue-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.3),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.3),transparent_50%)]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center pt-16 md:pt-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <motion.div
              className="relative inline-block mb-6"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-blue-500 blur-2xl opacity-50 animate-pulse" />
              <img
                src={PROFILE_IMAGE}
                alt={`${PERSONAL_INFO.name} profile`}
                className="relative w-48 h-48 md:w-64 md:h-64 rounded-full object-cover object-center object-[center_30%] border-4 border-white/20 shadow-2xl neon-glow"
                style={{ objectPosition: 'center 30%' }}
                onError={(e) => {
                  // Si la imagen no carga, muestra un placeholder
                  e.target.src = `https://ui-avatars.com/api/?name=${PERSONAL_INFO.name}&size=256&background=8b5cf6&color=fff&bold=true`
                }}
              />
            </motion.div>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-400">
              Hola, soy {PERSONAL_INFO.name} <span className="text-3xl md:text-5xl">(aka Mostacho Ramirez)</span>
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-4 font-semibold"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {PERSONAL_INFO.title}
          </motion.p>

          <motion.p
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {PERSONAL_INFO.description}
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <SocialButton icon={Github} href={SOCIAL_LINKS.github} label="GitHub" delay={0.9} />
            <SocialButton icon={Linkedin} href={SOCIAL_LINKS.linkedin} label="LinkedIn" delay={1.0} />
            <SocialButton icon={Mail} href={SOCIAL_LINKS.email} label="Email" delay={1.1} />
            <SocialButton icon={Instagram} href={SOCIAL_LINKS.instagram} label="Instagram" delay={1.2} />
          </motion.div>

          <motion.div
            className="mt-16 mb-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
          >
            <motion.a
              href="#about"
              className="inline-block px-8 py-4 rounded-full glass-strong text-lg font-semibold hover:scale-105 transition-transform relative z-10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Conoce más sobre mí
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-0"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      {/* Sobre Mí Section */}
      <section id="about" className="py-20 px-4 md:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Sobre Mí
            </span>
          </motion.h2>
          <motion.div
            className="glass rounded-3xl p-8 md:p-12 text-lg md:text-xl text-gray-300 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>{PERSONAL_INFO.about}</p>
          </motion.div>
        </div>
      </section>

      {/* Objetivo Section */}
      <section id="objective" className="py-20 px-4 md:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Mi Objetivo
            </span>
          </motion.h2>
          <motion.div
            className="glass rounded-3xl p-8 md:p-12 text-lg md:text-xl text-gray-300 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>{PERSONAL_INFO.objective}</p>
          </motion.div>
        </div>
      </section>

      {/* Experiencia Section */}
      <section id="experience" className="py-20 px-4 md:px-8 relative">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Experiencia Laboral
            </span>
          </motion.h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 via-purple-500 to-blue-500 opacity-30" />

            <div className="space-y-8">
              {experienceData.map((experience, index) => (
                <div key={experience.id} className="relative">
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute left-6 top-6 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 border-4 border-gray-900 z-10" />
                  <div className="md:ml-16">
                    <ExperienceCard experience={experience} index={index} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section id="video" className="py-20 px-4 md:px-8 relative">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Video
            </span>
          </motion.h2>
          <motion.div
            className="glass-strong rounded-3xl p-4 md:p-8 neon-border overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-full pb-[56.25%] h-0 overflow-hidden rounded-2xl">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 md:px-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <motion.p
            className="text-gray-400 mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Todos los derechos reservados.
          </motion.p>
          <motion.div
            className="flex justify-center gap-6 flex-wrap"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
              GitHub
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
              LinkedIn
            </a>
            <a href={SOCIAL_LINKS.email} className="text-gray-400 hover:text-cyan-400 transition-colors">
              Email
            </a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
              Instagram
            </a>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}

export default App


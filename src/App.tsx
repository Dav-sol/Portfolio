import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Terminal, 
  Layers,
  ChevronRight,
  X,
  CheckCircle2,
  AlertCircle,
  Layout,
  Code2,
  ExternalLink,
  Mail
} from 'lucide-react';
import { Project } from './types';
import projectsData from './data/projects.json';

const techStack = [
  "Python", "Flask", "Pandas", "Java", "SQL", "Angular", "K-Means", "Scikit-learn"
];

function ProjectDetailsModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-bg/95 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="bg-surface border border-border w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <div className="relative h-48 sm:h-64 shrink-0">
          <img 
            src={project.image} 
            alt={project.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-bg/50 backdrop-blur-md hover:bg-white/10 rounded-full transition-all active:scale-95 cursor-pointer z-10"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          
          <div className="absolute bottom-6 left-8 space-y-2">
            <div className="flex gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="font-mono text-[9px] uppercase tracking-wider text-accent bg-accent/10 border border-accent/20 px-2 py-0.5 rounded backdrop-blur-md">
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white">{project.name}</h2>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
          <div className="space-y-3">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-text-dim font-bold">Contexto</h3>
            <p className="text-sm text-text-dim leading-relaxed">{project.details.context}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-[10px] uppercase tracking-[0.2em] text-text-dim font-bold flex items-center gap-2">
                  <Layout className="w-3.5 h-3.5" /> Funcionalidades
                </h3>
                <ul className="space-y-3">
                  {project.details.features.map((feature, i) => (
                    <li key={i} className="text-xs text-text-dim leading-relaxed flex gap-3">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_var(--color-accent)]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-[10px] uppercase tracking-[0.2em] text-text-dim font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Resultados
                </h3>
               <div className="space-y-3">
                  {Object.entries(project.details.metrics).map(([key, value]) => (
                    <div key={key} className="bg-white/5 border border-border p-3 rounded-xl">
                      <p className="text-[9px] uppercase tracking-widest text-text-dim mb-1">{key}</p>
                      <p className="text-sm font-bold text-accent">{value}</p>
                    </div>
                  ))}
               </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-[10px] uppercase tracking-[0.2em] text-text-dim font-bold flex items-center gap-2">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500" /> Desafíos
                </h3>
                <ul className="space-y-3">
                  {project.details.challenges.map((challenge, i) => (
                    <li key={i} className="text-xs text-text-dim leading-relaxed flex gap-3 italic">
                      <div className="mt-1.5 w-1 h-1 rounded-full bg-amber-500/50 shrink-0" />
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-[10px] uppercase tracking-[0.2em] text-text-dim font-bold">Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.details.technologies.map(tech => (
                    <div key={tech.name} className="flex items-center gap-2 bg-white/5 border border-border px-3 py-1.5 rounded-full">
                      <Code2 className="w-3 h-3 text-accent" />
                      <span className="text-[10px] font-medium">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-white/5 border-t border-border flex items-center justify-between">
          <div className="flex gap-4">
            {project.links.github && (
              <a href={project.links.github} target="_blank" className="text-text-dim hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            )}
            {(project.links.demo || project.links.live) && (
              <a href={project.links.demo || project.links.live || '#'} target="_blank" className="text-text-dim hover:text-white transition-colors">
                <ExternalLink className="w-5 h-5" />
              </a>
            )}
          </div>
          <button 
            onClick={onClose}
            className="bg-accent text-white px-8 py-2 rounded-xl text-sm font-bold hover:bg-accent/80 transition-colors shadow-lg active:scale-95 cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [projects] = useState<Project[]>(projectsData);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-bg text-text-main selection:bg-accent/30 selection:text-white">
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailsModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 h-16 border-b border-border bg-bg/80 backdrop-blur-md z-50 flex items-center justify-between px-8">
        <div className="flex items-center gap-2">
          <Terminal className="text-accent w-5 h-5" />
          <span className="font-mono font-bold text-lg tracking-tighter text-accent">David.dev</span>
        </div>
        <nav className="hidden md:flex gap-8">
          {['Proyectos', 'Trayectoria', 'Stack', 'Contacto'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-[0.85rem] text-text-dim hover:text-white uppercase tracking-widest transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a 
            href="https://github.com/Dav-sol" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-surface border border-border px-4 py-1.5 rounded-full text-xs font-medium hover:border-accent transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Github className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </header>

      <div className="pt-16 grid grid-cols-1 lg:grid-cols-[280px_1fr] min-h-screen">
        {/* Sidebar - Profile Info */}
        <aside className="border-r border-border p-8 lg:sticky lg:top-16 lg:h-[calc(100vh-64px)] overflow-y-auto flex flex-col gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-[10px] text-text-dim uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500 shadow-[0_0_8px_#00D1FF]"></span>
              </span>
              Disponible para proyectos
            </div>
            
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold tracking-tight">David Solano</h1>
              <span className="inline-block font-mono text-[0.7rem] bg-accent-soft text-accent px-2 py-0.5 rounded border border-accent/20">
                Data & IA Focused Developer
              </span>
            </div>

            <div className="flex gap-4 pt-2">
              <a href="https://github.com/Dav-sol" target="_blank" rel="noopener noreferrer" className="text-text-dim hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>

            <p className="text-sm leading-relaxed text-text-dim">
              Desarrollador en formación con enfoque en desarrollo web, análisis de datos e inteligencia artificial aplicada.
              Especializado en transformar información compleja en aplicaciones escalables.
            </p>
          </motion.div>

          <div className="space-y-4">
            <h3 className="text-[0.7rem] uppercase tracking-[0.2em] text-text-dim font-bold">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {techStack.map((skill, idx) => (
                <motion.span 
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="text-[10px] border border-border px-3 py-1 rounded-full bg-surface hover:border-accent/40 transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-8">
            <div className="p-4 bg-white/5 rounded-xl border border-dashed border-border text-center space-y-2 group">
              <p className="text-xs text-text-dim group-hover:text-text-main transition-colors">¿Interesado en colaborar?</p>
              <a 
                href="mailto:darlinex155@gmail.com" 
                className="text-sm font-semibold text-accent hover:underline flex items-center justify-center gap-2"
              >
                david@solano.dev
                <ChevronRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </aside>

        {/* Main Content - Projects Grid */}
        <main className="p-8 lg:p-12 bg-gradient-to-br from-bg to-[#0F0F12] overflow-y-auto">
          <div className="flex items-center justify-between mb-12">
            <div className="space-y-1">
              <h2 className="text-xl font-bold tracking-tight">Proyectos Destacados</h2>
              <p className="text-xs text-text-dim font-mono opacity-60">database: projects.json</p>
            </div>
            <div className="flex gap-2">
              <div className="w-32 h-1 bg-border rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-accent"
                  initial={{ width: 0 }}
                  animate={{ width: "40%" }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                onClick={() => setSelectedProject(project)}
                className="group relative bg-surface border border-border rounded-3xl overflow-hidden flex flex-col hover:border-accent transition-all duration-300 hover:shadow-[0_0_30px_rgba(62,128,255,0.05)] cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />
                  <div className="absolute top-4 left-4 bg-bg/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-accent border border-accent/20">
                    {project.category}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex gap-3 mb-4">
                      {project.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="font-mono text-[9px] uppercase tracking-wider text-text-dim group-hover:text-accent transition-colors">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-lg font-bold mb-3 flex items-center justify-between">
                      {project.name}
                      {hoveredProject === project.id && (
                        <motion.div layoutId="arrow" className="text-accent">
                          <ChevronRight className="w-4 h-4" />
                        </motion.div>
                      )}
                    </h3>
                    <p className="text-sm text-text-dim leading-relaxed line-clamp-2 group-hover:text-text-main transition-colors">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-6 mt-4 border-t border-border/50 flex items-center justify-between">
                    <span className="font-mono text-[9px] text-accent/50 group-hover:text-accent transition-colors">
                      {project.id}
                    </span>
                    <div className="flex items-center gap-2 text-xs font-bold text-text-main">
                      <span>Explorar</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact Section */}
          <section id="contacto" className="mt-24 pt-20 border-t border-border/50">
            <div className="max-w-4xl">
              <div className="space-y-4 mb-12">
                <div className="flex items-center gap-2 text-[10px] text-accent font-mono uppercase tracking-[0.2em]">
                  <Mail className="w-3 h-3" /> Get in touch
                </div>
                <h2 className="text-4xl font-extrabold tracking-tight">Hablemos de tu próximo proyecto</h2>
                <p className="text-text-dim max-w-2xl leading-relaxed">
                  ¿Tienes una idea innovadora o necesitas ayuda con el análisis de tus datos? 
                  Estoy abierto a colaboraciones y nuevas oportunidades.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                {/* Form Simulation */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const message = formData.get('message');
                    window.open(`https://wa.link/3168125266?text=Hola David, vengo de tu portafolio. ${message}`, '_blank');
                  }}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-text-dim font-bold">Mensaje</label>
                      <textarea 
                        name="message"
                        required
                        placeholder="Cuéntame sobre tu proyecto o consulta..."
                        className="w-full bg-surface border border-border rounded-2xl p-4 text-sm min-h-[150px] focus:border-accent outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-accent text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-accent/80 transition-all active:scale-95 cursor-pointer shadow-[0_0_20px_rgba(62,128,255,0.2)]"
                  >
                    Enviar vía WhatsApp
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Direct Links */}
                <div className="space-y-8 pt-4">
                  <div className="space-y-2">
                    <h3 className="text-xs uppercase tracking-widest text-text-dim font-bold">Contacto Directo</h3>
                    <a 
                      href="https://wa.link/3168125266" 
                      target="_blank"
                      className="flex items-center gap-4 p-4 rounded-2xl bg-surface border border-border hover:border-accent transition-all group"
                    >
                      <div className="p-3 bg-emerald-500/10 rounded-xl group-hover:bg-emerald-500/20 transition-colors">
                        <svg className="w-6 h-6 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.431 5.63 1.432h.006c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z\"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-bold">WhatsApp Directo</p>
                        <p className="text-xs text-text-dim">Respuesta rápida asegurada</p>
                      </div>
                    </a>

                    <a 
                      href="mailto:darlinex155@gmail.com" 
                      className="flex items-center gap-4 p-4 rounded-2xl bg-surface border border-border hover:border-accent transition-all group"
                    >
                      <div className="p-3 bg-accent/10 rounded-xl group-hover:bg-accent/20 transition-colors">
                        <Mail className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Correo Electrónico</p>
                        <p className="text-xs text-text-dim">david.solano15@hotmail.com</p>
                      </div>
                    </a>
                  </div>

                  <div className="p-6 bg-accent-soft border border-accent/20 rounded-2xl space-y-2">
                    <p className="text-xs font-bold text-accent uppercase tracking-widest">Horario de atención</p>
                    <p className="text-sm text-text-dim">Lunes a Viernes: 9:00 AM - 6:00 PM</p>
                    <p className="text-xs text-text-dim/60 italic">Zona horaria: UTC-5 (Bogotá/Lima/Quito)</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <footer className="mt-20 py-12 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Terminal className="text-accent/40 w-4 h-4" />
              <span className="font-mono text-[10px] text-text-dim tracking-tight">© 2026 David Solano — Built with React & AI</span>
            </div>
            <div className="flex gap-6">
               <a href="https://github.com/Dav-sol" target="_blank" className="text-text-dim hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

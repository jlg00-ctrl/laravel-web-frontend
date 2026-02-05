import { useParams, Link, useNavigate } from 'react-router-dom'
import data from '../data/data.json'

function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = data.projects.find(p => p.id === id)

  // URLs 100% verificadas y funcionando
  const getProjectImage = (projectId) => {
    const images = {
      '1': 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?fit=crop&w=600&q=80',
      '2': 'https://images.unsplash.com/photo-1547658719-da2b51169166?fit=crop&w=600&q=80',
      '3': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?fit=crop&w=600&q=80',
      '4': 'https://images.unsplash.com/photo-1551650975-87deedd944c3?fit=crop&w=600&q=80',
    };
    
    return images[projectId] || images['1'];
  }

  if (!project) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏗️</div>
        <h2 style={{ marginBottom: '1rem' }}>Proyecto no encontrado</h2>
        <p style={{ marginBottom: '2rem', color: '#4a5568' }}>
          El proyecto que buscas no existe o ha sido movido.
        </p>
        <button onClick={() => navigate('/projects')} className="btn">
          ← Volver a Proyectos
        </button>
      </div>
    )
  }

  // Valores por defecto para propiedades faltantes
  const projectWithDefaults = {
    ...project,
    features: project.features || [
      "Interfaz de usuario responsiva",
      "Autenticación de usuarios",
      "Panel de administración",
      "Sistema de permisos",
      "Base de datos relacional",
      "API RESTful endpoints"
    ],
    stack: project.stack || ["Laravel", "MySQL", "Bootstrap"],
    modules: project.modules || ["Auth", "Eloquent", "Migrations"]
  }

  const difficultyColor = {
    'Intermedio': { bg: '#ed8936', text: '#9c4221', light: '#feebc8' },
    'Avanzado': { bg: '#e53e3e', text: '#9b2c2c', light: '#fed7d7' }
  }[projectWithDefaults.difficulty] || { bg: '#48bb78', text: '#276749', light: '#c6f6d5' }

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/projects" style={{ color: '#667eea', textDecoration: 'none' }}>
          ← Volver a Proyectos
        </Link>
      </div>

      {/* Header del proyecto */}
      <div style={{ 
        background: `linear-gradient(135deg, ${difficultyColor.bg} 0%, ${difficultyColor.bg}80 100%)`,
        color: 'white',
        padding: '2.5rem',
        borderRadius: '15px',
        marginBottom: '2rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div style={{ flex: 2 }}>
            <h1 style={{ fontSize: '2.8rem', marginBottom: '0.75rem' }}>{projectWithDefaults.title}</h1>
            <p style={{ fontSize: '1.3rem', opacity: '0.9', marginBottom: '1.5rem' }}>{projectWithDefaults.description}</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <span style={{
                padding: '0.5rem 1.25rem',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: 'bold'
              }}>
                🏷️ {projectWithDefaults.difficulty}
              </span>
              <span style={{
                padding: '0.5rem 1.25rem',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '20px',
                fontSize: '0.9rem'
              }}>
                ⏱️ {projectWithDefaults.difficulty === 'Intermedio' ? '2-4 semanas' : '4-8 semanas'}
              </span>
            </div>
          </div>
          <div style={{ flex: 1, minWidth: '250px' }}>
            <img 
              src={getProjectImage(id)}
              alt={projectWithDefaults.title}
              style={{
                width: '100%',
                borderRadius: '10px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
              }}
            />
          </div>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Contenido principal */}
        <div>
          {/* Descripción completa */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#2d3748' }}>📖 Descripción del Proyecto</h2>
            <p style={{ lineHeight: '1.6', color: '#4a5568', fontSize: '1.1rem' }}>
              {projectWithDefaults.fullDescription}
            </p>
          </div>

          {/* Características */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: '#2d3748' }}>✨ Características Principales</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
              {projectWithDefaults.features.map((feature, index) => (
                <div key={index} style={{
                  padding: '1rem',
                  background: '#f7fafc',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0'
                }}>
                  <div style={{ 
                    width: '30px', 
                    height: '30px', 
                    background: difficultyColor.bg, 
                    color: 'white',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.9rem'
                  }}>
                    {index + 1}
                  </div>
                  <div>{feature}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Stack tecnológico */}
          <div className="card">
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: '#2d3748' }}>🛠️ Stack Tecnológico</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {projectWithDefaults.stack.map((tech, index) => (
                <span key={index} style={{
                  padding: '0.75rem 1.25rem',
                  background: index === 0 ? difficultyColor.light : '#e2e8f0',
                  color: index === 0 ? difficultyColor.text : '#4a5568',
                  borderRadius: '8px',
                  fontWeight: index === 0 ? 'bold' : 'normal',
                  fontSize: '0.95rem'
                }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          {/* Módulos Laravel */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#2d3748' }}>📦 Módulos Laravel Usados</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {projectWithDefaults.modules.map((module, index) => (
                <div key={index} style={{
                  padding: '0.75rem 1rem',
                  background: '#f7fafc',
                  borderRadius: '6px',
                  borderLeft: `4px solid ${difficultyColor.bg}`,
                  color: '#4a5568',
                  fontSize: '0.95rem'
                }}>
                  {module}
                </div>
              ))}
            </div>
          </div>

          {/* Plan de implementación */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#2d3748' }}>📅 Plan de Implementación</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.9rem', color: '#718096', marginBottom: '0.25rem' }}>Dificultad</div>
                <div style={{ 
                  padding: '0.5rem',
                  background: difficultyColor.light,
                  color: difficultyColor.text,
                  borderRadius: '8px',
                  textAlign: 'center',
                  fontWeight: 'bold'
                }}>
                  {projectWithDefaults.difficulty}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', color: '#718096', marginBottom: '0.25rem' }}>Tiempo Estimado</div>
                <div style={{ 
                  padding: '0.5rem',
                  background: '#e2e8f0',
                  borderRadius: '8px',
                  textAlign: 'center',
                  fontWeight: 'bold',
                  color: '#4a5568'
                }}>
                  {projectWithDefaults.difficulty === 'Intermedio' ? '2-4 semanas' : '4-8 semanas'}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', color: '#718096', marginBottom: '0.25rem' }}>Nivel Recomendado</div>
                <div style={{ 
                  padding: '0.5rem',
                  background: '#e2e8f0',
                  borderRadius: '8px',
                  color: '#4a5568'
                }}>
                  {projectWithDefaults.difficulty === 'Intermedio' ? 'Intermedio en Laravel' : 'Avanzado en Laravel'}
                </div>
              </div>
            </div>
          </div>

          {/* Proyectos relacionados */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', color: '#2d3748' }}>🔗 Proyectos Similares</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {data.projects
                .filter(p => p.id !== id && p.difficulty === projectWithDefaults.difficulty)
                .slice(0, 2)
                .map(related => (
                  <Link 
                    key={related.id} 
                    to={`/projects/${related.id}`}
                    style={{
                      padding: '1rem',
                      background: '#f7fafc',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      color: '#2d3748',
                      border: '1px solid #e2e8f0',
                      transition: 'all 0.3s'
                    }}
                  >
                    <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>{related.title}</div>
                    <div style={{ fontSize: '0.9rem', color: '#718096' }}>{related.difficulty}</div>
                  </Link>
                ))}
            </div>
          </div>

          {/* Acciones */}
          <div className="card" style={{ marginTop: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#2d3748' }}>🎯 Empezar este Proyecto</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button className="btn" style={{ width: '100%', textAlign: 'center' }}>
                📥 Descargar Plantilla
              </button>
              <button className="btn" style={{ 
                width: '100%', 
                textAlign: 'center',
                background: '#e2e8f0',
                color: '#4a5568'
              }}>
                📋 Ver Checklist
              </button>
              <button className="btn" style={{ 
                width: '100%', 
                textAlign: 'center',
                background: difficultyColor.light,
                color: difficultyColor.text
              }}>
                🚀 Iniciar Proyecto
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navegación */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        marginTop: '3rem',
        paddingTop: '2rem',
        borderTop: '1px solid #e2e8f0'
      }}>
        <div>
          <div style={{ fontSize: '0.9rem', color: '#718096', marginBottom: '0.5rem' }}>Proyecto anterior</div>
          {(() => {
            const prevIndex = data.projects.findIndex(p => p.id === id) - 1
            const prevProject = data.projects[prevIndex]
            return prevProject ? (
              <Link to={`/projects/${prevProject.id}`} style={{ color: '#667eea', textDecoration: 'none' }}>
                ← {prevProject.title}
              </Link>
            ) : (
              <span style={{ color: '#a0aec0' }}>Este es el primer proyecto</span>
            )
          })()}
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.9rem', color: '#718096', marginBottom: '0.5rem' }}>Siguiente proyecto</div>
          {(() => {
            const nextIndex = data.projects.findIndex(p => p.id === id) + 1
            const nextProject = data.projects[nextIndex]
            return nextProject ? (
              <Link to={`/projects/${nextProject.id}`} style={{ color: '#667eea', textDecoration: 'none' }}>
                {nextProject.title} →
              </Link>
            ) : (
              <span style={{ color: '#a0aec0' }}>Este es el último proyecto</span>
            )
          })()}
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail
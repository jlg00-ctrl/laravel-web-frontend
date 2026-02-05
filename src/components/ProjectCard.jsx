import { Link } from 'react-router-dom'

function ProjectCard({ project }) {
  // Colores según dificultad
  const getDifficultyStyle = (difficulty) => {
    switch(difficulty) {
      case 'Intermedio': return { bg: '#ed8936', color: 'white' }
      case 'Avanzado': return { bg: '#e53e3e', color: 'white' }
      default: return { bg: '#48bb78', color: 'white' }
    }
  }

  const style = getDifficultyStyle(project.difficulty)

  return (
    <div className="card" style={{ 
      borderLeft: `4px solid ${style.bg}`,
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header con título y badge de dificultad */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#2d3748', flex: 1 }}>
          {project.title}
        </h3>
        <span style={{
          padding: '0.25rem 0.75rem',
          borderRadius: '20px',
          fontSize: '0.8rem',
          fontWeight: 'bold',
          background: style.bg,
          color: style.color
        }}>
          {project.difficulty}
        </span>
      </div>
      
      {/* Descripción */}
      <p style={{ color: '#4a5568', marginBottom: '1.5rem', lineHeight: '1.5', flex: 1 }}>
        {project.description}
      </p>
      
      {/* Módulos Laravel */}
      {project.modules && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.9rem', color: '#718096', marginBottom: '0.5rem' }}>Módulos:</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {project.modules.slice(0, 3).map((module, idx) => (
              <span key={idx} style={{
                padding: '0.25rem 0.75rem',
                background: '#e2e8f0',
                color: '#4a5568',
                borderRadius: '20px',
                fontSize: '0.8rem'
              }}>
                {module}
              </span>
            ))}
            {project.modules.length > 3 && (
              <span style={{
                padding: '0.25rem 0.75rem',
                background: '#e2e8f0',
                color: '#4a5568',
                borderRadius: '20px',
                fontSize: '0.8rem'
              }}>
                +{project.modules.length - 3} más
              </span>
            )}
          </div>
        </div>
      )}
      
      {/* Stack tecnológico */}
      {project.stack && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.9rem', color: '#718096', marginBottom: '0.5rem' }}>Stack:</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {project.stack.slice(0, 3).map((tech, idx) => (
              <span key={idx} style={{
                padding: '0.25rem 0.75rem',
                background: idx === 0 ? style.bg : '#e2e8f0',
                color: idx === 0 ? 'white' : '#4a5568',
                borderRadius: '20px',
                fontSize: '0.8rem'
              }}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {/* Botón para ver detalles */}
      <div style={{ marginTop: 'auto' }}>
        <Link to={`/projects/${project.id}`} className="btn" style={{ 
          width: '100%',
          textAlign: 'center',
          padding: '0.75rem 1.5rem',
          background: style.bg,
          color: 'white'
        }}>
          Ver Detalles →
        </Link>
      </div>
    </div>
  )
}

export default ProjectCard
import { useState, useEffect } from 'react'
import ProjectCard from '../components/ProjectCard'
import data from '../data/data.json'

function Projects() {
  const [projects, setProjects] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    setProjects(data.projects || [])
  }, [])

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => 
        project.difficulty && 
        project.difficulty.toLowerCase() === filter.toLowerCase()
      )

  return (
    <div>
      {/* Header de proyectos */}
      <div style={{ 
        background: 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)',
        color: 'white',
        padding: '3rem 2rem',
        borderRadius: '15px',
        marginBottom: '3rem',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>💼 Proyectos Tipo Laravel</h1>
        <p style={{ fontSize: '1.2rem', opacity: '0.9', maxWidth: '800px', margin: '0 auto 2rem' }}>
          {projects.length} proyectos realistas que demuestran competencia técnica con Laravel.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setFilter('all')} 
            className="btn"
            style={{ 
              background: filter === 'all' ? 'white' : 'rgba(255,255,255,0.2)', 
              color: filter === 'all' ? '#ed8936' : 'white' 
            }}
          >
            Todos ({projects.length})
          </button>
          <button 
            onClick={() => setFilter('intermedio')} 
            className="btn"
            style={{ 
              background: filter === 'intermedio' ? 'white' : 'rgba(255,255,255,0.2)', 
              color: filter === 'intermedio' ? '#ed8936' : 'white' 
            }}
          >
            Intermedio
          </button>
          <button 
            onClick={() => setFilter('avanzado')} 
            className="btn"
            style={{ 
              background: filter === 'avanzado' ? 'white' : 'rgba(255,255,255,0.2)', 
              color: filter === 'avanzado' ? '#ed8936' : 'white' 
            }}
          >
            Avanzado
          </button>
        </div>
      </div>

      {/* Grid de proyectos */}
      {filteredProjects.length > 0 ? (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏗️</div>
          <h3 style={{ marginBottom: '1rem', color: '#2d3748' }}>No hay proyectos</h3>
          <p style={{ color: '#4a5568', marginBottom: '2rem' }}>
            No se encontraron proyectos con los filtros seleccionados.
          </p>
          <button 
            onClick={() => setFilter('all')} 
            className="btn"
          >
            Mostrar Todos los Proyectos
          </button>
        </div>
      )}

      {/* Información adicional */}
      <div className="grid" style={{ marginTop: '3rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
          <h4>¿Cómo usar estos proyectos?</h4>
          <p>Implementa cada proyecto paso a paso para construir tu portafolio y ganar experiencia real.</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
          <h4>Para tu CV</h4>
          <p>Añade estos proyectos completados a tu currículum para demostrar habilidades prácticas.</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
          <h4>Next Steps</h4>
          <p>Una vez completes estos proyectos, estarás listo para proyectos reales de clientes.</p>
        </div>
      </div>
    </div>
  )
}

export default Projects
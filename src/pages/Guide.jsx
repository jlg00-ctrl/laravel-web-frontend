import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import data from '../data/data.json'

function Guide() {
  const [topics, setTopics] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    setTopics(data.guide)
  }, [])

  const filteredTopics = filter === 'all' 
    ? topics 
    : topics.filter(topic => topic.difficulty.toLowerCase() === filter)

  return (
    <div>
      {/* Header de la guía */}
      <div style={{ 
        background: 'linear-gradient(135deg, #4299e1 0%, #3182ce 100%)',
        color: 'white',
        padding: '3rem 2rem',
        borderRadius: '15px',
        marginBottom: '3rem',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>📚 Guía Completa de Laravel</h1>
        <p style={{ fontSize: '1.2rem', opacity: '0.9', maxWidth: '800px', margin: '0 auto 2rem' }}>
          8 temas esenciales que cubren desde los fundamentos hasta conceptos avanzados. 
          Aprende paso a paso el framework PHP más popular.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setFilter('all')} 
            className="btn"
            style={{ background: filter === 'all' ? 'white' : 'rgba(255,255,255,0.2)', color: filter === 'all' ? '#4299e1' : 'white' }}
          >
            Todos ({topics.length})
          </button>
          <button 
            onClick={() => setFilter('principiante')} 
            className="btn"
            style={{ background: filter === 'principiante' ? 'white' : 'rgba(255,255,255,0.2)', color: filter === 'principiante' ? '#4299e1' : 'white' }}
          >
            Principiante
          </button>
          <button 
            onClick={() => setFilter('intermedio')} 
            className="btn"
            style={{ background: filter === 'intermedio' ? 'white' : 'rgba(255,255,255,0.2)', color: filter === 'intermedio' ? '#4299e1' : 'white' }}
          >
            Intermedio
          </button>
          <button 
            onClick={() => setFilter('avanzado')} 
            className="btn"
            style={{ background: filter === 'avanzado' ? 'white' : 'rgba(255,255,255,0.2)', color: filter === 'avanzado' ? '#4299e1' : 'white' }}
          >
            Avanzado
          </button>
        </div>
      </div>

      {/* Estadísticas */}
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '1rem', marginBottom: '3rem' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#667eea' }}>8</div>
          <div style={{ color: '#4a5568' }}>Temas</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#48bb78' }}>4</div>
          <div style={{ color: '#4a5568' }}>Principiante</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#ed8936' }}>3</div>
          <div style={{ color: '#4a5568' }}>Intermedio</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#e53e3e' }}>1</div>
          <div style={{ color: '#4a5568' }}>Avanzado</div>
        </div>
      </div>

      {/* Grid de temas */}
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
        {filteredTopics.map(topic => (
          <div key={topic.id} className="card" style={{ 
            borderLeft: `4px solid ${
              topic.difficulty === 'Principiante' ? '#48bb78' : 
              topic.difficulty === 'Intermedio' ? '#ed8936' : 
              '#e53e3e'
            }`,
            position: 'relative'
          }}>
            <div style={{ 
              position: 'absolute', 
              top: '1rem', 
              right: '1rem',
              padding: '0.25rem 0.75rem',
              background: topic.difficulty === 'Principiante' ? '#48bb78' : 
                         topic.difficulty === 'Intermedio' ? '#ed8936' : 
                         '#e53e3e',
              color: 'white',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}>
              {topic.difficulty}
            </div>
            
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#2d3748' }}>{topic.title}</h3>
            <p style={{ color: '#4a5568', marginBottom: '1.5rem', lineHeight: '1.5' }}>{topic.description}</p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Link to={`/guide/${topic.id}`} className="btn" style={{ padding: '0.75rem 1.5rem' }}>
                Ver Tema →
              </Link>
              <span style={{ color: '#a0aec0', fontSize: '0.9rem' }}>
                ID: {topic.id}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Progreso de aprendizaje */}
      <div className="card" style={{ marginTop: '3rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', textAlign: 'center' }}>📈 Tu Progreso de Aprendizaje</h2>
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span>Progreso General</span>
            <span>25%</span>
          </div>
          <div style={{ 
            width: '100%', 
            height: '10px', 
            background: '#e2e8f0', 
            borderRadius: '5px',
            overflow: 'hidden'
          }}>
            <div style={{ 
              width: '25%', 
              height: '100%', 
              background: 'linear-gradient(90deg, #667eea, #764ba2)',
              borderRadius: '5px'
            }}></div>
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#4a5568', marginBottom: '1rem' }}>
            Has completado 2 de 8 temas. ¡Sigue así!
          </p>
          <button className="btn" style={{ background: '#48bb78' }}>
            🏆 Marcar como Completados
          </button>
        </div>
      </div>
    </div>
  )
}

export default Guide
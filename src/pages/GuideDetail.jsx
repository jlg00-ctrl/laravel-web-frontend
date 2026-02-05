import { useParams, Link, useNavigate } from 'react-router-dom'
import data from '../data/data.json'

function GuideDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const topic = data.guide.find(t => t.id === id)

  if (!topic) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📚</div>
        <h2 style={{ marginBottom: '1rem' }}>Tema no encontrado</h2>
        <button onClick={() => navigate('/guide')} className="btn">
          ← Volver a Guía
        </button>
      </div>
    )
  }

  return (
    <div>
      <Link to="/guide" className="btn" style={{ marginBottom: '2rem' }}>← Volver a Guía</Link>
      
      <div className="card">
        <div style={{ 
          padding: '2rem',
          background: 'linear-gradient(135deg, #4299e1 0%, #3182ce 100%)',
          color: 'white',
          borderRadius: '10px 10px 0 0',
          margin: '-1.5rem -1.5rem 2rem -1.5rem'
        }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{topic.title}</h1>
          <p style={{ fontSize: '1.2rem', opacity: '0.9' }}>{topic.description}</p>
          <span className="tag" style={{ 
            background: 'rgba(255,255,255,0.2)',
            marginTop: '1rem'
          }}>
            {topic.difficulty}
          </span>
        </div>
        
        <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
          {topic.content}
        </div>
      </div>
    </div>
  )
}

export default GuideDetail
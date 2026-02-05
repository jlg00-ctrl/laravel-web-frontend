import { Link } from 'react-router-dom'

function RecipeCard({ recipe }) {
  // Colores según dificultad
  const getDifficultyStyle = (difficulty) => {
    switch(difficulty) {
      case 'Intermedio': return { bg: 'bg-warning', color: 'dark' }
      case 'Avanzado': return { bg: 'bg-danger', color: 'white' }
      default: return { bg: 'bg-success', color: 'white' }
    }
  }

  const style = getDifficultyStyle(recipe.difficulty)

  return (
    <div className="card h-100 shadow-sm border-0" style={{ borderTop: `4px solid` }}>
      <div className="card-body d-flex flex-column">
        {/* Header con título y badge de dificultad */}
        <div className="d-flex justify-content-between align-items-start mb-3">
          <h5 className="card-title fw-bold text-dark flex-grow-1 me-2">
            {recipe.title}
          </h5>
          <span className={`badge ${style.bg} ${style.color === 'white' ? 'text-white' : 'text-dark'}`}>
            {recipe.difficulty}
          </span>
        </div>
        
        {/* Descripción */}
        <p className="card-text text-muted mb-3 flex-grow-1">
          {recipe.description}
        </p>
        
        {/* Tags */}
        {recipe.tags && (
          <div className="mb-3">
            <div className="d-flex flex-wrap gap-1">
              {recipe.tags.map(tag => (
                <span key={tag} className="badge bg-light text-muted">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {/* Botón para ver receta */}
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <Link 
            to={`/recipes/${recipe.id}`} 
            className={`btn ${style.bg} ${style.color === 'white' ? 'text-white' : 'text-dark'} fw-bold`}
          >
            Ver Receta →
          </Link>
          <small className="text-muted">
            {recipe.time || '30-45min'}
          </small>
        </div>
      </div>
    </div>
  )
}

export default RecipeCard
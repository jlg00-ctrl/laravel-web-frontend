import { useState, useEffect } from 'react'
import RecipeCard from '../components/RecipeCard'
import data from '../data/data.json'

function Recipes() {
  const [recipes, setRecipes] = useState([])
  const [search, setSearch] = useState('')
  const [selectedTag, setSelectedTag] = useState('')

  useEffect(() => {
    setRecipes(data.recipes || [])
  }, [])

  const allTags = [...new Set((data.recipes || []).flatMap(r => r.tags || []))]
  
  const filtered = recipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(search.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(search.toLowerCase())
    const matchesTag = !selectedTag || (recipe.tags && recipe.tags.includes(selectedTag))
    return matchesSearch && matchesTag
  })

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
      {/* Header de recetas */}
      <div style={{ 
        background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
        color: 'white',
        padding: '3rem 2rem',
        borderRadius: '15px',
        marginBottom: '3rem',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '2.8rem', marginBottom: '1rem', fontWeight: 'bold' }}> Recetas de Laravel</h1>
        <p style={{ fontSize: '1.2rem', opacity: '0.9', maxWidth: '800px', margin: '0 auto 2rem' }}>
          Soluciones prácticas paso a paso para problemas comunes en Laravel.
        </p>
        
        {/* Barra de búsqueda */}
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <input
            type="text"
            placeholder="🔍 Buscar recetas..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ 
              width: '100%',
              padding: '1rem 1.5rem',
              fontSize: '1.1rem',
              border: '2px solid rgba(255,255,255,0.3)',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '8px',
              outline: 'none'
            }}
          />
        </div>
      </div>

      {/* Contador de resultados */}
      <div style={{ 
        marginBottom: '1.5rem', 
        padding: '1rem',
        background: '#f7fafc',
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ fontWeight: '600' }}>
          <span style={{ color: '#2d3748' }}>{filtered.length}</span> receta{filtered.length !== 1 ? 's' : ''} encontrada{filtered.length !== 1 ? 's' : ''}
          {selectedTag && (
            <span style={{ marginLeft: '1rem' }}>
              <span style={{ 
                background: '#9f7aea', 
                color: 'white', 
                padding: '2px 8px', 
                borderRadius: '4px',
                fontSize: '0.9rem'
              }}>
                {selectedTag}
              </span>
            </span>
          )}
        </div>
        {(search || selectedTag) && (
          <button 
            onClick={() => { setSearch(''); setSelectedTag(''); }} 
            style={{ 
              padding: '0.5rem 1rem',
              background: '#e2e8f0',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Filtros */}
      {allTags.length > 0 && (
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '1.5rem',
          marginBottom: '2rem',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
          <h3 style={{ marginBottom: '1rem', color: '#2d3748' }}>Filtrar por etiquetas:</h3>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button 
              onClick={() => setSelectedTag('')} 
              style={{ 
                padding: '0.5rem 1rem',
                background: selectedTag === '' ? '#667eea' : '#e2e8f0',
                color: selectedTag === '' ? 'white' : '#4a5568',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontWeight: '500'
            }}
            >
              Todas
            </button>
            {allTags.map(tag => (
              <button 
                key={tag}
                onClick={() => setSelectedTag(tag)} 
                style={{ 
                  padding: '0.5rem 1rem',
                  background: selectedTag === tag ? '#9f7aea' : '#e2e8f0',
                  color: selectedTag === tag ? 'white' : '#4a5568',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontWeight: '500'
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Grid de recetas */}
      {filtered.length > 0 ? (
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
          gap: '2rem'
        }}>
          {filtered.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div style={{ 
          background: 'white',
          borderRadius: '12px',
          textAlign: 'center', 
          padding: '3rem',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          marginTop: '2rem'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
          <h3 style={{ marginBottom: '1rem', color: '#2d3748' }}>No se encontraron recetas</h3>
          <p style={{ color: '#4a5568', marginBottom: '2rem' }}>
            {search || selectedTag ? (
              <>Prueba con otros términos de búsqueda o elimina algunos filtros.</>
            ) : (
              <>No hay recetas disponibles. Prueba a añadir algunas en el archivo data.json.</>
            )}
          </p>
          {(search || selectedTag) && (
            <button 
              onClick={() => { setSearch(''); setSelectedTag(''); }} 
              style={{ 
                padding: '0.75rem 1.5rem',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '600'
              }}
            >
              Limpiar Filtros
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default Recipes
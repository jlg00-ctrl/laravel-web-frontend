import { Link } from 'react-router-dom'

function Header() {
  return (
    <header style={{ 
      background: 'white', 
      boxShadow: '0 2px 20px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <nav className="nav container">
        <Link to="/" className="logo" style={{ 
          fontSize: '1.8rem', 
          fontWeight: 'bold', 
          color: '#667eea', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '10px',
          textDecoration: 'none'
        }}>
          {/* LOGO LARAVEL - IMAGEN */}
          <img 
            src="https://laravel.com/img/logomark.min.svg" 
            alt="Laravel" 
            style={{ 
              width: '32px', 
              height: '32px',
              marginRight: '5px'
            }} 
          />
          <span>LaravelGuide</span>
        </Link>
        <ul className="nav-links" style={{ 
          display: 'flex', 
          gap: '1.5rem', 
          alignItems: 'center',
          listStyle: 'none',
          margin: 0,
          padding: 0
        }}>
          <li>
            <Link to="/" style={{ 
              color: '#4a5568', 
              fontWeight: '500', 
              padding: '0.5rem 1rem', 
              borderRadius: '8px', 
              transition: 'all 0.3s',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}>
              <span>🏠</span> Home
            </Link>
          </li>
          <li>
            <Link to="/guide" style={{ 
              color: '#4a5568', 
              fontWeight: '500', 
              padding: '0.5rem 1rem', 
              borderRadius: '8px', 
              transition: 'all 0.3s',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}>
              <span>📚</span> Guía
            </Link>
          </li>
          <li>
            <Link to="/recipes" style={{ 
              color: '#4a5568', 
              fontWeight: '500', 
              padding: '0.5rem 1rem', 
              borderRadius: '8px', 
              transition: 'all 0.3s',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}>
              <span>📖</span> Recetas  
            </Link>
          </li>
          <li>
            <Link to="/projects" style={{ 
              color: '#4a5568', 
              fontWeight: '500', 
              padding: '0.5rem 1rem', 
              borderRadius: '8px', 
              transition: 'all 0.3s',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}>
              <span>💼</span> Proyectos
            </Link>
          </li>
          <li>
            <Link to="/quiz" style={{ 
              color: '#4a5568', 
              fontWeight: '500', 
              padding: '0.5rem 1rem', 
              borderRadius: '8px', 
              transition: 'all 0.3s',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}>
              <span>🧠</span> Quiz
            </Link>
          </li>
          <li>
            <Link to="/guide" className="btn" style={{ 
              padding: '0.5rem 1.5rem', 
              fontSize: '0.9rem',
              textDecoration: 'none'
            }}>
              Comenzar
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
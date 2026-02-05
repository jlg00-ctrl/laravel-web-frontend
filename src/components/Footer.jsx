function Footer() {
  return (
    <footer style={{
      background: '#2d3748',
      color: 'white',
      textAlign: 'center',
      padding: '3rem 2rem',
      marginTop: '3rem'
    }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <a href="#!" style={{ color: '#a0aec0', textDecoration: 'none' }}>GitHub</a>
          <a href="#!" style={{ color: '#a0aec0', textDecoration: 'none' }}>Documentación</a>
          <a href="#!" style={{ color: '#a0aec0', textDecoration: 'none' }}>Comunidad</a>
          <a href="#!" style={{ color: '#a0aec0', textDecoration: 'none' }}>Foro</a>
        </div>
        <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
          © 2026 LaravelGuide - Proyecto educativo IAW ASIR
        </p>
        <p style={{ color: '#a0aec0', fontSize: '0.9rem' }}>
          Este proyecto es parte de la asignatura Implantació d'Aplicacions Web - 2n ASIX
        </p>
        <p style={{ color: '#718096', fontSize: '0.8rem', marginTop: '1rem' }}>
          Desarrollado con React, Vite y ❤️
        </p>
      </div>
    </footer>
  )
}

export default Footer
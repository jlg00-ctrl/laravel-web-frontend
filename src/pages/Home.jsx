import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      {/* Hero Section con imagen de fondo */}
      <div className="hero" style={{
        background: 'linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url("https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        padding: '5rem 2rem',
        borderRadius: '15px',
        marginBottom: '3rem',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', color: '#2d3748' }}>🚀 Laravel Guide</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem', color: '#4a5568' }}>
          El framework PHP más elegante para el desarrollo web moderno
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/guide" className="btn" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            📚 Explorar Guía Completa
          </Link>
          <Link to="/recipes" className="btn" style={{ padding: '1rem 2rem', fontSize: '1.1rem', background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)' }}>
            👨‍🍳 Ver Recetas Prácticas
          </Link>
          <Link to="/projects" className="btn" style={{ padding: '1rem 2rem', fontSize: '1.1rem', background: 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)' }}>
            💼 Descubrir Proyectos
          </Link>
          {/* AÑADE ESTE BOTÓN DEL QUIZ */}
          <Link to="/quiz" className="btn" style={{ padding: '1rem 2rem', fontSize: '1.1rem', background: 'linear-gradient(135deg, #9f7aea 0%, #805ad5 100%)' }}>
            🧠 Probar Quiz de Laravel
          </Link>
        </div>
      </div>

      {/* Qué es Laravel - Explicación extensa */}
      <div className="card" style={{ margin: '3rem 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#2d3748' }}>¿Qué es Laravel?</h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1rem' }}>
              <strong>Laravel</strong> es un framework de código abierto para desarrollar aplicaciones y servicios web con PHP, 
              creado por Taylor Otwell en 2011. Su filosofía se basa en hacer que el desarrollo web sea una experiencia 
              agradable, creativa y productiva, eliminando las tareas repetitivas y proporcionando herramientas poderosas 
              listas para usar.
            </p>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1rem' }}>
              Diseñado siguiendo el patrón arquitectónico <strong>MVC (Model-View-Controller)</strong>, Laravel promueve 
              la separación de preocupaciones y el código limpio, permitiendo a los desarrolladores crear aplicaciones 
              mantenibles y escalables en menos tiempo.
            </p>
          </div>
          <div style={{ flex: 1, textAlign: 'center', minWidth: '300px' }}>
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Laravel.svg/1200px-Laravel.svg.png" 
              alt="Laravel Logo" 
              style={{ 
                width: '250px', 
                height: '250px', 
                objectFit: 'contain',
                filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))'
              }}
            />
          </div>
        </div>

        <h3 style={{ fontSize: '1.8rem', margin: '2rem 0 1rem', color: '#4a5568' }}>¿Por qué usar Laravel?</h3>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚡</div>
            <h4>Desarrollo Rápido</h4>
            <p>Artisan CLI, generadores de código y sintaxis expresiva aceleran el desarrollo.</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🛡️</div>
            <h4>Seguridad Integrada</h4>
            <p>Protección contra SQL injection, XSS, CSRF y otras vulnerabilidades comunes.</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔧</div>
            <h4>Herramientas Completas</h4>
            <p>Eloquent ORM, migraciones, colas, autenticación y testing incluidos.</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🌍</div>
            <h4>Comunidad Activa</h4>
            <p>Ecosistema rico con paquetes, tutoriales y soporte constante.</p>
          </div>
        </div>
      </div>

      {/* Qué encontrarás en la web */}
      <div className="card" style={{ margin: '3rem 0' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', color: '#2d3748' }}>
          ¿Qué encontrarás en esta web?
        </h2>
        
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <img 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="Guía" 
              style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', marginBottom: '1rem' }}
            />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Guía Completa</h3>
            <p style={{ marginBottom: '1.5rem' }}>
              8 temas esenciales que cubren desde los fundamentos hasta conceptos avanzados de Laravel. 
              Aprende routing, Eloquent ORM, migraciones, autenticación y mucho más.
            </p>
            <Link to="/guide" className="btn">Comenzar a Aprender →</Link>
          </div>
          
          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <img 
              src="https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="Recetas" 
              style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', marginBottom: '1rem' }}
            />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Recetas Prácticas</h3>
            <p style={{ marginBottom: '1.5rem' }}>
              Soluciones específicas para problemas comunes. Implementa APIs REST, autenticación JWT, 
              relaciones en Eloquent y más con tutoriales paso a paso.
            </p>
            <Link to="/recipes" className="btn">Ver Recetas →</Link>
          </div>
          
          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="Proyectos" 
              style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', marginBottom: '1rem' }}
            />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Proyectos Reales</h3>
            <p style={{ marginBottom: '1.5rem' }}>
              4 proyectos tipo que puedes construir: desde un blog completo hasta una tienda e-commerce 
              y una API para app móvil. Aprende con ejemplos reales.
            </p>
            <Link to="/projects" className="btn">Explorar Proyectos →</Link>
          </div>
        </div>
      </div>

      {/* Casos de uso de Laravel */}
      <div className="card">
        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: '#2d3748' }}>¿Para qué se emplea Laravel?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <div>
            <h4 style={{ color: '#667eea', marginBottom: '0.5rem' }}>🚀 Startups y MVPs</h4>
            <p>Rápido desarrollo de prototipos y productos mínmos viables.</p>
          </div>
          <div>
            <h4 style={{ color: '#667eea', marginBottom: '0.5rem' }}>🏢 Aplicaciones Empresariales</h4>
            <p>Sistemas de gestión, CRMs, ERPs y plataformas internas.</p>
          </div>
          <div>
            <h4 style={{ color: '#667eea', marginBottom: '0.5rem' }}>🛒 E-commerce</h4>
            <p>Tiendas online, carritos de compra y sistemas de pago.</p>
          </div>
          <div>
            <h4 style={{ color: '#667eea', marginBottom: '0.5rem' }}>📱 APIs RESTful</h4>
            <p>Backends para aplicaciones móviles y frontends modernos.</p>
          </div>
          <div>
            <h4 style={{ color: '#667eea', marginBottom: '0.5rem' }}>🎓 Plataformas Educativas</h4>
            <p>LMS, sistemas de cursos online y gestión educativa.</p>
          </div>
          <div>
            <h4 style={{ color: '#667eea', marginBottom: '0.5rem' }}>📊 Dashboards y BI</h4>
            <p>Paneles de control y sistemas de business intelligence.</p>
          </div>
        </div>
      </div>

      {/* Ejemplo de código Laravel */}
      <div className="card" style={{ margin: '3rem 0' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', textAlign: 'center' }}>Código Elegante de Laravel</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <div className="code-block">
{`// Ejemplo de ruta en Laravel
Route::get('/posts', function () {
    return Post::with('author')
               ->latest()
               ->paginate(10);
});

// Ejemplo de Eloquent ORM
$user = User::where('email', $email)
            ->firstOrFail();

// Ejemplo de Blade Template
@foreach($posts as $post)
    <article>
        <h2>{{ $post->title }}</h2>
        <p>{{ $post->excerpt }}</p>
    </article>
@endforeach`}
            </div>
          </div>
          <div style={{ flex: 1, minWidth: '300px', textAlign: 'center' }}>
            <img 
              src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="Código PHP" 
              style={{ 
                width: '100%', 
                maxWidth: '400px',
                borderRadius: '10px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
              }}
            />
          </div>
        </div>
      </div>

      {/* Stack tecnológico de Laravel */}
      <div className="card" style={{ margin: '3rem 0' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', textAlign: 'center' }}>Stack Tecnológico</h2>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <span style={{ padding: '0.5rem 1rem', background: '#e53e3e', color: 'white', borderRadius: '20px' }}>PHP 8+</span>
          <span style={{ padding: '0.5rem 1rem', background: '#4299e1', color: 'white', borderRadius: '20px' }}>MySQL/PostgreSQL</span>
          <span style={{ padding: '0.5rem 1rem', background: '#ed8936', color: 'white', borderRadius: '20px' }}>Redis</span>
          <span style={{ padding: '0.5rem 1rem', background: '#9f7aea', color: 'white', borderRadius: '20px' }}>Composer</span>
          <span style={{ padding: '0.5rem 1rem', background: '#38b2ac', color: 'white', borderRadius: '20px' }}>NPM/Webpack</span>
          <span style={{ padding: '0.5rem 1rem', background: '#48bb78', color: 'white', borderRadius: '20px' }}>Vue.js/React</span>
          <span style={{ padding: '0.5rem 1rem', background: '#ecc94b', color: 'black', borderRadius: '20px' }}>Tailwind CSS</span>
        </div>
      </div>

      {/* Call to Action final */}
      <div className="hero" style={{ 
        textAlign: 'center', 
        background: 'linear-gradient(rgba(102, 126, 234, 0.9), rgba(118, 75, 162, 0.9)), url("https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        padding: '4rem 2rem',
        borderRadius: '15px'
      }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>¿Listo para dominar Laravel?</h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: '0.9' }}>
          Empieza ahora mismo con nuestra guía completa y construye aplicaciones web profesionales.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/guide" className="btn" style={{ background: 'white', color: '#667eea', padding: '1rem 2rem' }}>
            🚀 Comenzar Ahora
          </Link>
          {/* AÑADE TAMBIÉN EL BOTÓN DEL QUIZ AQUÍ */}
          <Link to="/quiz" className="btn" style={{ background: 'rgba(255,255,255,0.2)', border: '2px solid white', padding: '1rem 2rem' }}>
            🧠 Probar Quiz
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home
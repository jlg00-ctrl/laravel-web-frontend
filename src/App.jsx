import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Guide from './pages/Guide'
import GuideDetail from './pages/GuideDetail'
import Recipes from './pages/Recipes'
import RecipeDetail from './pages/RecipeDetail'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Quiz from './components/Quiz'  // Solo Quiz, NO Glossary

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <main className="container" style={{ flex: 1, padding: '2rem 0' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/guide" element={<Guide />} />
            <Route path="/guide/:id" element={<GuideDetail />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/recipes/:id" element={<RecipeDetail />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/quiz" element={<Quiz />} />  {/* SOLO QUIZ */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
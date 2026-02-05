import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Preguntas incluidas directamente (no necesita JSON externo)
    const quizData = [
      {
        id: 1,
        question: "¿Qué es Laravel?",
        options: [
          "Un lenguaje de programación",
          "Un framework PHP para desarrollo web",
          "Un sistema operativo",
          "Una base de datos"
        ],
        correctAnswer: 1,
        explanation: "Laravel es un framework PHP que sigue el patrón MVC."
      },
      {
        id: 2,
        question: "¿Qué comando crea un nuevo controlador?",
        options: [
          "php artisan make:controller",
          "php create controller",
          "laravel new controller",
          "composer make:controller"
        ],
        correctAnswer: 0,
        explanation: "php artisan make:controller NombreController"
      },
      {
        id: 3,
        question: "¿Qué es Eloquent?",
        options: [
          "Un motor de plantillas",
          "Un sistema de rutas",
          "Un ORM para bases de datos",
          "Un middleware"
        ],
        correctAnswer: 2,
        explanation: "Eloquent es el ORM (Object Relational Mapping) de Laravel."
      },
      {
        id: 4,
        question: "¿Dónde se definen las rutas web en Laravel?",
        options: [
          "app/Http/Controllers",
          "routes/web.php",
          "database/migrations",
          "resources/views"
        ],
        correctAnswer: 1,
        explanation: "Las rutas web se definen en routes/web.php"
      },
      {
        id: 5,
        question: "¿Qué es una migración?",
        options: [
          "Un archivo de configuración",
          "Un control de versiones para la estructura de BD",
          "Un tipo de middleware",
          "Un comando de Artisan"
        ],
        correctAnswer: 1,
        explanation: "Las migraciones son como control de versiones para tu base de datos."
      },
      {
        id: 6,
        question: "¿Qué hace Blade?",
        options: [
          "Gestiona la base de datos",
          "Procesa las rutas",
          "Es el motor de plantillas",
          "Maneja la autenticación"
        ],
        correctAnswer: 2,
        explanation: "Blade es el motor de plantillas de Laravel."
      },
      {
        id: 7,
        question: "¿Qué comando inicia el servidor de desarrollo?",
        options: [
          "php start server",
          "laravel serve",
          "php artisan serve",
          "npm run dev"
        ],
        correctAnswer: 2,
        explanation: "php artisan serve inicia el servidor de desarrollo."
      },
      {
        id: 8,
        question: "¿Qué es un Middleware?",
        options: [
          "Un tipo de base de datos",
          "Un filtro para peticiones HTTP",
          "Un archivo de vista",
          "Un comando CLI"
        ],
        correctAnswer: 1,
        explanation: "Middleware filtra peticiones HTTP antes de llegar al controlador."
      },
      {
        id: 9,
        question: "¿Qué se usa para poblar la BD con datos de prueba?",
        options: [
          "Migrations",
          "Seeders",
          "Factories",
          "Seeders y Factories"
        ],
        correctAnswer: 3,
        explanation: "Se usan Seeders y Factories para poblar la base de datos."
      },
      {
        id: 10,
        question: "¿Qué patrón sigue Laravel?",
        options: [
          "Singleton",
          "MVC (Model-View-Controller)",
          "Observer",
          "Factory"
        ],
        correctAnswer: 1,
        explanation: "Laravel sigue el patrón arquitectónico MVC."
      }
    ];
    
    setQuestions(quizData);
  }, []);

  const handleAnswer = (selectedIndex) => {
    setSelectedAnswer(selectedIndex);
    
    if (selectedIndex === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    // Esperar 1 segundo antes de pasar a la siguiente pregunta
    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
      } else {
        setShowScore(true);
      }
    }, 1000);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
  };

  if (questions.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Cargando preguntas del quiz...</h2>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <button 
        onClick={() => navigate(-1)}
        style={{ 
          padding: '10px 20px',
          background: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginBottom: '20px'
        }}
      >
        ← Volver
      </button>

      <div style={{ 
        background: 'white', 
        borderRadius: '10px', 
        padding: '30px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        {showScore ? (
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ color: '#667eea' }}>¡Quiz Completado! 🎯</h2>
            <div style={{ 
              fontSize: '3rem', 
              color: '#48bb78',
              margin: '20px 0'
            }}>
              {score}/{questions.length}
            </div>
            <p style={{ fontSize: '1.2rem' }}>
              Has acertado {score} de {questions.length} preguntas
            </p>
            <p style={{ marginBottom: '30px' }}>
              ({Math.round((score / questions.length) * 100)}% de aciertos)
            </p>
            <button 
              onClick={restartQuiz}
              style={{ 
                padding: '12px 30px',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '1rem',
                marginRight: '10px'
              }}
            >
              🔄 Reintentar Quiz
            </button>
            <button 
              onClick={() => navigate('/')}
              style={{ 
                padding: '12px 30px',
                background: 'white',
                color: '#667eea',
                border: '2px solid #667eea',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              🏠 Volver al Inicio
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ color: '#2d3748' }}>Quiz de Laravel</h3>
              <span style={{ 
                background: '#4299e1', 
                color: 'white', 
                padding: '5px 15px',
                borderRadius: '20px',
                fontSize: '0.9rem'
              }}>
                Pregunta {currentQuestion + 1} de {questions.length}
              </span>
            </div>

            <div style={{ 
              height: '8px', 
              background: '#e2e8f0', 
              borderRadius: '4px',
              marginBottom: '30px',
              overflow: 'hidden'
            }}>
              <div 
                style={{ 
                  height: '100%', 
                  background: '#4299e1',
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                  transition: 'width 0.3s'
                }}
              ></div>
            </div>

            <h4 style={{ marginBottom: '25px', fontSize: '1.3rem', color: '#4a5568' }}>
              {questions[currentQuestion].question}
            </h4>

            <div style={{ display: 'grid', gap: '10px' }}>
              {questions[currentQuestion].options.map((option, index) => {
                let buttonStyle = {
                  padding: '15px',
                  border: '2px solid #e2e8f0',
                  background: 'white',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '1rem',
                  transition: 'all 0.2s'
                };

                if (selectedAnswer === index) {
                  if (index === questions[currentQuestion].correctAnswer) {
                    buttonStyle.background = '#c6f6d5';
                    buttonStyle.borderColor = '#48bb78';
                    buttonStyle.color = '#22543d';
                  } else {
                    buttonStyle.background = '#fed7d7';
                    buttonStyle.borderColor = '#f56565';
                    buttonStyle.color = '#742a2a';
                  }
                } else if (selectedAnswer !== null && index === questions[currentQuestion].correctAnswer) {
                  buttonStyle.background = '#c6f6d5';
                  buttonStyle.borderColor = '#48bb78';
                  buttonStyle.color = '#22543d';
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={selectedAnswer !== null}
                    style={buttonStyle}
                  >
                    <strong style={{ marginRight: '10px' }}>
                      {String.fromCharCode(65 + index)}.
                    </strong> 
                    {option}
                    {selectedAnswer === index && index === questions[currentQuestion].correctAnswer && (
                      <span style={{ float: 'right', color: '#48bb78' }}>✓</span>
                    )}
                    {selectedAnswer === index && index !== questions[currentQuestion].correctAnswer && (
                      <span style={{ float: 'right', color: '#f56565' }}>✗</span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <div style={{ 
                marginTop: '20px', 
                padding: '15px',
                background: '#f7fafc',
                borderRadius: '8px',
                borderLeft: '4px solid #4299e1'
              }}>
                <strong>Explicación:</strong> {questions[currentQuestion].explanation}
              </div>
            )}
          </>
        )}
      </div>

      <div style={{ textAlign: 'center', marginTop: '20px', color: '#718096' }}>
        <p>Demuestra tus conocimientos sobre Laravel con este quiz de {questions.length} preguntas</p>
      </div>
    </div>
  );
};

export default Quiz;
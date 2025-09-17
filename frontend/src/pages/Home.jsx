import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="title-anime">Anime</span>
              <span className="title-watchers">Watchers</span>
            </h1>
            <p className="hero-subtitle">
              Descubra e acompanhe seus animes favoritos com nossa plataforma completa
            </p>
            <div className="hero-actions">
              <button 
                className="cta-button primary"
                onClick={() => handleNavigate('/catalog')}
              >
                Explorar Catálogo
              </button>
              <button 
                className="cta-button secondary"
                onClick={() => handleNavigate('/search')}
              >
                Buscar Animes
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="anime-card-preview">
              <div className="card-image"></div>
              <div className="card-info">
                <h3>Seus Animes Favoritos</h3>
                <p>Organize, avalie e acompanhe seu progresso</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="features">
        <div className="container">
          <h2 className="section-title">Recursos</h2>
          <div className="features-grid">
            <div className="feature-card" onClick={() => handleNavigate('/catalog')}>
              <div className="feature-icon">📚</div>
              <h3>Catálogo Completo</h3>
              <p>Explore uma vasta coleção de animes organizados por gênero, ano e popularidade.</p>
            </div>
            <div className="feature-card" onClick={() => handleNavigate('/search')}>
              <div className="feature-icon">🔍</div>
              <h3>Busca Avançada</h3>
              <p>Encontre exatamente o que procura com nossa ferramenta de busca inteligente.</p>
            </div>
            <div className="feature-card" onClick={() => handleNavigate('/catalog')}>
              <div className="feature-icon">⭐</div>
              <h3>Lista Pessoal</h3>
              <p>Mantenha uma lista dos seus animes favoritos e acompanhe seu progresso.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

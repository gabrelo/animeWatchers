import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import axios from 'axios';
import './Catalog.css';

const Catalog = () => {
  const { isAuthenticated } = useAuth();
  const [catalog, setCatalog] = useState({ watched: [], faded: [] });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('watched');

  useEffect(() => {
    if (isAuthenticated) {
      fetchCatalog();
    }
  }, [isAuthenticated]);

  const fetchCatalog = async () => {
    try {
      const response = await axios.get('/api/user/catalog', {
        withCredentials: true
      });
      setCatalog(response.data);
    } catch (error) {
      console.error('Erro ao buscar catálogo:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="catalog-page">
        <div className="not-authenticated">
          <h2>Você precisa estar logado para ver seu catálogo</h2>
          <p>Faça login para acessar seus animes assistidos e a lista Faded.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="catalog-page">
        <div className="loading">
          <div className="spinner"></div>
          <p>Carregando seu catálogo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <h1 className="catalog-title">
          <span className="title-anime">Meu</span>
          <span className="title-watchers">Catálogo</span>
        </h1>
        <p className="catalog-subtitle">
          Gerencie seus animes assistidos e a lista Faded
        </p>
      </div>

      <div className="catalog-tabs">
        <button 
          className={`tab-button ${activeTab === 'watched' ? 'active' : ''}`}
          onClick={() => setActiveTab('watched')}
        >
          📚 Assistidos ({catalog.watched.length})
        </button>
        <button 
          className={`tab-button ${activeTab === 'faded' ? 'active' : ''}`}
          onClick={() => setActiveTab('faded')}
        >
          💔 Faded ({catalog.faded.length})
        </button>
      </div>

      <div className="catalog-content">
        {activeTab === 'watched' && (
          <div className="anime-grid">
            {catalog.watched.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📚</div>
                <h3>Nenhum anime assistido ainda</h3>
                <p>Comece adicionando animes que você já assistiu!</p>
              </div>
            ) : (
              catalog.watched.map(anime => (
                <div key={anime.id} className="anime-card">
                  <div className="anime-image">
                    <div className="status-badge completed">✓</div>
                  </div>
                  <div className="anime-info">
                    <h3 className="anime-title">{anime.title}</h3>
                    <div className="anime-rating">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span key={i} className={`star ${i < anime.rating ? 'filled' : ''}`}>
                          ⭐
                        </span>
                      ))}
                    </div>
                    <p className="anime-status">Status: {anime.status}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'faded' && (
          <div className="anime-grid">
            {catalog.faded.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">💔</div>
                <h3>Lista Faded vazia</h3>
                <p>Animes que você abandonou aparecerão aqui.</p>
              </div>
            ) : (
              catalog.faded.map(anime => (
                <div key={anime.id} className="anime-card faded">
                  <div className="anime-image">
                    <div className="status-badge faded">💔</div>
                  </div>
                  <div className="anime-info">
                    <h3 className="anime-title">{anime.title}</h3>
                    <p className="episodes-watched">
                      Episódios assistidos: {anime.episodes_watched}
                    </p>
                    <p className="anime-status">Status: {anime.status}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;

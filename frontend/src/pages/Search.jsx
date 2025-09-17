import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import axios from 'axios';
import './Search.css';

const Search = () => {
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setHasSearched(true);

    try {
      const response = await axios.get(`/api/anime/search?q=${encodeURIComponent(searchQuery)}`, {
        withCredentials: true
      });
      setSearchResults(response.data);
    } catch (error) {
      console.error('Erro ao buscar animes:', error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const addToCatalog = async (anime, status) => {
    if (!isAuthenticated) {
      alert('Você precisa estar logado para adicionar animes ao seu catálogo');
      return;
    }

    try {
      await axios.post('/api/user/catalog', {
        animeId: anime.id,
        title: anime.title,
        status: status,
        rating: status === 'completed' ? 5 : null,
        episodesWatched: status === 'faded' ? 3 : null
      }, {
        withCredentials: true
      });

      alert(`Anime adicionado à sua lista ${status === 'completed' ? 'Assistidos' : 'Faded'}!`);
    } catch (error) {
      console.error('Erro ao adicionar anime:', error);
      alert('Erro ao adicionar anime ao catálogo');
    }
  };

  return (
    <div className="search-page">
      <div className="search-header">
        <h1 className="search-title">
          <span className="title-anime">Buscar</span>
          <span className="title-watchers">Animes</span>
        </h1>
        <p className="search-subtitle">
          Encontre novos animes para assistir e adicione ao seu catálogo
        </p>
      </div>

      <div className="search-container">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-group">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Digite o nome do anime..."
              className="search-input"
            />
            <button type="submit" className="search-button" disabled={loading}>
              {loading ? '🔍' : '🔍'} Buscar
            </button>
          </div>
        </form>

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Buscando animes...</p>
          </div>
        )}

        {hasSearched && !loading && (
          <div className="search-results">
            {searchResults.length === 0 ? (
              <div className="no-results">
                <div className="no-results-icon">😔</div>
                <h3>Nenhum anime encontrado</h3>
                <p>Tente uma busca diferente ou verifique a ortografia.</p>
              </div>
            ) : (
              <>
                <h2 className="results-title">
                  Resultados para "{searchQuery}" ({searchResults.length})
                </h2>
                <div className="results-grid">
                  {searchResults.map(anime => (
                    <div key={anime.id} className="result-card">
                      <div className="result-image">
                        <img src={anime.image} alt={anime.title} />
                        <div className="result-overlay">
                          {isAuthenticated ? (
                            <div className="action-buttons">
                              <button 
                                onClick={() => addToCatalog(anime, 'completed')}
                                className="action-btn completed"
                              >
                                ✓ Assistido
                              </button>
                              <button 
                                onClick={() => addToCatalog(anime, 'faded')}
                                className="action-btn faded"
                              >
                                💔 Faded
                              </button>
                            </div>
                          ) : (
                            <div className="login-prompt">
                              <p>Faça login para adicionar animes</p>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="result-info">
                        <h3 className="result-title">{anime.title}</h3>
                        <p className="result-description">{anime.description}</p>
                        <div className="result-meta">
                          <span className="episodes">{anime.episodes} episódios</span>
                          <span className="status">{anime.status}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {!hasSearched && (
          <div className="search-suggestions">
            <h3>Sugestões de busca:</h3>
            <div className="suggestion-tags">
              <button 
                className="suggestion-tag"
                onClick={() => setSearchQuery('Attack on Titan')}
              >
                Attack on Titan
              </button>
              <button 
                className="suggestion-tag"
                onClick={() => setSearchQuery('Demon Slayer')}
              >
                Demon Slayer
              </button>
              <button 
                className="suggestion-tag"
                onClick={() => setSearchQuery('One Piece')}
              >
                One Piece
              </button>
              <button 
                className="suggestion-tag"
                onClick={() => setSearchQuery('Naruto')}
              >
                Naruto
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;

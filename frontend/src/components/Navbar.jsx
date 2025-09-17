import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, login, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-anime">Anime</span>
          <span className="brand-watchers">Watchers</span>
        </Link>
        
        <div className="navbar-menu">
          <Link to="/" className="navbar-link">Início</Link>
          {isAuthenticated && (
            <>
              <Link to="/catalog" className="navbar-link">Meu Catálogo</Link>
              <Link to="/search" className="navbar-link">Buscar Animes</Link>
            </>
          )}
        </div>

        <div className="navbar-auth">
          {isAuthenticated ? (
            <div className="user-menu">
              <span className="user-name">
                Olá, {user?.displayName || user?.name?.givenName || 'Usuário'}
              </span>
              <button onClick={logout} className="logout-btn">
                Sair
              </button>
            </div>
          ) : (
            <button onClick={login} className="login-btn">
              Entrar com Google
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


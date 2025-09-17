const express = require('express');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const { userService, animeService } = require('./config/supabase');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3001',
  credentials: true
}));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'anime-watchers-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 horas
}));

// Inicializar Passport
app.use(passport.initialize());
app.use(passport.session());

// Configuração do Google OAuth (apenas se as credenciais estiverem configuradas)
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      // Buscar ou criar usuário no Supabase
      const user = await userService.findOrCreateUser(profile);
      return done(null, user);
    } catch (error) {
      console.error('Erro na autenticação Google:', error);
      return done(error, null);
    }
  }));
} else {
  console.warn('⚠️  Google OAuth não configurado. Funcionalidade de login desabilitada.');
}

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

// Rotas de autenticação
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  app.get('/auth/google',
    passport.authenticate('google', { scope: ['profile', 'email'] })
  );

  app.get('/auth/google/callback',
    passport.authenticate('google', { failureRedirect: '/login' }),
    (req, res) => {
      // Redirecionar para o frontend após login bem-sucedido
      res.redirect(process.env.FRONTEND_URL || 'http://localhost:3001');
    }
  );
} else {
  // Rotas mockadas quando Google OAuth não está configurado
  app.get('/auth/google', (req, res) => {
    res.status(503).json({ 
      error: 'Google OAuth não configurado',
      message: 'Configure as variáveis GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET'
    });
  });

  app.get('/auth/google/callback', (req, res) => {
    res.status(503).json({ 
      error: 'Google OAuth não configurado',
      message: 'Configure as variáveis GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET'
    });
  });
}

// Rota para verificar se o usuário está autenticado
app.get('/auth/me', (req, res) => {
  if (req.isAuthenticated()) {
    res.json({
      authenticated: true,
      user: req.user
    });
  } else {
    res.json({ authenticated: false });
  }
});

// Rota para logout
app.get('/auth/logout', (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao fazer logout' });
    }
    res.json({ message: 'Logout realizado com sucesso' });
  });
});

// Rotas da API
app.get('/api/anime/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Parâmetro de busca é obrigatório' });
    }

    console.log(`🔍 Buscando animes para: "${q}"`);

    // Integração com Jikan API (MyAnimeList)
    const response = await axios.get(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(q)}&limit=20`);
    
    if (response.data && response.data.data && response.data.data.length > 0) {
      console.log(`✅ Encontrados ${response.data.data.length} animes para "${q}"`);
      
      const animes = response.data.data.map(anime => ({
        id: anime.mal_id,
        title: anime.title || anime.title_english || 'Título não disponível',
        description: anime.synopsis || 'Sinopse não disponível',
        image: anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url || 'https://via.placeholder.com/300x400/333/fff?text=Sem+Imagem',
        episodes: anime.episodes || 'Desconhecido',
        status: anime.status || 'Desconhecido',
        score: anime.score || 0,
        year: anime.year || 'Desconhecido',
        genres: anime.genres?.map(g => g.name) || []
      }));

      res.json(animes);
    } else {
      console.log(`❌ Nenhum anime encontrado para "${q}"`);
      res.json([]);
    }
  } catch (error) {
    console.error('❌ Erro ao buscar animes:', error.message);
    
    // Em caso de erro, retorna array vazio em vez de dados mockados incorretos
    res.status(500).json({ 
      error: 'Erro ao buscar animes',
      message: 'Tente novamente em alguns instantes',
      results: []
    });
  }
});

// Rota para obter catálogo do usuário
app.get('/api/user/catalog', async (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: 'Usuário não autenticado' });
  }

  try {
    const catalog = await animeService.getUserCatalog(req.user.id);
    res.json(catalog);
  } catch (error) {
    console.error('Erro ao buscar catálogo:', error);
    res.status(500).json({ error: 'Erro ao buscar catálogo' });
  }
});

// Rota para adicionar anime ao catálogo
app.post('/api/user/catalog', async (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: 'Usuário não autenticado' });
  }

  try {
    const { animeId, status, rating, episodesWatched, title } = req.body;
    
    const result = await animeService.addAnimeToCatalog(req.user.id, {
      animeId,
      status,
      rating,
      episodesWatched,
      title
    });
    
    res.json({ message: 'Anime adicionado ao catálogo com sucesso', data: result });
  } catch (error) {
    console.error('Erro ao adicionar anime:', error);
    res.status(500).json({ error: 'Erro ao adicionar anime ao catálogo' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📱 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:3001'}`);
  console.log(`🔧 Para configurar Google OAuth, crie um arquivo .env com GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET`);
});

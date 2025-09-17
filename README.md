# 🎌 Anime Watchers

Um site inspirado no MyAnimeList para gerenciar seu catálogo pessoal de animes, com funcionalidades para animes assistidos e uma lista especial "Faded" para animes abandonados.

## ✨ Funcionalidades

- 🔐 **Autenticação com Google OAuth** - Login seguro e rápido
- 📚 **Catálogo Pessoal** - Organize seus animes assistidos
- 💔 **Lista Faded** - Mantenha registro dos animes abandonados
- 🔍 **Busca de Animes** - Encontre novos títulos para assistir
- 🎨 **Design Moderno** - Interface inspirada em animes com tipografias especiais
- 📱 **Responsivo** - Funciona perfeitamente em desktop e mobile

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** com Express
- **Passport.js** para autenticação Google OAuth
- **Supabase** como banco de dados
- **Axios** para requisições HTTP

### Frontend
- **React.js** com Vite
- **React Router** para navegação
- **Axios** para comunicação com API
- **CSS3** com design responsivo

### Banco de Dados
- **Supabase** (PostgreSQL)
- Autenticação integrada
- APIs em tempo real

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn
- Conta no Google Cloud Console
- Conta no Supabase

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd animeWatchers
```

### 2. Instale as dependências
```bash
npm run install:all
```

### 3. Configure o Google OAuth

1. Acesse o [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Ative a API do Google+ 
4. Crie credenciais OAuth 2.0
5. Adicione as URLs autorizadas:
   - `http://localhost:5000/auth/google/callback` (desenvolvimento)
   - `http://localhost:3000` (frontend)

### 4. Configure o Supabase

1. Acesse [supabase.com](https://supabase.com) e crie um projeto
2. Vá em Settings > API para obter suas chaves
3. Execute o SQL abaixo no editor SQL do Supabase:

```sql
-- Criar tabela para usuários
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  google_id TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar tabela para animes do usuário
CREATE TABLE IF NOT EXISTS user_animes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  anime_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  status TEXT NOT NULL CHECK (status IN ('completed', 'faded', 'watching')),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  episodes_watched INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, anime_id)
);

-- Criar índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_user_animes_user_id ON user_animes(user_id);
CREATE INDEX IF NOT EXISTS idx_user_animes_status ON user_animes(status);
CREATE INDEX IF NOT EXISTS idx_users_google_id ON users(google_id);

-- Habilitar RLS (Row Level Security)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_animes ENABLE ROW LEVEL SECURITY;

-- Políticas de segurança
CREATE POLICY "Users can view own data" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own data" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own data" ON users FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view own animes" ON user_animes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own animes" ON user_animes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own animes" ON user_animes FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own animes" ON user_animes FOR DELETE USING (auth.uid() = user_id);
```

### 5. Configure as variáveis de ambiente

#### Backend (`backend/.env`)
```env
PORT=5000
FRONTEND_URL=http://localhost:3000
SESSION_SECRET=anime-watchers-secret-key

# Google OAuth
GOOGLE_CLIENT_ID=seu-google-client-id
GOOGLE_CLIENT_SECRET=seu-google-client-secret

# Supabase
SUPABASE_URL=sua-supabase-url
SUPABASE_ANON_KEY=sua-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=sua-supabase-service-role-key
```

#### Frontend (`frontend/.env`)
```env
VITE_SUPABASE_URL=sua-supabase-url
VITE_SUPABASE_ANON_KEY=sua-supabase-anon-key
VITE_API_URL=http://localhost:5000
```

### 6. Execute o projeto

#### Desenvolvimento (ambos frontend e backend)
```bash
npm run dev
```

#### Apenas backend
```bash
npm run backend:dev
```

#### Apenas frontend
```bash
npm run frontend:dev
```

### 7. Acesse a aplicação
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 📁 Estrutura do Projeto

```
animeWatchers/
├── backend/
│   ├── index.js          # Servidor Express principal
│   ├── package.json      # Dependências do backend
│   └── .env              # Variáveis de ambiente
├── frontend/
│   ├── src/
│   │   ├── components/   # Componentes React
│   │   ├── pages/        # Páginas da aplicação
│   │   ├── hooks/        # Hooks customizados
│   │   ├── services/     # Serviços (Supabase, API)
│   │   └── styles/       # Arquivos CSS
│   ├── package.json      # Dependências do frontend
│   └── .env              # Variáveis de ambiente
├── package.json          # Scripts principais
└── README.md            # Este arquivo
```

## 🎨 Design e Tipografia

O projeto utiliza duas tipografias especiais:

- **"Anime"** - Fonte inspirada em animes (Anime Ace como fallback)
- **"Watchers"** - Fonte moderna (Montserrat)

### Paleta de Cores
- **Primária**: #ff6b6b (Vermelho anime)
- **Secundária**: #4ecdc4 (Azul-turquesa)
- **Escuro**: #1a1a2e (Azul escuro)
- **Claro**: #f8f9fa (Cinza claro)

## 🔧 Scripts Disponíveis

```bash
# Instalar todas as dependências
npm run install:all

# Executar em modo desenvolvimento
npm run dev

# Executar apenas backend
npm run backend:dev

# Executar apenas frontend
npm run frontend:dev

# Build para produção
npm run build

# Executar em produção
npm start
```

## 📱 Funcionalidades Detalhadas

### Autenticação
- Login com Google OAuth 2.0
- Sessões seguras com cookies
- Logout automático

### Catálogo Pessoal
- **Assistidos**: Animes completados com sistema de avaliação (1-5 estrelas)
- **Faded**: Animes abandonados com contador de episódios assistidos
- Interface intuitiva com abas separadas

### Busca de Animes
- Integração com APIs de anime (mockada no momento)
- Sugestões de busca populares
- Adição rápida ao catálogo

## 🚀 Deploy

### Backend (Heroku/Railway)
1. Configure as variáveis de ambiente no painel
2. Faça deploy do código
3. Atualize as URLs de callback do Google OAuth

### Frontend (Vercel/Netlify)
1. Configure as variáveis de ambiente
2. Faça build: `npm run build`
3. Deploy da pasta `dist`

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🎯 Próximas Funcionalidades

- [ ] Integração real com API do Crunchyroll
- [ ] Sistema de recomendações
- [ ] Estatísticas pessoais
- [ ] Lista de desejos
- [ ] Compartilhamento de catálogo
- [ ] Modo escuro
- [ ] PWA (Progressive Web App)

## 📞 Suporte

Se você encontrar algum problema ou tiver dúvidas, abra uma issue no repositório.

---

**Desenvolvido com ❤️ para a comunidade anime!** 🎌




# 🚀 Guia de Configuração - Anime Watchers

## ⚡ Configuração Rápida

### 1. Instalar Dependências
```bash
npm run install:all
```

### 2. Configurar Google OAuth

1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um projeto ou selecione um existente
3. Ative a API do Google+ 
4. Vá em "Credenciais" > "Criar credenciais" > "ID do cliente OAuth 2.0"
5. Configure:
   - **Tipo de aplicação**: Aplicação da Web
   - **URIs de redirecionamento autorizados**: 
     - `http://localhost:5000/auth/google/callback` (desenvolvimento)
     - `http://localhost:3000` (frontend)

### 3. Configurar Supabase

1. Acesse [supabase.com](https://supabase.com) e crie um projeto
2. Vá em Settings > API para obter suas chaves
3. Execute o SQL no editor SQL do Supabase:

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

-- Criar índices
CREATE INDEX IF NOT EXISTS idx_user_animes_user_id ON user_animes(user_id);
CREATE INDEX IF NOT EXISTS idx_user_animes_status ON user_animes(status);
CREATE INDEX IF NOT EXISTS idx_users_google_id ON users(google_id);

-- Habilitar RLS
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

### 4. Configurar Variáveis de Ambiente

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

### 5. Executar o Projeto

```bash
npm run dev
```

Acesse: http://localhost:3000

## 🎯 Funcionalidades Implementadas

✅ **Autenticação Google OAuth** - Login seguro com Google  
✅ **Catálogo Pessoal** - Animes assistidos com avaliação  
✅ **Lista Faded** - Animes abandonados  
✅ **Busca de Animes** - Sistema de busca (dados mockados)  
✅ **Design Responsivo** - Funciona em desktop e mobile  
✅ **Tipografias Especiais** - Anime Ace + Montserrat  
✅ **Integração Supabase** - Banco de dados em tempo real  

## 🔧 Comandos Úteis

```bash
# Instalar todas as dependências
npm run install:all

# Executar em desenvolvimento
npm run dev

# Executar apenas backend
npm run backend:dev

# Executar apenas frontend
npm run frontend:dev

# Build para produção
npm run build
```

## 🐛 Solução de Problemas

### Erro de CORS
- Verifique se o `FRONTEND_URL` está correto no backend
- Certifique-se de que o frontend está rodando na porta 3000

### Erro de Autenticação Google
- Verifique se as credenciais estão corretas
- Confirme se a URL de callback está configurada no Google Console

### Erro de Supabase
- Verifique se as chaves estão corretas
- Confirme se as tabelas foram criadas
- Verifique se o RLS está configurado

### Porta já em uso
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill -9
```

## 📱 URLs Importantes

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **Login Google**: http://localhost:5000/auth/google
- **API Status**: http://localhost:5000/auth/me

## 🎨 Personalização

### Cores do Tema
Edite o arquivo `frontend/src/App.css`:
```css
:root {
  --primary-color: #ff6b6b;    /* Vermelho anime */
  --secondary-color: #4ecdc4;  /* Azul-turquesa */
  --dark-color: #1a1a2e;       /* Azul escuro */
  --light-color: #f8f9fa;      /* Cinza claro */
}
```

### Tipografias
- **Anime**: Fonte inspirada em animes (Anime Ace)
- **Watchers**: Fonte moderna (Montserrat)

## 🚀 Próximos Passos

1. **Integração Crunchyroll** - API real de animes
2. **Sistema de Recomendações** - Baseado no catálogo
3. **Estatísticas Pessoais** - Gráficos e métricas
4. **Lista de Desejos** - Animes para assistir
5. **Compartilhamento** - Compartilhar catálogo
6. **PWA** - Aplicativo mobile

---

**🎌 Anime Watchers está pronto para uso! Divirta-se gerenciando seu catálogo de animes!**




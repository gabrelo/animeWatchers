# 🔧 Como Configurar o Arquivo .env

## Problema Resolvido ✅

O erro `OAuth2Strategy requires a clientID option` foi corrigido! Agora o projeto funciona sem as credenciais do Google OAuth.

## Para Funcionar Completamente

Crie um arquivo `.env` na pasta `backend/` com o seguinte conteúdo:

```env
# Configurações do Servidor
PORT=5000
FRONTEND_URL=http://localhost:3001
SESSION_SECRET=anime-watchers-secret-key

# Google OAuth (obtenha em https://console.cloud.google.com/)
GOOGLE_CLIENT_ID=seu-google-client-id-aqui
GOOGLE_CLIENT_SECRET=seu-google-client-secret-aqui

# Supabase (obtenha em https://supabase.com)
SUPABASE_URL=sua-supabase-url-aqui
SUPABASE_ANON_KEY=sua-supabase-anon-key-aqui
SUPABASE_SERVICE_ROLE_KEY=sua-supabase-service-role-key-aqui
```

## Como Obter as Credenciais

### Google OAuth:
1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um projeto ou selecione um existente
3. Ative a API do Google+
4. Vá em "Credenciais" > "Criar credenciais" > "ID do cliente OAuth 2.0"
5. Configure as URLs de redirecionamento:
   - `http://localhost:5000/auth/google/callback`

### Supabase:
1. Acesse [supabase.com](https://supabase.com)
2. Crie um projeto
3. Vá em Settings > API
4. Copie as chaves necessárias

## Status Atual

✅ **Backend funcionando** - Sem Google OAuth (modo desenvolvimento)  
✅ **Frontend funcionando** - Rodando na porta 3001  
⚠️ **Login desabilitado** - Até configurar o Google OAuth  
✅ **Busca de animes** - Funcionando com dados mockados  
✅ **Catálogo** - Funcionando com dados mockados  

## Próximos Passos

1. Configure o arquivo `.env` com suas credenciais
2. Reinicie o servidor: `npm run dev`
3. O login com Google estará disponível!

---

**O projeto está funcionando! Acesse http://localhost:3001 para ver o Anime Watchers! 🎌**

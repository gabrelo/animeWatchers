const { createClient } = require('@supabase/supabase-js');

// Configurações do Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.warn('⚠️  Variáveis do Supabase não configuradas. Usando dados mockados.');
}

const supabase = supabaseUrl && supabaseServiceKey 
  ? createClient(supabaseUrl, supabaseServiceKey)
  : null;

// Funções para gerenciar usuários
const userService = {
  // Buscar ou criar usuário
  async findOrCreateUser(googleProfile) {
    if (!supabase) {
      // Retornar dados mockados se Supabase não estiver configurado
      return {
        id: googleProfile.id,
        google_id: googleProfile.id,
        email: googleProfile.emails[0].value,
        name: googleProfile.displayName,
        avatar_url: googleProfile.photos[0].value
      };
    }

    try {
      // Buscar usuário existente
      const { data: existingUser, error: findError } = await supabase
        .from('users')
        .select('*')
        .eq('google_id', googleProfile.id)
        .single();

      if (existingUser) {
        return existingUser;
      }

      // Criar novo usuário
      const { data: newUser, error: createError } = await supabase
        .from('users')
        .insert({
          google_id: googleProfile.id,
          email: googleProfile.emails[0].value,
          name: googleProfile.displayName,
          avatar_url: googleProfile.photos[0].value
        })
        .select()
        .single();

      if (createError) throw createError;
      return newUser;
    } catch (error) {
      console.error('Erro ao buscar/criar usuário:', error);
      throw error;
    }
  }
};

// Funções para gerenciar animes
const animeService = {
  // Buscar catálogo do usuário
  async getUserCatalog(userId) {
    if (!supabase) {
      // Retornar dados mockados
      return {
        watched: [
          { id: 1, title: 'Attack on Titan', status: 'completed', rating: 9 }
        ],
        faded: [
          { id: 2, title: 'Demon Slayer', status: 'dropped', episodes_watched: 3 }
        ]
      };
    }

    try {
      const { data, error } = await supabase
        .from('user_animes')
        .select('*')
        .eq('user_id', userId);

      if (error) throw error;

      const watched = data.filter(anime => anime.status === 'completed');
      const faded = data.filter(anime => anime.status === 'faded');

      return { watched, faded };
    } catch (error) {
      console.error('Erro ao buscar catálogo:', error);
      throw error;
    }
  },

  // Adicionar anime ao catálogo
  async addAnimeToCatalog(userId, animeData) {
    if (!supabase) {
      console.log('Adicionando anime ao catálogo (mockado):', animeData);
      return { message: 'Anime adicionado ao catálogo com sucesso' };
    }

    try {
      const { data, error } = await supabase
        .from('user_animes')
        .insert({
          user_id: userId,
          anime_id: animeData.animeId,
          title: animeData.title || 'Anime Desconhecido',
          status: animeData.status,
          rating: animeData.rating,
          episodes_watched: animeData.episodesWatched
        })
        .select();

      if (error) throw error;
      return data[0];
    } catch (error) {
      console.error('Erro ao adicionar anime:', error);
      throw error;
    }
  }
};

module.exports = {
  supabase,
  userService,
  animeService
};




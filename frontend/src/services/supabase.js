import { createClient } from '@supabase/supabase-js';

// Configurações do Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'your-supabase-url';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-supabase-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Funções para gerenciar o catálogo de animes
export const animeService = {
  // Buscar catálogo do usuário
  async getUserCatalog(userId) {
    const { data, error } = await supabase
      .from('user_animes')
      .select('*')
      .eq('user_id', userId);
    
    if (error) throw error;
    return data;
  },

  // Adicionar anime ao catálogo
  async addAnimeToCatalog(userId, animeData) {
    const { data, error } = await supabase
      .from('user_animes')
      .insert({
        user_id: userId,
        anime_id: animeData.id,
        title: animeData.title,
        status: animeData.status,
        rating: animeData.rating,
        episodes_watched: animeData.episodesWatched,
        image_url: animeData.image,
        description: animeData.description
      })
      .select();
    
    if (error) throw error;
    return data[0];
  },

  // Atualizar status do anime
  async updateAnimeStatus(userId, animeId, status, rating = null, episodesWatched = null) {
    const updateData = { status };
    if (rating !== null) updateData.rating = rating;
    if (episodesWatched !== null) updateData.episodes_watched = episodesWatched;

    const { data, error } = await supabase
      .from('user_animes')
      .update(updateData)
      .eq('user_id', userId)
      .eq('anime_id', animeId)
      .select();
    
    if (error) throw error;
    return data[0];
  },

  // Remover anime do catálogo
  async removeAnimeFromCatalog(userId, animeId) {
    const { error } = await supabase
      .from('user_animes')
      .delete()
      .eq('user_id', userId)
      .eq('anime_id', animeId);
    
    if (error) throw error;
  },

  // Buscar animes por status
  async getAnimesByStatus(userId, status) {
    const { data, error } = await supabase
      .from('user_animes')
      .select('*')
      .eq('user_id', userId)
      .eq('status', status);
    
    if (error) throw error;
    return data;
  }
};




// Placeholder Supabase client wrapper. Wire this up with real keys in env.

export interface ApiConfig {
  supabaseUrl: string;
  supabaseAnonKey: string;
}

export const createApiClient = (config: ApiConfig) => {
  return {
    config,
    // Add typed helpers here later.
  };
};

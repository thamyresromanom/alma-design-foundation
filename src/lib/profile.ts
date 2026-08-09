/** Perfil pessoal — "Minha ALMA". Preparado para funções futuras de astrologia. */
export type AlmaProfile = {
  name: string;
  preferred_name: string;
  birth_date: string; // ISO YYYY-MM-DD
  sun_sign: string; // calculado a partir de birth_date
  intention: string;
  /** Campos futuros de astrologia — opcionais, não exigidos hoje. */
  birth_time?: string;
  birth_city?: string;
};

export const emptyProfile: AlmaProfile = {
  name: "",
  preferred_name: "",
  birth_date: "",
  sun_sign: "",
  intention: "",
};

export const PROFILE_STORAGE_KEY = "alma:profile";

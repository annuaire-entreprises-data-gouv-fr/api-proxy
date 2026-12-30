// Keys are normalized RNE spellings : lowercase, without diacritics nor extra spaces
export const qualitesArtisan: Record<string, string> = {
  artisan: "Artisan",
  "artisan d'art": "Artisan en métier d'art",
  "artisan maitre": "Maître artisan",
  "artisan maitre d'art": "Maître artisan en métier d'art",
  "artisan maitre metiers d'art": "Maître artisan en métier d'art",
  "maitre artisan": "Maître artisan",
  "maitre artisan d'art": "Maître artisan en métier d'art",
  "maitre artisan metiers d'art": "Maître artisan en métier d'art",
  "titre artisan maitre": "Maître artisan",
  "titre maitre artisan": "Maître artisan",
  "titre maitre artisan metiers d'art": "Maître artisan en métier d'art",
};

// RNE values meaning that the person has no qualité
export const sansQualiteArtisan = ["", "sans qualification", "sans titre"];

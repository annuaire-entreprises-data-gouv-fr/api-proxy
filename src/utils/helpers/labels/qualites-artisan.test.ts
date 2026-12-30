import { libelleFromQualiteArtisan } from ".";

describe("libelleFromQualiteArtisan", () => {
  it.each([
    ["ARTISAN", "Artisan"],
    ["Artisan d'art", "Artisan en métier d'art"],
    ["titre artisan maître", "Maître artisan"],
    ["  Maître   Artisan  ", "Maître artisan"],
    ["TITRE MAITRE ARTISAN METIERS D'ART", "Maître artisan en métier d'art"],
  ])("maps RNE spelling %p to %p", (value, expected) => {
    expect(libelleFromQualiteArtisan(value)).toBe(expected);
  });

  it.each([undefined, null, "", " ", "Sans qualification", "SANS TITRE"])(
    "returns null when there is no qualité (%p)",
    (value) => {
      expect(libelleFromQualiteArtisan(value)).toBeNull();
    }
  );

  it("keeps unknown spellings unaltered", () => {
    expect(libelleFromQualiteArtisan("Compagnon")).toBe("Compagnon");
  });
});

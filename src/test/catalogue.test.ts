import { describe, expect, it } from 'vitest';
import { suggestFamilies } from '@/lib/catalogue';

const names = (query: string) => suggestFamilies(query).map((family) => family.id);

describe('Recherche d’objets : on tape, on trouve', () => {
  it('oriente une pendule vers les montres et l’horlogerie', () => {
    expect(names('une pendule')).toEqual(['montres']);
  });
  it('oriente des couverts vers l’argenterie et un vieux téléphone vers les curiosités', () => {
    expect(names('des couverts')).toEqual(['argenterie']);
    expect(names('un vieux téléphone')).toEqual(['curiosites']);
  });
  it('ne propose rien pour un mot inconnu ou une saisie vide', () => {
    expect(names('xyzzy')).toEqual([]);
    expect(names('  ')).toEqual([]);
  });
});

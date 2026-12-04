import { DomainError } from '../../shared/domain/domain-error.js';
import { InvalidRatingError } from './invalid-rating.error.js';
import { Rating } from './rating.value-object.js';

describe('Rating', () => {
  it.each([1, 3, 5])('should accept %d as a rating', (stars) => {
    expect(Rating.of(stars).toNumber()).toBe(stars);
  });

  it.each([0, 6, -1, 3.5, Number.NaN])(
    'should reject %s as a rating',
    (stars) => {
      expect(() => Rating.of(stars)).toThrow(InvalidRatingError);
    },
  );

  it('should explain the rule in a domain error', () => {
    expect(() => Rating.of(0)).toThrow(DomainError);
    expect(() => Rating.of(0)).toThrow(
      expect.objectContaining({
        name: 'InvalidRatingError',
        code: 'INVALID_RATING',
        message: 'Nota inválida: 0. Use um número inteiro de 1 a 5.',
      }),
    );
  });

  it('should be equal to another rating with the same stars', () => {
    expect(Rating.of(4).equals(Rating.of(4))).toBe(true);
    expect(Rating.of(4).equals(Rating.of(5))).toBe(false);
  });
});

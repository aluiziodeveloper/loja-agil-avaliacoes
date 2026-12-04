import { InvalidRatingError } from './invalid-rating.error.js';

const MIN_STARS = 1;
const MAX_STARS = 5;

/** A nota de uma avaliação: um número inteiro de estrelas, de 1 a 5 (RN-A1). */
export class Rating {
  private constructor(private readonly stars: number) {}

  static of(stars: number): Rating {
    if (!Rating.isValid(stars)) {
      throw new InvalidRatingError(stars);
    }
    return new Rating(stars);
  }

  private static isValid(stars: number): boolean {
    return Number.isInteger(stars) && stars >= MIN_STARS && stars <= MAX_STARS;
  }

  equals(other: Rating): boolean {
    return this.stars === other.stars;
  }

  toNumber(): number {
    return this.stars;
  }
}

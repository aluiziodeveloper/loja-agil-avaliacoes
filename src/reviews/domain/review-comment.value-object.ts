import { InvalidReviewCommentError } from './invalid-review-comment.error.js';

const MIN_SIZE = 10;
const MAX_SIZE = 500;

/** Separa o texto como a pessoa o enxerga: um emoji com tom de pele é um só. */
const characters = new Intl.Segmenter('pt-BR', { granularity: 'grapheme' });

/** O comentário de uma avaliação: de 10 a 500 caracteres, sem espaços nas pontas (RN-A2). */
export class ReviewComment {
  private constructor(private readonly text: string) {}

  static create(text: string): ReviewComment {
    const trimmed = text.trim();
    const size = ReviewComment.sizeOf(trimmed);
    if (size < MIN_SIZE || size > MAX_SIZE) {
      throw new InvalidReviewCommentError(size);
    }
    return new ReviewComment(trimmed);
  }

  private static sizeOf(text: string): number {
    return [...characters.segment(text)].length;
  }

  equals(other: ReviewComment): boolean {
    return this.text === other.text;
  }

  toString(): string {
    return this.text;
  }
}

import { InvalidReviewCommentError } from './invalid-review-comment.error.js';
import { ReviewComment } from './review-comment.value-object.js';

describe('ReviewComment', () => {
  it('should remove the spaces around the text', () => {
    const comment = ReviewComment.create('  Chegou antes do prazo.  ');

    expect(comment.toString()).toBe('Chegou antes do prazo.');
  });

  it.each([10, 500])('should accept a comment with %d characters', (size) => {
    const text = 'a'.repeat(size);

    expect(ReviewComment.create(text).toString()).toBe(text);
  });

  it.each([
    ['too short', 'a'.repeat(9)],
    ['too long', 'a'.repeat(501)],
    ['short once trimmed', '    Bom.      '],
  ])('should reject a comment that is %s', (_case, text) => {
    expect(() => ReviewComment.create(text)).toThrow(InvalidReviewCommentError);
  });

  it('should count each emoji as one character', () => {
    const tenThumbsUp = '👍🏽'.repeat(10);

    expect(ReviewComment.create(tenThumbsUp).toString()).toBe(tenThumbsUp);
    expect(() => ReviewComment.create('👍🏽'.repeat(9))).toThrow(
      InvalidReviewCommentError,
    );
  });

  it('should explain the rule in a domain error', () => {
    expect(() => ReviewComment.create('Bom.')).toThrow(
      expect.objectContaining({
        code: 'INVALID_REVIEW_COMMENT',
        message:
          'Comentário inválido: 4 caracteres. Use de 10 a 500, sem contar os espaços das pontas.',
      }),
    );
  });

  it('should be equal to another comment with the same text', () => {
    const comment = ReviewComment.create('Chegou antes do prazo.');

    expect(
      comment.equals(ReviewComment.create(' Chegou antes do prazo. ')),
    ).toBe(true);
    expect(
      comment.equals(ReviewComment.create('Chegou depois do prazo.')),
    ).toBe(false);
  });
});

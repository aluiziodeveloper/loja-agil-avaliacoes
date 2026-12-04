import { Rating } from './rating.value-object.js';
import { ReviewComment } from './review-comment.value-object.js';
import { Review } from './review.entity.js';
import { ReviewStatus } from './review-status.js';

const MUG = '019a6b7e-8c4d-7f3a-9b2e-5d1c0a4e7f61';
const ANA = '019a6b7f-0b1e-7c55-8d0a-3f6e2b9c4d12';

function submitMugReview(): Review {
  return Review.submit({
    productId: MUG,
    customerId: ANA,
    rating: Rating.of(4),
    comment: ReviewComment.create('A caneca chegou bem embalada.'),
  });
}

function approvedReview(): Review {
  const review = submitMugReview();
  review.approve();
  return review;
}

function rejectedReview(): Review {
  const review = submitMugReview();
  review.reject();
  return review;
}

describe('Review', () => {
  describe('submit', () => {
    it('should start pending, waiting for moderation (RN-A4)', () => {
      expect(submitMugReview().toSnapshot()).toEqual({
        id: expect.any(String),
        productId: MUG,
        customerId: ANA,
        rating: 4,
        comment: 'A caneca chegou bem embalada.',
        status: ReviewStatus.PENDING,
      });
    });

    it('should give each review its own identity', () => {
      const first = submitMugReview();
      const second = submitMugReview();

      expect(first.equals(second)).toBe(false);
      expect(first.equals(first)).toBe(true);
    });
  });

  describe('moderation', () => {
    it('should approve a pending review', () => {
      expect(approvedReview().toSnapshot().status).toBe(ReviewStatus.APPROVED);
    });

    it('should reject a pending review', () => {
      expect(rejectedReview().toSnapshot().status).toBe(ReviewStatus.REJECTED);
    });

    it.each([
      ['approve an approved', approvedReview, 'approve'],
      ['reject an approved', approvedReview, 'reject'],
      ['approve a rejected', rejectedReview, 'approve'],
      ['reject a rejected', rejectedReview, 'reject'],
    ] as const)('should not %s review', (_case, moderated, action) => {
      const review = moderated();

      expect(() => review[action]()).toThrow(
        expect.objectContaining({
          code: 'REVIEW_NOT_PENDING',
          message: 'Esta avaliação já foi moderada.',
        }),
      );
    });
  });

  describe('edit', () => {
    it('should change a rejected review and send it back to moderation', () => {
      const review = rejectedReview();

      review.edit(
        Rating.of(5),
        ReviewComment.create('Trocaram a caneca rápido.'),
      );

      expect(review.toSnapshot()).toMatchObject({
        rating: 5,
        comment: 'Trocaram a caneca rápido.',
        status: ReviewStatus.PENDING,
      });
    });

    it('should not change an approved review (RN-A4)', () => {
      const review = approvedReview();
      const before = review.toSnapshot();

      expect(() =>
        review.edit(Rating.of(1), ReviewComment.create('Mudei de ideia.')),
      ).toThrow(
        expect.objectContaining({
          code: 'APPROVED_REVIEW_LOCKED',
          message: 'Uma avaliação aprovada não pode mais mudar.',
        }),
      );
      expect(review.toSnapshot()).toEqual(before);
    });
  });
});

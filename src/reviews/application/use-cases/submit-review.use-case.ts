import { Rating } from '../../domain/rating.value-object.js';
import { ReviewComment } from '../../domain/review-comment.value-object.js';
import { Review } from '../../domain/review.entity.js';
import { ReviewAlreadyExistsError } from '../errors/review-already-exists.error.js';
import type { ReviewRepository } from '../ports/review.repository.js';
import { toReviewOutput, type ReviewOutput } from '../review-output.js';

export type SubmitReviewInput = {
  productId: string;
  customerId: string;
  rating: number;
  comment: string;
};

/** Um cliente avalia um produto. */
export class SubmitReviewUseCase {
  constructor(private readonly reviews: ReviewRepository) {}

  async execute(input: SubmitReviewInput): Promise<ReviewOutput> {
    const rating = Rating.of(input.rating);
    const comment = ReviewComment.create(input.comment);
    await this.ensureFirstReview(input.customerId, input.productId);

    const review = Review.submit({
      productId: input.productId,
      customerId: input.customerId,
      rating,
      comment,
    });
    await this.reviews.save(review);
    return toReviewOutput(review);
  }

  /** Um cliente avalia cada produto uma única vez (RN-A3). */
  private async ensureFirstReview(
    customerId: string,
    productId: string,
  ): Promise<void> {
    const existing = await this.reviews.findByCustomerAndProduct(
      customerId,
      productId,
    );
    if (existing) {
      throw new ReviewAlreadyExistsError();
    }
  }
}

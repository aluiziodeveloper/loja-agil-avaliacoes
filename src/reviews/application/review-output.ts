import type { Review } from '../domain/review.entity.js';

/** O que sai do caso de uso: só dados, nunca a entidade. */
export type ReviewOutput = {
  id: string;
  productId: string;
  customerId: string;
  rating: number;
  comment: string;
  status: string;
};

export function toReviewOutput(review: Review): ReviewOutput {
  const { id, productId, customerId, rating, comment, status } =
    review.toSnapshot();
  return { id, productId, customerId, rating, comment, status };
}

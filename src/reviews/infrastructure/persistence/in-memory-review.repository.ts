import type { ReviewRepository } from '../../application/ports/review.repository.js';
import type { Review } from '../../domain/review.entity.js';

/** O adaptador em memória: um Map no lugar do banco, guardado pelo id. */
export class InMemoryReviewRepository implements ReviewRepository {
  private readonly reviews = new Map<string, Review>();

  async save(review: Review): Promise<void> {
    this.reviews.set(review.id, review);
  }

  async findByCustomerAndProduct(
    customerId: string,
    productId: string,
  ): Promise<Review | null> {
    const found = [...this.reviews.values()].find((review) => {
      const snapshot = review.toSnapshot();
      return (
        snapshot.customerId === customerId && snapshot.productId === productId
      );
    });
    return found ?? null;
  }
}

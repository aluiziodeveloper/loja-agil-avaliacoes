import type { Review } from '../../domain/review.entity.js';

/**
 * A porta: o que o caso de uso precisa para guardar e achar avaliações. É uma
 * classe abstrata, e não uma interface, para servir de token no Nest (aula 7).
 */
export abstract class ReviewRepository {
  abstract save(review: Review): Promise<void>;
  abstract findByCustomerAndProduct(
    customerId: string,
    productId: string,
  ): Promise<Review | null>;
}

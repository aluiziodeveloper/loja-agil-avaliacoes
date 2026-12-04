import { InMemoryReviewRepository } from '../../infrastructure/persistence/in-memory-review.repository.js';
import { ReviewAlreadyExistsError } from '../errors/review-already-exists.error.js';
import {
  SubmitReviewUseCase,
  type SubmitReviewInput,
} from './submit-review.use-case.js';

const MUG = '019a6b7e-8c4d-7f3a-9b2e-5d1c0a4e7f61';
const SHIRT = '019a6b7e-9d2f-7a10-8c3b-6e2d1f5a8b70';
const ANA = '019a6b7f-0b1e-7c55-8d0a-3f6e2b9c4d12';
const BRUNO = '019a6b7f-1c2d-7e66-9a1b-4a7f3c0d5e23';

const anaRatesTheMug: SubmitReviewInput = {
  productId: MUG,
  customerId: ANA,
  rating: 4,
  comment: 'A caneca chegou bem embalada.',
};

describe('SubmitReviewUseCase', () => {
  let reviews: InMemoryReviewRepository;
  let submitReview: SubmitReviewUseCase;

  beforeEach(() => {
    reviews = new InMemoryReviewRepository();
    submitReview = new SubmitReviewUseCase(reviews);
  });

  it('should submit a pending review', async () => {
    const output = await submitReview.execute(anaRatesTheMug);

    expect(output).toEqual({
      id: expect.any(String),
      productId: MUG,
      customerId: ANA,
      rating: 4,
      comment: 'A caneca chegou bem embalada.',
      status: 'PENDING',
    });
  });

  it('should store the review', async () => {
    const output = await submitReview.execute(anaRatesTheMug);

    const stored = await reviews.findByCustomerAndProduct(ANA, MUG);
    expect(stored?.toSnapshot()).toEqual(output);
  });

  it('should reject a second review of the same product (RN-A3)', async () => {
    await submitReview.execute(anaRatesTheMug);

    const second = submitReview.execute({ ...anaRatesTheMug, rating: 1 });

    await expect(second).rejects.toThrow(ReviewAlreadyExistsError);
    await expect(second).rejects.toMatchObject({
      code: 'REVIEW_ALREADY_EXISTS',
      message: 'Este cliente já avaliou este produto.',
    });
  });

  it.each([
    ['another product', { productId: SHIRT }],
    ['another customer', { customerId: BRUNO }],
  ])('should accept a review of %s', async (_case, change) => {
    await submitReview.execute(anaRatesTheMug);

    const output = await submitReview.execute({ ...anaRatesTheMug, ...change });

    expect(output.status).toBe('PENDING');
  });

  it('should store nothing when the rating is invalid', async () => {
    await expect(
      submitReview.execute({ ...anaRatesTheMug, rating: 7 }),
    ).rejects.toThrow(expect.objectContaining({ code: 'INVALID_RATING' }));

    expect(await reviews.findByCustomerAndProduct(ANA, MUG)).toBeNull();
  });
});

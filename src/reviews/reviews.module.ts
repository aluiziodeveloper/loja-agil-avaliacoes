import { Module } from '@nestjs/common';
import { ReviewRepository } from './application/ports/review.repository.js';
import { SubmitReviewUseCase } from './application/use-cases/submit-review.use-case.js';
import { SubmitReviewController } from './infrastructure/http/submit-review.controller.js';
import { InMemoryReviewRepository } from './infrastructure/persistence/in-memory-review.repository.js';

@Module({
  controllers: [SubmitReviewController],
  providers: [
    // Quem pedir a porta recebe o adaptador em memória.
    { provide: ReviewRepository, useClass: InMemoryReviewRepository },
    // O caso de uso não tem decorators: o Nest só o constrói.
    {
      provide: SubmitReviewUseCase,
      useFactory: (reviews: ReviewRepository) =>
        new SubmitReviewUseCase(reviews),
      inject: [ReviewRepository],
    },
  ],
})
export class ReviewsModule {}

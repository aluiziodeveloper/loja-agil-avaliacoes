import {
  Body,
  Controller,
  Inject,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import type { ReviewOutput } from '../../application/review-output.js';
import { SubmitReviewUseCase } from '../../application/use-cases/submit-review.use-case.js';

type SubmitReviewBody = {
  customerId: string;
  rating: number;
  comment: string;
};

@Controller('products/:productId/reviews')
export class SubmitReviewController {
  constructor(
    @Inject(SubmitReviewUseCase)
    private readonly submitReview: SubmitReviewUseCase,
  ) {}

  @Post()
  async handle(
    @Param('productId', ParseUUIDPipe) productId: string,
    @Body() body: SubmitReviewBody,
  ): Promise<ReviewOutput> {
    return this.submitReview.execute({
      productId,
      customerId: body.customerId,
      rating: body.rating,
      comment: body.comment,
    });
  }
}

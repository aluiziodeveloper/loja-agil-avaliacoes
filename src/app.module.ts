import { Module } from '@nestjs/common';
import { ReviewsModule } from './reviews/reviews.module.js';

@Module({
  imports: [ReviewsModule],
})
export class AppModule {}

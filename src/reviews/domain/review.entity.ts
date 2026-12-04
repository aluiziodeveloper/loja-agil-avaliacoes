import { randomUUIDv7 } from 'node:crypto';
import { ApprovedReviewLockedError } from './approved-review-locked.error.js';
import type { Rating } from './rating.value-object.js';
import type { ReviewComment } from './review-comment.value-object.js';
import { ReviewNotPendingError } from './review-not-pending.error.js';
import { ReviewStatus } from './review-status.js';

type ReviewProps = {
  productId: string;
  customerId: string;
  rating: Rating;
  comment: ReviewComment;
  status: ReviewStatus;
};

export type SubmitReviewProps = Omit<ReviewProps, 'status'>;

export type ReviewSnapshot = {
  id: string;
  productId: string;
  customerId: string;
  rating: number;
  comment: string;
  status: ReviewStatus;
};

/** A avaliação de um produto por um cliente. É a raiz do agregado. */
export class Review {
  private constructor(
    readonly id: string,
    private props: ReviewProps,
  ) {}

  /** Toda avaliação nasce pendente, à espera da moderação (RN-A4). */
  static submit(props: SubmitReviewProps): Review {
    return new Review(randomUUIDv7(), {
      ...props,
      status: ReviewStatus.PENDING,
    });
  }

  approve(): void {
    this.ensurePending();
    this.props = { ...this.props, status: ReviewStatus.APPROVED };
  }

  reject(): void {
    this.ensurePending();
    this.props = { ...this.props, status: ReviewStatus.REJECTED };
  }

  /** Mudou a nota ou o texto: a avaliação volta para a moderação. */
  edit(rating: Rating, comment: ReviewComment): void {
    if (this.props.status === ReviewStatus.APPROVED) {
      throw new ApprovedReviewLockedError();
    }
    this.props = {
      ...this.props,
      rating,
      comment,
      status: ReviewStatus.PENDING,
    };
  }

  equals(other: Review): boolean {
    return this.id === other.id;
  }

  toSnapshot(): ReviewSnapshot {
    const { productId, customerId, rating, comment, status } = this.props;
    return {
      id: this.id,
      productId,
      customerId,
      rating: rating.toNumber(),
      comment: comment.toString(),
      status,
    };
  }

  private ensurePending(): void {
    if (this.props.status !== ReviewStatus.PENDING) {
      throw new ReviewNotPendingError();
    }
  }
}

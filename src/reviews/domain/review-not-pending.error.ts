import { DomainError } from '../../shared/domain/domain-error.js';

export class ReviewNotPendingError extends DomainError {
  readonly code = 'REVIEW_NOT_PENDING';

  constructor() {
    super('Esta avaliação já foi moderada.');
  }
}

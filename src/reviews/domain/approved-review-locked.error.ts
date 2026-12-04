import { DomainError } from '../../shared/domain/domain-error.js';

export class ApprovedReviewLockedError extends DomainError {
  readonly code = 'APPROVED_REVIEW_LOCKED';

  constructor() {
    super('Uma avaliação aprovada não pode mais mudar.');
  }
}

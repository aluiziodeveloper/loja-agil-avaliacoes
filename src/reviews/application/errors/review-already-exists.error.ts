import { DomainError } from '../../../shared/domain/domain-error.js';

export class ReviewAlreadyExistsError extends DomainError {
  readonly code = 'REVIEW_ALREADY_EXISTS';

  constructor() {
    super('Este cliente já avaliou este produto.');
  }
}

import { DomainError } from '../../shared/domain/domain-error.js';

export class InvalidRatingError extends DomainError {
  readonly code = 'INVALID_RATING';

  constructor(stars: number) {
    super(`Nota inválida: ${stars}. Use um número inteiro de 1 a 5.`);
  }
}

import { DomainError } from '../../shared/domain/domain-error.js';

export class InvalidReviewCommentError extends DomainError {
  readonly code = 'INVALID_REVIEW_COMMENT';

  constructor(size: number) {
    super(
      `Comentário inválido: ${size} caracteres. Use de 10 a 500, sem contar os espaços das pontas.`,
    );
  }
}

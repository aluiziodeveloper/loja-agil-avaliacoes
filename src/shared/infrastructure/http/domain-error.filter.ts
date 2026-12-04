import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import type { FastifyReply } from 'fastify';
import { DomainError } from '../../domain/domain-error.js';

/** Os códigos que não são dado inválido, e sim conflito com o que já existe. */
const CONFLICTS = new Set(['REVIEW_ALREADY_EXISTS']);

/** Traduz um erro de negócio em resposta HTTP: 409 no conflito, 400 no resto. */
@Catch(DomainError)
export class DomainErrorFilter implements ExceptionFilter {
  catch(error: DomainError, host: ArgumentsHost): void {
    const status = CONFLICTS.has(error.code)
      ? HttpStatus.CONFLICT
      : HttpStatus.BAD_REQUEST;
    const reply = host.switchToHttp().getResponse<FastifyReply>();
    void reply
      .status(status)
      .send({ error: { code: error.code, message: error.message } });
  }
}

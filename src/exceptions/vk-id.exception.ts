import { HttpException, HttpStatus } from '@nestjs/common';
import { VkIdErrorCode } from '../types';

/**
 * Кастомное исключение для ошибок VK ID API
 */
export class VkIdException extends HttpException {
  constructor(
    public readonly errorCode: VkIdErrorCode | string,
    public readonly errorDescription: string,
    statusCode: HttpStatus,
    public readonly state?: string,
  ) {
    super(
      {
        message: errorDescription,
        code: errorCode,
        state,
      },
      statusCode,
    );
  }

  /**
   * Создает исключение из ответа API VK ID
   *
   * @param error - Объект ошибки от API
   * @returns VkIdException
   */
  static fromApiError(error: { error: string; error_description: string; state?: string }): VkIdException {
    const errorCode = error.error as VkIdErrorCode;
    const statusCode = VkIdException.getHttpStatus(errorCode);

    return new VkIdException(errorCode, error.error_description, statusCode, error.state);
  }

  /**
   * Маппинг кодов ошибок VK ID на HTTP статусы
   *
   * @param errorCode - Код ошибки VK ID
   * @returns HTTP статус код
   */
  static getHttpStatus(errorCode: VkIdErrorCode | string): HttpStatus {
    const statusMap: Record<VkIdErrorCode, HttpStatus> = {
      invalid_token: HttpStatus.UNAUTHORIZED,
      access_denied: HttpStatus.FORBIDDEN,
      server_error: HttpStatus.SERVICE_UNAVAILABLE,
      temporarily_unavailable: HttpStatus.SERVICE_UNAVAILABLE,
      slow_down: HttpStatus.TOO_MANY_REQUESTS,
      invalid_client: HttpStatus.BAD_REQUEST,
      login_required: HttpStatus.UNAUTHORIZED,
      interaction_required: HttpStatus.BAD_REQUEST,
    };

    return statusMap[errorCode as VkIdErrorCode] || HttpStatus.INTERNAL_SERVER_ERROR;
  }

  /**
   * Получить сообщение об ошибке на русском языке
   *
   * @param errorCode - Код ошибки
   * @returns Сообщение на русском
   */
  static getRussianMessage(errorCode: VkIdErrorCode | string): string {
    const messages: Record<string, string> = {
      invalid_token: 'Недействительный или истекший токен',
      access_denied: 'Доступ запрещен',
      server_error: 'Ошибка сервера',
      temporarily_unavailable: 'Сервис временно недоступен',
      slow_down: 'Превышен лимит запросов',
      invalid_client: 'Неверный идентификатор приложения',
      login_required: 'Требуется вход в систему',
      interaction_required: 'Требуется взаимодействие с пользователем',
    };

    return messages[errorCode] || 'Неизвестная ошибка';
  }

  /**
   * Получить сообщение об ошибке на английском языке
   *
   * @param errorCode - Код ошибки
   * @returns Сообщение на английском
   */
  static getEnglishMessage(errorCode: VkIdErrorCode | string): string {
    const messages: Record<string, string> = {
      invalid_token: 'Invalid or expired token',
      access_denied: 'Access denied',
      server_error: 'Server error',
      temporarily_unavailable: 'Service temporarily unavailable',
      slow_down: 'Rate limit exceeded',
      invalid_client: 'Invalid client identifier',
      login_required: 'Login required',
      interaction_required: 'User interaction required',
    };

    return messages[errorCode] || 'Unknown error';
  }
}

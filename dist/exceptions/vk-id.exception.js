"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VkIdException = void 0;
const common_1 = require("@nestjs/common");
class VkIdException extends common_1.HttpException {
    constructor(errorCode, errorDescription, statusCode, state) {
        super({
            message: errorDescription,
            code: errorCode,
            state,
        }, statusCode);
        this.errorCode = errorCode;
        this.errorDescription = errorDescription;
        this.state = state;
    }
    static fromApiError(error) {
        const errorCode = error.error;
        const statusCode = VkIdException.getHttpStatus(errorCode);
        return new VkIdException(errorCode, error.error_description, statusCode, error.state);
    }
    static getHttpStatus(errorCode) {
        const statusMap = {
            invalid_token: common_1.HttpStatus.UNAUTHORIZED,
            access_denied: common_1.HttpStatus.FORBIDDEN,
            server_error: common_1.HttpStatus.SERVICE_UNAVAILABLE,
            temporarily_unavailable: common_1.HttpStatus.SERVICE_UNAVAILABLE,
            slow_down: common_1.HttpStatus.TOO_MANY_REQUESTS,
            invalid_client: common_1.HttpStatus.BAD_REQUEST,
            login_required: common_1.HttpStatus.UNAUTHORIZED,
            interaction_required: common_1.HttpStatus.BAD_REQUEST,
        };
        return statusMap[errorCode] || common_1.HttpStatus.INTERNAL_SERVER_ERROR;
    }
    static getRussianMessage(errorCode) {
        const messages = {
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
    static getEnglishMessage(errorCode) {
        const messages = {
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
exports.VkIdException = VkIdException;
//# sourceMappingURL=vk-id.exception.js.map
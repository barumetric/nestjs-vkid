import { HttpException, HttpStatus } from '@nestjs/common';
import { VkIdErrorCode } from '../types';
export declare class VkIdException extends HttpException {
    readonly errorCode: VkIdErrorCode | string;
    readonly errorDescription: string;
    readonly state?: string | undefined;
    constructor(errorCode: VkIdErrorCode | string, errorDescription: string, statusCode: HttpStatus, state?: string | undefined);
    static fromApiError(error: {
        error: string;
        error_description: string;
        state?: string;
    }): VkIdException;
    static getHttpStatus(errorCode: VkIdErrorCode | string): HttpStatus;
    static getRussianMessage(errorCode: VkIdErrorCode | string): string;
    static getEnglishMessage(errorCode: VkIdErrorCode | string): string;
}

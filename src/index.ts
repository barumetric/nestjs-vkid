/**
 * NestJS модуль для интеграции с VK ID API
 *
 * @packageDocumentation
 */

// Core exports
export { VkIdModule } from './vk-id.module';
export { VkIdService } from './vk-id.service';
export { VkIdHttpClient } from './core/http';

// Common
export * from './interfaces';
export * from './types';

// DTO
export * from './dto';

// Utils
export * from './utils';

// Exceptions
export * from './exceptions';

// Constants
export * from './core/config';

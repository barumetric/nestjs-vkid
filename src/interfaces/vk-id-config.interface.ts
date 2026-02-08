import { ModuleMetadata, Type, FactoryProvider } from '@nestjs/common';

/**
 * Symbol для инъекции опций конфигурации VK ID
 */
export const VkIdOptionsSymbol = Symbol('VkIdOptionsSymbol');

/**
 * Опции конфигурации модуля VK ID
 */
export interface VkIdModuleOptions {
  /**
   * Идентификатор приложения (client_id)
   */
  clientId: string;

  /**
   * URL для перенаправления после авторизации
   */
  redirectUri: string;

  /**
   * Базовый URL VK ID API (опционально, по умолчанию 'https://id.vk.ru')
   */
  baseUrl?: string;

  /**
   * Прокси-URL для отправки запросов к API VK ID (опционально)
   * Используется в случаях, когда требуется направлять HTTP/HTTPS-запросы через прокси-сервер.
   * Например: http://127.0.0.1:8080
   */
  proxyUrl?: string;
}

/**
 * Опции для асинхронной конфигурации модуля
 */
export interface VkIdModuleAsyncOptions
  extends Pick<ModuleMetadata, 'imports'>,
    Pick<FactoryProvider<VkIdModuleOptions>, 'useFactory' | 'inject'> {
  /**
   * Класс для использования в качестве фабрики
   */
  useClass?: Type<VkIdModuleOptionsFactory>;

  /**
   * Существующий провайдер для использования в качестве фабрики
   */
  useExisting?: Type<VkIdModuleOptionsFactory>;
}

/**
 * Фабрика для создания опций конфигурации
 */
export interface VkIdModuleOptionsFactory {
  createVkIdOptions(): Promise<VkIdModuleOptions> | VkIdModuleOptions;
}

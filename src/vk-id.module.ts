import { DynamicModule, Global, Module, Provider } from '@nestjs/common';
import { HttpModule, HttpService } from '@nestjs/axios';
import { VkIdService } from './vk-id.service';
import { VkIdHttpClient } from './core/http';
import {
  VkIdModuleOptions,
  VkIdModuleAsyncOptions,
  VkIdModuleOptionsFactory,
  VkIdOptionsSymbol,
} from './interfaces';

/**
 * Модуль для работы с VK ID API
 */
@Global()
@Module({})
export class VkIdModule {
  /**
   * Регистрация модуля с синхронной конфигурацией
   *
   * @param options - Опции конфигурации модуля
   * @returns Динамический модуль
   */
  static forRoot(options: VkIdModuleOptions): DynamicModule {
    return {
      module: VkIdModule,
      imports: [HttpModule],
      providers: [
        { provide: VkIdOptionsSymbol, useValue: options },
        {
          provide: VkIdHttpClient,
          useFactory: (httpService: HttpService, config: VkIdModuleOptions) =>
            new VkIdHttpClient(httpService, config),
          inject: [HttpService, VkIdOptionsSymbol],
        },
        VkIdService,
      ],
      exports: [VkIdService, VkIdHttpClient],
      global: true,
    };
  }

  /**
   * Регистрация модуля с асинхронной конфигурацией
   *
   * @param options - Опции асинхронной конфигурации
   * @returns Динамический модуль
   */
  static forRootAsync(options: VkIdModuleAsyncOptions): DynamicModule {
    const providers: Provider[] = [];

    if (options.useFactory) {
      providers.push({
        provide: VkIdOptionsSymbol,
        useFactory: options.useFactory,
        inject: options.inject || [],
      });
    } else if (options.useClass) {
      providers.push({
        provide: VkIdOptionsSymbol,
        useFactory: async (optionsFactory: VkIdModuleOptionsFactory) =>
          await optionsFactory.createVkIdOptions(),
        inject: [options.useClass],
      });
      providers.push({
        provide: options.useClass,
        useClass: options.useClass,
      });
    } else if (options.useExisting) {
      providers.push({
        provide: VkIdOptionsSymbol,
        useFactory: async (optionsFactory: VkIdModuleOptionsFactory) =>
          await optionsFactory.createVkIdOptions(),
        inject: [options.useExisting],
      });
    }

    providers.push({
      provide: VkIdHttpClient,
      useFactory: (httpService: HttpService, config: VkIdModuleOptions) =>
        new VkIdHttpClient(httpService, config),
      inject: [HttpService, VkIdOptionsSymbol],
    });

    return {
      module: VkIdModule,
      imports: [HttpModule, ...(options.imports || [])],
      providers: [...providers, VkIdService],
      exports: [VkIdService, VkIdHttpClient],
      global: true,
    };
  }
}

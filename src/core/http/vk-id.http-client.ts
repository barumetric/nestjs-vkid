import { Inject, Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';
import { VkIdModuleOptions, VkIdOptionsSymbol } from '../../interfaces';
import { VK_ID_CONSTANTS } from '../../core/config';
import { VkIdException } from '../../exceptions';
import { VkIdError } from '../../types';

/**
 * HTTP клиент для работы с VK ID API
 * Инкапсулирует всю логику HTTP запросов
 */
@Injectable()
export class VkIdHttpClient {
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    @Inject(VkIdOptionsSymbol) private readonly config: VkIdModuleOptions,
  ) {
    this.baseUrl = config.baseUrl || VK_ID_CONSTANTS.BASE_URL;
  }

  /**
   * Выполняет POST запрос к VK ID API
   *
   * @param url - Относительный URL эндпоинта
   * @param data - Данные для отправки (будут преобразованы в URLSearchParams)
   * @returns Promise с данными ответа
   * @throws VkIdException при ошибках API
   */
  public async post<T = any>(url: string, data: Record<string, string>): Promise<T> {
    const fullUrl = this.buildUrl(url);
    const body = this.buildBody(data);

    try {
      const response = await firstValueFrom(
        this.httpService.post<T>(fullUrl, body, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  /**
   * Выполняет GET запрос к VK ID API
   *
   * @param url - Относительный URL эндпоинта
   * @param params - Query параметры
   * @returns Promise с данными ответа
   * @throws VkIdException при ошибках API
   */
  public async get<T = any>(url: string, params?: Record<string, string>): Promise<T> {
    const fullUrl = this.buildUrl(url, params);

    try {
      const response = await firstValueFrom(
        this.httpService.get<T>(fullUrl, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  /**
   * Строит полный URL для запроса
   *
   * @param url - Относительный URL
   * @param params - Query параметры (опционально)
   * @returns Полный URL
   */
  private buildUrl(url: string, params?: Record<string, string>): string {
    let fullUrl = `${this.baseUrl}${url}`;

    if (params && Object.keys(params).length > 0) {
      const queryParams = new URLSearchParams(params);
      fullUrl += `?${queryParams.toString()}`;
    }

    return fullUrl;
  }

  /**
   * Преобразует объект данных в строку для application/x-www-form-urlencoded
   *
   * @param data - Объект с данными
   * @returns Строка URLSearchParams
   */
  private buildBody(data: Record<string, string>): string {
    return new URLSearchParams(data).toString();
  }

  /**
   * Обрабатывает ошибки от API
   *
   * @param error - Ошибка от axios
   * @throws VkIdException
   */
  private handleError(error: unknown): never {
    if (error instanceof AxiosError && error.response?.data) {
      const apiError = error.response.data as VkIdError;
      if (apiError.error && apiError.error_description) {
        throw VkIdException.fromApiError(apiError);
      }
    }

    // Если это не ошибка API, пробрасываем дальше
    throw error;
  }
}

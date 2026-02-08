import { Injectable, Inject } from '@nestjs/common';
import {
  VkIdTokens,
  VkIdRefreshTokens,
  VkIdUserInfo,
  VkIdPublicUserInfo,
  VkIdUserInfoResponse,
  VkIdPublicUserInfoResponse,
  VkIdRevokeResponse,
} from './types';
import { VkIdHttpClient } from './core/http';
import { VK_ID_CONSTANTS } from './core/config';
import { VkIdModuleOptions, VkIdOptionsSymbol } from './interfaces';

/**
 * Сервис для работы с VK ID API
 */
@Injectable()
export class VkIdService {
  private readonly clientId: string;
  private readonly redirectUri: string;

  constructor(
    private readonly httpClient: VkIdHttpClient,
    @Inject(VkIdOptionsSymbol) private readonly options: VkIdModuleOptions,
  ) {
    this.clientId = options.clientId;
    this.redirectUri = options.redirectUri;
  }

  /**
   * Обмен кода авторизации на токены
   *
   * @param code - Код авторизации, полученный после редиректа
   * @param codeVerifier - code_verifier, сгенерированный на фронтенде
   * @param deviceId - Идентификатор устройства, полученный вместе с кодом
   * @param state - Строка состояния, должна совпадать с отправленной
   * @returns Объект с токенами и информацией о пользователе
   * @throws VkIdException при ошибках API
   */
  async exchangeCodeForTokens(
    code: string,
    codeVerifier: string,
    deviceId: string,
    state: string,
  ): Promise<VkIdTokens> {
    return this.httpClient.post<VkIdTokens>(VK_ID_CONSTANTS.ENDPOINTS.TOKEN.replace(VK_ID_CONSTANTS.BASE_URL, ''), {
      grant_type: 'authorization_code',
      code_verifier: codeVerifier,
      redirect_uri: this.redirectUri,
      code: code,
      client_id: this.clientId,
      device_id: deviceId,
      state: state,
    });
  }

  /**
   * Обновление Access token через Refresh token
   *
   * @param refreshToken - Refresh token для обмена
   * @param deviceId - Идентификатор устройства
   * @param state - Строка состояния
   * @param scope - Опциональный список прав доступа
   * @returns Новая пара токенов
   * @throws VkIdException при ошибках API
   */
  async refreshAccessToken(
    refreshToken: string,
    deviceId: string,
    state: string,
    scope?: string,
  ): Promise<VkIdRefreshTokens> {
    const data: Record<string, string> = {
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
      client_id: this.clientId,
      device_id: deviceId,
      state: state,
    };

    if (scope) {
      data.scope = scope;
    }

    return this.httpClient.post<VkIdRefreshTokens>(
      VK_ID_CONSTANTS.ENDPOINTS.TOKEN.replace(VK_ID_CONSTANTS.BASE_URL, ''),
      data,
    );
  }

  /**
   * Получение данных пользователя (немаскированных)
   *
   * @param accessToken - Access token пользователя
   * @returns Данные пользователя
   * @throws VkIdException при ошибках API
   */
  async getUserInfo(accessToken: string): Promise<VkIdUserInfo> {
    const response = await this.httpClient.post<VkIdUserInfoResponse>(
      VK_ID_CONSTANTS.ENDPOINTS.USER_INFO.replace(VK_ID_CONSTANTS.BASE_URL, ''),
      {
        client_id: this.clientId,
        access_token: accessToken,
      },
    );

    return response.user;
  }

  /**
   * Получение публичных (маскированных) данных пользователя
   *
   * @param idToken - ID token (JWT) пользователя
   * @returns Публичные данные пользователя
   * @throws VkIdException при ошибках API
   */
  async getPublicUserInfo(idToken: string): Promise<VkIdPublicUserInfo> {
    const response = await this.httpClient.post<VkIdPublicUserInfoResponse>(
      VK_ID_CONSTANTS.ENDPOINTS.PUBLIC_INFO.replace(VK_ID_CONSTANTS.BASE_URL, ''),
      {
        client_id: this.clientId,
        id_token: idToken,
      },
    );

    return response.user;
  }

  /**
   * Выход из аккаунта
   *
   * @param accessToken - Access token текущей сессии
   * @returns true если выход выполнен успешно
   * @throws VkIdException при ошибках API
   */
  async logout(accessToken: string): Promise<boolean> {
    const response = await this.httpClient.post<VkIdRevokeResponse>(
      VK_ID_CONSTANTS.ENDPOINTS.LOGOUT.replace(VK_ID_CONSTANTS.BASE_URL, ''),
      {
        client_id: this.clientId,
        access_token: accessToken,
      },
    );

    return response.response === 1;
  }

  /**
   * Отзыв разрешений доступа
   *
   * @param accessToken - Access token пользователя
   * @returns true если разрешения отозваны успешно
   * @throws VkIdException при ошибках API
   */
  async revokePermissions(accessToken: string): Promise<boolean> {
    const response = await this.httpClient.post<VkIdRevokeResponse>(
      VK_ID_CONSTANTS.ENDPOINTS.REVOKE.replace(VK_ID_CONSTANTS.BASE_URL, ''),
      {
        client_id: this.clientId,
        access_token: accessToken,
      },
    );

    return response.response === 1;
  }
}

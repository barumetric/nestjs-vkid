import {
  VkIdTokens,
  VkIdRefreshTokens,
  VkIdUserInfo,
  VkIdPublicUserInfo,
} from '../types';

/**
 * Интерфейс сервиса VK ID
 */
export interface IVkIdService {
  /**
   * Обмен кода авторизации на токены
   *
   * @param code - Код авторизации, полученный после редиректа
   * @param codeVerifier - code_verifier, сгенерированный на фронтенде
   * @param deviceId - Идентификатор устройства, полученный вместе с кодом
   * @param state - Строка состояния, должна совпадать с отправленной
   * @returns Объект с токенами и информацией о пользователе
   */
  exchangeCodeForTokens(
    code: string,
    codeVerifier: string,
    deviceId: string,
    state: string,
  ): Promise<VkIdTokens>;

  /**
   * Обновление Access token через Refresh token
   *
   * @param refreshToken - Refresh token для обмена
   * @param deviceId - Идентификатор устройства
   * @param state - Строка состояния
   * @param scope - Опциональный список прав доступа
   * @returns Новая пара токенов
   */
  refreshAccessToken(
    refreshToken: string,
    deviceId: string,
    state: string,
    scope?: string,
  ): Promise<VkIdRefreshTokens>;

  /**
   * Получение данных пользователя (немаскированных)
   *
   * @param accessToken - Access token пользователя
   * @returns Данные пользователя
   */
  getUserInfo(accessToken: string): Promise<VkIdUserInfo>;

  /**
   * Получение публичных (маскированных) данных пользователя
   *
   * @param idToken - ID token (JWT) пользователя
   * @returns Публичные данные пользователя
   */
  getPublicUserInfo(idToken: string): Promise<VkIdPublicUserInfo>;

  /**
   * Выход из аккаунта
   *
   * @param accessToken - Access token текущей сессии
   * @returns true если выход выполнен успешно
   */
  logout(accessToken: string): Promise<boolean>;

  /**
   * Отзыв разрешений доступа
   *
   * @param accessToken - Access token пользователя
   * @returns true если разрешения отозваны успешно
   */
  revokePermissions(accessToken: string): Promise<boolean>;
}

/**
 * Типы и интерфейсы для работы с VK ID API
 */

/**
 * Типы токенов, полученных при обмене кода авторизации
 */
export interface VkIdTokens {
  access_token: string;
  refresh_token: string;
  id_token: string;
  token_type: string;
  expires_in: number;
  user_id: number;
  state: string;
  scope: string;
}

/**
 * Типы токенов, полученных при обновлении Access token (без id_token)
 */
export interface VkIdRefreshTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user_id: number;
  state: string;
  scope: string;
}

/**
 * Параметры для запроса авторизации
 */
export interface VkIdAuthorizationParams {
  response_type: 'code';
  client_id: string;
  redirect_uri: string;
  state: string;
  code_challenge: string;
  code_challenge_method: 'S256';
  scope?: string;
  prompt?: VkIdPrompt;
  provider?: VkIdProvider;
  lang_id?: number;
  scheme?: VkIdScheme;
}

/**
 * Параметры для обмена кода на токены
 */
export interface VkIdExchangeCodeParams {
  grant_type: 'authorization_code';
  code_verifier: string;
  redirect_uri: string;
  code: string;
  client_id: string;
  device_id: string;
  state: string;
}

/**
 * Параметры для обновления токена
 */
export interface VkIdRefreshTokenParams {
  grant_type: 'refresh_token';
  refresh_token: string;
  client_id: string;
  device_id: string;
  state: string;
  scope?: string;
}

/**
 * Данные пользователя (полные, немаскированные)
 */
export interface VkIdUserInfo {
  user_id: string;
  first_name: string;
  last_name: string;
  phone?: string;
  email?: string;
  avatar: string;
  sex: 0 | 1 | 2; // 0 - не указан, 1 - женский, 2 - мужской
  verified: boolean;
  birthday: string;
}

/**
 * Данные пользователя (маскированные, публичные)
 */
export interface VkIdPublicUserInfo {
  user_id: string;
  first_name: string;
  last_name: string; // только первая буква
  phone?: string; // маскированный
  email?: string; // маскированный
  avatar: string;
}

/**
 * Ответ с данными пользователя
 */
export interface VkIdUserInfoResponse {
  user: VkIdUserInfo;
}

/**
 * Ответ с публичными данными пользователя
 */
export interface VkIdPublicUserInfoResponse {
  user: VkIdPublicUserInfo;
}

/**
 * Ошибка API VK ID
 */
export interface VkIdError {
  error: string;
  error_description: string;
  state?: string;
}

/**
 * Коды ошибок VK ID API
 */
export type VkIdErrorCode =
  | 'access_denied'
  | 'invalid_token'
  | 'server_error'
  | 'slow_down'
  | 'temporarily_unavailable'
  | 'invalid_client'
  | 'login_required'
  | 'interaction_required';

/**
 * Языки интерфейса VK ID
 */
export enum VkIdLanguage {
  RUS = 0,
  UKR = 1,
  ENG = 3,
  SPA = 4,
  GERMAN = 6,
  POL = 15,
  FRA = 16,
  TURKEY = 82,
}

/**
 * Провайдеры аутентификации
 */
export type VkIdProvider = 'vkid' | 'ok_ru' | 'mail_ru';

/**
 * Тема интерфейса
 */
export type VkIdScheme = 'light' | 'dark';

/**
 * Параметр prompt для управления процессом авторизации
 */
export type VkIdPrompt = 'none' | 'login' | 'consent' | '';

/**
 * Права доступа (scope)
 */
export type VkIdScope =
  | 'vkid.personal_info'
  | 'email'
  | 'phone'
  | string; // для кастомных scope

/**
 * Ответ на отзыв разрешений / выход
 */
export interface VkIdRevokeResponse {
  response: 0 | 1;
}

/**
 * Параметры PKCE
 */
export interface PkceParams {
  codeVerifier: string;
  codeChallenge: string;
  codeChallengeMethod: 'S256';
}

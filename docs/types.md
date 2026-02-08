# Типы и интерфейсы VK ID API

## TypeScript типы для NestJS

### Базовые типы

```typescript
// Типы токенов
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

// Ответ при обновлении токена (без id_token)
export interface VkIdRefreshTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user_id: number;
  state: string;
  scope: string;
}

// Параметры для запроса авторизации
export interface VkIdAuthorizationParams {
  response_type: 'code';
  client_id: string;
  redirect_uri: string;
  state: string;
  code_challenge: string;
  code_challenge_method: 'S256';
  scope?: string;
  prompt?: 'none' | 'login' | 'consent' | '';
  provider?: 'vkid' | 'ok_ru' | 'mail_ru';
  lang_id?: number;
  scheme?: 'light' | 'dark';
}

// Параметры для обмена кода на токены
export interface VkIdExchangeCodeParams {
  grant_type: 'authorization_code';
  code_verifier: string;
  redirect_uri: string;
  code: string;
  client_id: string;
  device_id: string;
  state: string;
}

// Параметры для обновления токена
export interface VkIdRefreshTokenParams {
  grant_type: 'refresh_token';
  refresh_token: string;
  client_id: string;
  device_id: string;
  state: string;
  scope?: string;
}

// Данные пользователя (полные)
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

// Данные пользователя (маскированные)
export interface VkIdPublicUserInfo {
  user_id: string;
  first_name: string;
  last_name: string; // только первая буква
  phone?: string; // маскированный
  email?: string; // маскированный
  avatar: string;
}

// Ответ с данными пользователя
export interface VkIdUserInfoResponse {
  user: VkIdUserInfo;
}

// Ответ с публичными данными пользователя
export interface VkIdPublicUserInfoResponse {
  user: VkIdPublicUserInfo;
}

// Ошибка API
export interface VkIdError {
  error: string;
  error_description: string;
  state?: string;
}

// Коды ошибок
export type VkIdErrorCode =
  | 'access_denied'
  | 'invalid_token'
  | 'server_error'
  | 'slow_down'
  | 'temporarily_unavailable'
  | 'invalid_client'
  | 'login_required'
  | 'interaction_required';

// Языки интерфейса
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

// Провайдеры аутентификации
export type VkIdProvider = 'vkid' | 'ok_ru' | 'mail_ru';

// Тема интерфейса
export type VkIdScheme = 'light' | 'dark';

// Параметр prompt
export type VkIdPrompt = 'none' | 'login' | 'consent' | '';

// Права доступа
export type VkIdScope = 
  | 'vkid.personal_info'
  | 'email'
  | 'phone'
  | string; // для кастомных scope

// Ответ на отзыв разрешений / выход
export interface VkIdRevokeResponse {
  response: 0 | 1;
}
```

### DTO классы для NestJS

```typescript
import { IsString, IsNotEmpty, MinLength, Matches } from 'class-validator';

// DTO для обмена кода на токены
export class ExchangeCodeDto {
  @IsString()
  @IsNotEmpty()
  code: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(43)
  @Matches(/^[a-zA-Z0-9_-]+$/, {
    message: 'code_verifier must contain only a-z, A-Z, 0-9, _, -',
  })
  codeVerifier: string;

  @IsString()
  @IsNotEmpty()
  deviceId: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(32)
  @Matches(/^[a-zA-Z0-9_-]+$/, {
    message: 'state must contain only a-z, A-Z, 0-9, _, -',
  })
  state: string;
}

// DTO для обновления токена
export class RefreshTokenDto {
  @IsString()
  @IsNotEmpty()
  refreshToken: string;

  @IsString()
  @IsNotEmpty()
  deviceId: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(32)
  state: string;

  scope?: string;
}

// DTO для получения данных пользователя
export class GetUserInfoDto {
  @IsString()
  @IsNotEmpty()
  accessToken: string;
}

// DTO для получения публичных данных
export class GetPublicUserInfoDto {
  @IsString()
  @IsNotEmpty()
  idToken: string;
}

// DTO для выхода
export class LogoutDto {
  @IsString()
  @IsNotEmpty()
  accessToken: string;
}

// DTO для отзыва разрешений
export class RevokeDto {
  @IsString()
  @IsNotEmpty()
  accessToken: string;
}
```

### Конфигурация модуля

```typescript
export interface VkIdModuleOptions {
  clientId: string;
  redirectUri: string;
  baseUrl?: string; // по умолчанию 'https://id.vk.ru'
}

export interface VkIdModuleAsyncOptions {
  useFactory?: (...args: any[]) => Promise<VkIdModuleOptions> | VkIdModuleOptions;
  inject?: any[];
  imports?: any[];
}
```

### Интерфейсы сервиса

```typescript
export interface IVkIdService {
  /**
   * Обмен кода авторизации на токены
   */
  exchangeCodeForTokens(
    code: string,
    codeVerifier: string,
    deviceId: string,
    state: string,
  ): Promise<VkIdTokens>;

  /**
   * Обновление Access token через Refresh token
   */
  refreshAccessToken(
    refreshToken: string,
    deviceId: string,
    state: string,
    scope?: string,
  ): Promise<VkIdRefreshTokens>;

  /**
   * Получение данных пользователя
   */
  getUserInfo(accessToken: string): Promise<VkIdUserInfo>;

  /**
   * Получение публичных (маскированных) данных пользователя
   */
  getPublicUserInfo(idToken: string): Promise<VkIdPublicUserInfo>;

  /**
   * Выход из аккаунта
   */
  logout(accessToken: string): Promise<boolean>;

  /**
   * Отзыв разрешений доступа
   */
  revokePermissions(accessToken: string): Promise<boolean>;
}
```

### Утилиты для генерации PKCE

```typescript
export interface PkceParams {
  codeVerifier: string;
  codeChallenge: string;
  codeChallengeMethod: 'S256';
}

export interface PkceGenerator {
  /**
   * Генерация code_verifier
   */
  generateCodeVerifier(length?: number): string;

  /**
   * Генерация code_challenge из code_verifier
   */
  generateCodeChallenge(verifier: string): Promise<string>;

  /**
   * Генерация полного набора PKCE параметров
   */
  generatePkceParams(): Promise<PkceParams>;

  /**
   * Генерация state
   */
  generateState(length?: number): string;
}
```

### Хелперы для валидации

```typescript
export interface VkIdValidator {
  /**
   * Валидация code_verifier
   */
  validateCodeVerifier(verifier: string): boolean;

  /**
   * Валидация state
   */
  validateState(state: string): boolean;

  /**
   * Валидация redirect_uri
   */
  validateRedirectUri(uri: string, allowedUris: string[]): boolean;
}
```

### Константы

```typescript
export const VK_ID_CONSTANTS = {
  BASE_URL: 'https://id.vk.ru',
  AUTHORIZE_ENDPOINT: 'https://id.vk.ru/authorize',
  TOKEN_ENDPOINT: 'https://id.vk.ru/oauth2/auth',
  REVOKE_ENDPOINT: 'https://id.vk.ru/oauth2/revoke',
  LOGOUT_ENDPOINT: 'https://id.vk.ru/oauth2/logout',
  USER_INFO_ENDPOINT: 'https://id.vk.ru/oauth2/user_info',
  PUBLIC_INFO_ENDPOINT: 'https://id.vk.ru/oauth2/public_info',
  
  CODE_VERIFIER_MIN_LENGTH: 43,
  CODE_VERIFIER_MAX_LENGTH: 128,
  STATE_MIN_LENGTH: 32,
  
  ACCESS_TOKEN_EXPIRES_IN: 3600, // 1 час в секундах
  AUTHORIZATION_CODE_EXPIRES_IN: 600, // 10 минут в секундах
  
  DEFAULT_SCOPE: 'vkid.personal_info',
  DEFAULT_CODE_CHALLENGE_METHOD: 'S256',
  DEFAULT_TOKEN_TYPE: 'Bearer',
} as const;
```

### Пример использования типов в сервисе

```typescript
import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import {
  VkIdTokens,
  VkIdRefreshTokens,
  VkIdUserInfo,
  VkIdPublicUserInfo,
  IVkIdService,
} from './vk-id.types';

@Injectable()
export class VkIdService implements IVkIdService {
  constructor(
    private readonly httpService: HttpService,
    private readonly config: VkIdModuleOptions,
  ) {}

  async exchangeCodeForTokens(
    code: string,
    codeVerifier: string,
    deviceId: string,
    state: string,
  ): Promise<VkIdTokens> {
    // Реализация
  }

  async refreshAccessToken(
    refreshToken: string,
    deviceId: string,
    state: string,
    scope?: string,
  ): Promise<VkIdRefreshTokens> {
    // Реализация
  }

  async getUserInfo(accessToken: string): Promise<VkIdUserInfo> {
    // Реализация
  }

  async getPublicUserInfo(idToken: string): Promise<VkIdPublicUserInfo> {
    // Реализация
  }

  async logout(accessToken: string): Promise<boolean> {
    // Реализация
  }

  async revokePermissions(accessToken: string): Promise<boolean> {
    // Реализация
  }
}
```

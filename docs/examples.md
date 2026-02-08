# Примеры использования VK ID API

## Содержание

- [Полный цикл авторизации](#полный-цикл-авторизации)
- [Обмен кода на токены](#обмен-кода-на-токены)
- [Обновление токена](#обновление-токена)
- [Получение данных пользователя](#получение-данных-пользователя)
- [Выход из аккаунта](#выход-из-аккаунта)
- [Отзыв разрешений](#отзыв-разрешений)

---

## Полный цикл авторизации

### Шаг 1: Генерация PKCE параметров (Frontend)

```typescript
// Генерация code_verifier
function generateCodeVerifier(): string {
  const length = Math.floor(Math.random() * (128 - 43 + 1)) + 43;
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return result;
}

// Генерация code_challenge
async function generateCodeChallenge(verifier: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(verifier);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

// Генерация state
function generateState(): string {
  const length = 32;
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return result;
}

// Использование
const codeVerifier = generateCodeVerifier();
const codeChallenge = await generateCodeChallenge(codeVerifier);
const state = generateState();

// Сохранение для последующего использования
sessionStorage.setItem('code_verifier', codeVerifier);
sessionStorage.setItem('state', state);
```

### Шаг 2: Формирование URL авторизации

```typescript
const clientId = '12345';
const redirectUri = encodeURIComponent('https://your.site/callback');
const scope = 'email phone';
const state = sessionStorage.getItem('state');
const codeChallenge = await generateCodeChallenge(codeVerifier);

const authUrl = `https://id.vk.ru/authorize?response_type=code&client_id=${clientId}&scope=${encodeURIComponent(scope)}&redirect_uri=${redirectUri}&state=${state}&code_challenge=${codeChallenge}&code_challenge_method=S256`;

// Перенаправление пользователя
window.location.href = authUrl;
```

### Шаг 3: Обработка callback (Frontend)

```typescript
// На странице callback (https://your.site/callback)
const urlParams = new URLSearchParams(window.location.search);
const code = urlParams.get('code');
const state = urlParams.get('state');
const deviceId = urlParams.get('device_id');

// Проверка state
const savedState = sessionStorage.getItem('state');
if (state !== savedState) {
  throw new Error('Invalid state parameter');
}

// Получение сохранённого code_verifier
const codeVerifier = sessionStorage.getItem('code_verifier');

// Отправка данных на бэкенд
const response = await fetch('/api/vk-id/exchange-code', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    code,
    codeVerifier,
    deviceId,
    state,
  }),
});

const tokens = await response.json();
```

### Шаг 4: Обмен кода на токены (Backend - NestJS)

```typescript
import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class VkIdService {
  private readonly clientId = process.env.VK_ID_CLIENT_ID;
  private readonly redirectUri = process.env.VK_ID_REDIRECT_URI;
  private readonly baseUrl = 'https://id.vk.ru';

  constructor(private readonly httpService: HttpService) {}

  async exchangeCodeForTokens(
    code: string,
    codeVerifier: string,
    deviceId: string,
    state: string,
  ) {
    const params = new URLSearchParams({
      grant_type: 'authorization_code',
      code_verifier: codeVerifier,
      redirect_uri: this.redirectUri,
      code: code,
      client_id: this.clientId,
      device_id: deviceId,
      state: state,
    });

    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.baseUrl}/oauth2/auth`,
          params.toString(),
          {
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          },
        ),
      );

      return {
        accessToken: response.data.access_token,
        refreshToken: response.data.refresh_token,
        idToken: response.data.id_token,
        expiresIn: response.data.expires_in,
        userId: response.data.user_id,
        scope: response.data.scope,
      };
    } catch (error) {
      // Обработка ошибок
      throw error;
    }
  }
}
```

---

## Обмен кода на токены

### cURL пример

```bash
curl "https://id.vk.ru/oauth2/auth" \
  -X POST \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=authorization_code" \
  -d "code_verifier=KnHKAdqyW57MUbjRcScaZRU9Bw26Kez9zwBgti779zU" \
  -d "redirect_uri=https://vk.ru/blank.html" \
  -d "code=1f06e0c317b5b524c6" \
  -d "client_id=7915193" \
  -d "device_id=1111" \
  -d "state=XXX"
```

### NestJS пример

```typescript
@Post('exchange-code')
async exchangeCode(@Body() dto: ExchangeCodeDto) {
  const tokens = await this.vkIdService.exchangeCodeForTokens(
    dto.code,
    dto.codeVerifier,
    dto.deviceId,
    dto.state,
  );

  // Сохранение токенов в базе данных
  await this.tokenService.saveTokens(dto.userId, tokens);

  return { success: true, userId: tokens.userId };
}
```

### Пример ответа

```json
{
  "access_token": "vk2.a.4dv5iN2kkWxgLdQ5....dxtBx6RG9NiSo4IThxm0dqyw",
  "refresh_token": "vk2.r.4dv5iN2kkWxgLdQ5....dxtBx6RG9NiSo4IThxm0dqyw",
  "id_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "user_id": 1234567890,
  "state": "XXX",
  "scope": "email phone"
}
```

---

## Обновление токена

### cURL пример

```bash
curl "https://id.vk.ru/oauth2/auth" \
  -X POST \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=refresh_token" \
  -d "refresh_token=****" \
  -d "client_id=51812311" \
  -d "device_id=P7UVuD.....G7mw" \
  -d "state=XXFGXrandomZZFD"
```

### NestJS пример

```typescript
async refreshAccessToken(refreshToken: string, deviceId: string, state: string) {
  const params = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: refreshToken,
    client_id: this.clientId,
    device_id: deviceId,
    state: state,
  });

  const response = await firstValueFrom(
    this.httpService.post(
      `${this.baseUrl}/oauth2/auth`,
      params.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      },
    ),
  );

  return {
    accessToken: response.data.access_token,
    refreshToken: response.data.refresh_token,
    expiresIn: response.data.expires_in,
    userId: response.data.user_id,
    scope: response.data.scope,
  };
}
```

### Пример ответа

```json
{
  "refresh_token": "vk2.r.4dv5iN2kkWxgLdQ5....dxtBx6RG9NiSo4IThxm0dqyw",
  "access_token": "vk2.a.4dv5iN2kkWxgLdQ5....dxtBx6RG9NiSo4IThxm0dqyw",
  "token_type": "Bearer",
  "expires_in": 3600,
  "user_id": 797329160,
  "state": "XXFGXrandomZZFD",
  "scope": "email phone"
}
```

---

## Получение данных пользователя

### Получение немаскированных данных

#### cURL пример

```bash
curl "https://id.vk.ru/oauth2/user_info" \
  -X POST \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "client_id=322223" \
  -d "access_token=****"
```

#### NestJS пример

```typescript
async getUserInfo(accessToken: string) {
  const params = new URLSearchParams({
    client_id: this.clientId,
    access_token: accessToken,
  });

  const response = await firstValueFrom(
    this.httpService.post(
      `${this.baseUrl}/oauth2/user_info`,
      params.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      },
    ),
  );

  return response.data.user;
}
```

#### Пример ответа (с правами email и phone)

```json
{
  "user": {
    "user_id": "1234567890",
    "first_name": "Ivan",
    "last_name": "Ivanov",
    "phone": "79903922415",
    "avatar": "https://pp.userapi.com/60tZWMo4SmwcploUVl9XEt8ufnTTvDUmQ6Bj1g/mmv1pcj63C4.png",
    "email": "ivan_i123@vk.ru",
    "sex": 2,
    "verified": false,
    "birthday": "01.01.2000"
  }
}
```

#### Пример ответа (только базовые права)

```json
{
  "user": {
    "user_id": "1234567890",
    "first_name": "Ivan",
    "last_name": "Ivanov",
    "avatar": "https://sun9-80.userapi.com/s/v1/ig2/...",
    "sex": 2,
    "verified": false,
    "birthday": "01.01.2000"
  }
}
```

### Получение маскированных данных

#### cURL пример

```bash
curl "https://id.vk.ru/oauth2/public_info" \
  -X POST \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "client_id=322223" \
  -d "id_token=****"
```

#### NestJS пример

```typescript
async getPublicUserInfo(idToken: string) {
  const params = new URLSearchParams({
    client_id: this.clientId,
    id_token: idToken,
  });

  const response = await firstValueFrom(
    this.httpService.post(
      `${this.baseUrl}/oauth2/public_info`,
      params.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      },
    ),
  );

  return response.data.user;
}
```

#### Пример ответа

```json
{
  "user": {
    "user_id": "1234567890",
    "first_name": "Ivan",
    "last_name": "I.",
    "phone": "+42872 *** ** 29",
    "avatar": "https://pp.userapi.com/60tZWMo4SmwcploUVl9XEt8ufnTTvDUmQ6Bj1g/mmv1pcj63C4.png",
    "email": ""
  }
}
```

---

## Выход из аккаунта

### cURL пример

```bash
curl "https://id.vk.ru/oauth2/logout" \
  -X POST \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "client_id=7915193" \
  -d "access_token=****"
```

### NestJS пример

```typescript
async logout(accessToken: string) {
  const params = new URLSearchParams({
    client_id: this.clientId,
    access_token: accessToken,
  });

  const response = await firstValueFrom(
    this.httpService.post(
      `${this.baseUrl}/oauth2/logout`,
      params.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      },
    ),
  );

  // Инвалидация токенов в базе данных
  await this.tokenService.invalidateTokens(accessToken);

  return response.data.response === 1;
}
```

### Пример ответа

```json
{"response": 1}
```

---

## Отзыв разрешений

### cURL пример

```bash
curl "https://id.vk.ru/oauth2/revoke" \
  -X POST \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "client_id=322223" \
  -d "access_token=****"
```

### NestJS пример

```typescript
async revokePermissions(accessToken: string) {
  const params = new URLSearchParams({
    client_id: this.clientId,
    access_token: accessToken,
  });

  const response = await firstValueFrom(
    this.httpService.post(
      `${this.baseUrl}/oauth2/revoke`,
      params.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      },
    ),
  );

  // Удаление токенов из базы данных
  await this.tokenService.deleteTokens(accessToken);

  return response.data.response === 1;
}
```

### Пример ответа

```json
{"response": 1}
```

---

## Полный пример контроллера NestJS

```typescript
import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { VkIdService } from './vk-id.service';
import { ExchangeCodeDto } from './dto/exchange-code.dto';

@Controller('vk-id')
export class VkIdController {
  constructor(private readonly vkIdService: VkIdService) {}

  @Post('exchange-code')
  async exchangeCode(@Body() dto: ExchangeCodeDto) {
    const tokens = await this.vkIdService.exchangeCodeForTokens(
      dto.code,
      dto.codeVerifier,
      dto.deviceId,
      dto.state,
    );

    return {
      success: true,
      accessToken: tokens.accessToken,
      expiresIn: tokens.expiresIn,
      userId: tokens.userId,
    };
  }

  @Post('refresh-token')
  async refreshToken(@Body() dto: RefreshTokenDto) {
    const tokens = await this.vkIdService.refreshAccessToken(
      dto.refreshToken,
      dto.deviceId,
      dto.state,
    );

    return {
      success: true,
      accessToken: tokens.accessToken,
      expiresIn: tokens.expiresIn,
    };
  }

  @Get('user-info')
  async getUserInfo(@Body('accessToken') accessToken: string) {
    const userInfo = await this.vkIdService.getUserInfo(accessToken);
    return userInfo;
  }

  @Post('logout')
  async logout(@Body('accessToken') accessToken: string) {
    const success = await this.vkIdService.logout(accessToken);
    return { success };
  }

  @Post('revoke')
  async revoke(@Body('accessToken') accessToken: string) {
    const success = await this.vkIdService.revokePermissions(accessToken);
    return { success };
  }
}
```

---

## DTO примеры

```typescript
// exchange-code.dto.ts
export class ExchangeCodeDto {
  code: string;
  codeVerifier: string;
  deviceId: string;
  state: string;
}

// refresh-token.dto.ts
export class RefreshTokenDto {
  refreshToken: string;
  deviceId: string;
  state: string;
}
```

# Обработка ошибок VK ID API

## Формат ответа с ошибкой

При возникновении ошибки API возвращает JSON-объект следующего формата:

```json
{
  "error": "<код ошибки>",
  "error_description": "<описание ошибки. Передается в виде строки>",
  "state": "<строка, которая передана в изначальном запросе>"
}
```

> **Примечание:** Поле `state` может отсутствовать в некоторых ответах.

## Коды ошибок

### access_denied

**Описание:** У пользователя нет доступа к VK ID: пользователь заблокирован или удален.

**Возможные причины:**
- Пользователь заблокирован в VK ID
- Аккаунт пользователя удален
- Пользователь не имеет доступа к VK ID

**Рекомендации:**
- Сообщите пользователю о проблеме
- Предложите использовать другой аккаунт или обратиться в поддержку VK

---

### invalid_token

**Описание:** Access token не передан, или не удалось его провалидировать. Либо истек срок действия токена.

**Возможные причины:**
- Access token не был передан в запросе
- Access token имеет неверный формат
- Срок действия Access token истек (1 час)
- Access token был отозван или инвалидирован

**Рекомендации:**
- Проверьте, что Access token передается корректно
- Используйте Refresh token для получения нового Access token
- Если Refresh token также недействителен, инициируйте новую авторизацию

**Пример обработки:**

```typescript
try {
  // Запрос с access_token
  const response = await fetch('https://id.vk.ru/oauth2/user_info', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      access_token: accessToken,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    if (error.error === 'invalid_token') {
      // Обновляем токен через refresh_token
      const newTokens = await refreshAccessToken(refreshToken);
      // Повторяем запрос с новым токеном
    }
  }
} catch (error) {
  // Обработка ошибки
}
```

---

### server_error

**Описание:** Сервер авторизации столкнулся с непредвиденной ситуацией, из-за которой не получилось выполнить запрос.

**Примечание:** Этот код ошибки необходим, так как код состояния HTTP 500 Internal Server Error нельзя вернуть клиенту через перенаправление HTTP.

**Возможные причины:**
- Временная проблема на стороне сервера VK ID
- Перегрузка сервера
- Технические работы

**Рекомендации:**
- Повторите запрос через некоторое время
- Реализуйте экспоненциальную задержку (exponential backoff)
- Логируйте ошибку для мониторинга

**Пример обработки с повторными попытками:**

```typescript
async function requestWithRetry(url: string, options: RequestInit, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, options);
      const data = await response.json();
      
      if (data.error === 'server_error' && i < maxRetries - 1) {
        // Экспоненциальная задержка: 1s, 2s, 4s
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
        continue;
      }
      
      return data;
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
    }
  }
}
```

---

### slow_down

**Описание:** Лимит запросов к методу превышен.

**Возможные причины:**
- Превышен лимит запросов (по умолчанию 15 000 запросов в сутки на один IP-адрес)
- Слишком частые запросы к одному и тому же методу

**Рекомендации:**
- Уменьшите частоту запросов
- Реализуйте кэширование данных
- Обратитесь в поддержку VK для увеличения лимитов: devsupport@corp.vk.com

**Пример обработки:**

```typescript
if (error.error === 'slow_down') {
  // Увеличиваем интервал между запросами
  const delay = calculateBackoffDelay(attemptNumber);
  await new Promise(resolve => setTimeout(resolve, delay));
  
  // Логируем для мониторинга
  logger.warn('Rate limit exceeded', { endpoint, attemptNumber });
}
```

---

### temporarily_unavailable

**Описание:** Сервер авторизации в настоящее время перегружен и не может обработать запрос.

**Примечание:** Этот код ошибки необходим, так как код состояния HTTP 503 Service Unavailable нельзя вернуть клиенту через перенаправление HTTP.

**Возможные причины:**
- Временная перегрузка сервера VK ID
- Технические работы
- Высокая нагрузка на сервис

**Рекомендации:**
- Повторите запрос через некоторое время
- Реализуйте экспоненциальную задержку
- Уведомите пользователя о временной недоступности сервиса

---

### invalid_client

**Описание:** Приложение с указанным `client_id` не найдено или заблокировано.

**Возможные причины:**
- Неверный `client_id`
- Приложение не создано в кабинете VK ID
- Приложение заблокировано
- Приложение удалено

**Рекомендации:**
- Проверьте корректность `client_id` в настройках приложения
- Убедитесь, что приложение создано и активно в кабинете VK ID
- Обратитесь в поддержку VK, если приложение было заблокировано

---

### login_required

**Описание:** Пользователь не вошёл в VK ID.

**Контекст:** Возникает при использовании параметра `prompt=none`, когда пользователь не авторизован.

**Рекомендации:**
- Инициируйте обычный процесс авторизации (без `prompt=none`)
- Или используйте `prompt=login` для принудительной авторизации

---

### interaction_required

**Описание:** Требуется взаимодействие с пользователем.

**Контекст:** Возникает при использовании параметра `prompt=none`, когда пользователь ещё не разрешал доступ к данным.

**Рекомендации:**
- Инициируйте обычный процесс авторизации
- Или используйте `prompt=consent` для принудительного запроса разрешений

---

## Обработка ошибок в NestJS

### Пример сервиса для обработки ошибок

```typescript
import { Injectable, HttpException, HttpStatus } from '@nestjs/common';

@Injectable()
export class VkIdErrorHandler {
  handleError(error: any): never {
    const errorCode = error.error;
    const errorDescription = error.error_description;

    switch (errorCode) {
      case 'invalid_token':
        throw new HttpException(
          {
            message: 'Invalid or expired token',
            code: 'INVALID_TOKEN',
            description: errorDescription,
          },
          HttpStatus.UNAUTHORIZED,
        );

      case 'access_denied':
        throw new HttpException(
          {
            message: 'Access denied',
            code: 'ACCESS_DENIED',
            description: errorDescription,
          },
          HttpStatus.FORBIDDEN,
        );

      case 'server_error':
      case 'temporarily_unavailable':
        throw new HttpException(
          {
            message: 'Service temporarily unavailable',
            code: 'SERVICE_UNAVAILABLE',
            description: errorDescription,
          },
          HttpStatus.SERVICE_UNAVAILABLE,
        );

      case 'slow_down':
        throw new HttpException(
          {
            message: 'Rate limit exceeded',
            code: 'RATE_LIMIT_EXCEEDED',
            description: errorDescription,
          },
          HttpStatus.TOO_MANY_REQUESTS,
        );

      case 'invalid_client':
        throw new HttpException(
          {
            message: 'Invalid client',
            code: 'INVALID_CLIENT',
            description: errorDescription,
          },
          HttpStatus.BAD_REQUEST,
        );

      default:
        throw new HttpException(
          {
            message: 'Unknown error',
            code: 'UNKNOWN_ERROR',
            description: errorDescription,
          },
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
    }
  }
}
```

### Пример использования

```typescript
import { Injectable } from '@nestjs/common';
import { VkIdErrorHandler } from './vk-id-error-handler';

@Injectable()
export class VkIdService {
  constructor(private readonly errorHandler: VkIdErrorHandler) {}

  async getUserInfo(accessToken: string) {
    try {
      const response = await fetch('https://id.vk.ru/oauth2/user_info', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          client_id: this.clientId,
          access_token: accessToken,
        }),
      });

      const data = await response.json();

      if (data.error) {
        this.errorHandler.handleError(data);
      }

      return data;
    } catch (error) {
      // Обработка сетевых ошибок и других исключений
      throw error;
    }
  }
}
```

## Лучшие практики

1. **Всегда проверяйте наличие поля `error`** в ответе API
2. **Логируйте ошибки** для мониторинга и отладки
3. **Реализуйте повторные попытки** для временных ошибок (`server_error`, `temporarily_unavailable`)
4. **Обрабатывайте `invalid_token`** автоматически через Refresh token
5. **Уведомляйте пользователя** о критических ошибках (`access_denied`, `invalid_client`)
6. **Мониторьте лимиты** и обрабатывайте `slow_down` соответствующим образом

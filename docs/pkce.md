# PKCE (Proof Key for Code Exchange)

## Обзор

PKCE (Proof Key for Code Exchange) — это механизм защиты передаваемых данных при авторизации через OAuth 2.0. Он используется для предотвращения атак перехвата кода авторизации.

## Как работает PKCE

### Принцип работы

1. **Сервис сохраняет на клиенте `code_verifier`** и передаёт `code_challenge` в запросе авторизации
2. **`code_challenge`** является преобразованной с помощью `code_challenge_method` версией `code_verifier`
3. В результате выполнения запроса клиент получит код подтверждения `authorization_code`
4. Для обмена кода на токены клиент отправляет запрос с ранее созданным `code_verifier`, кодом подтверждения `authorization_code` и другими необходимыми параметрами
5. Сервер авторизации преобразует `code_verifier` и сравнивает его со значением `code_challenge`
6. Доступ запрещён, если они не совпали, так как в этом случае запрос поступает от другого приложения

### ⚠️ Важное правило

**Запрещено использовать `code_verifier` и `code_challenge` в одном запросе.**

## Параметры PKCE

### code_verifier

- **Тип**: Случайно сгенерированная строка
- **Длина**: от 43 до 128 символов
- **Символы**: `a-z`, `A-Z`, `0-9`, `_`, `-`
- **Генерация**: Новая на каждый запрос авторизации
- **Хранение**: Сохраняется на клиенте (фронтенде)

### code_challenge

- **Тип**: Преобразованная версия `code_verifier`
- **Метод преобразования**: `BASE64-ENCODE(SHA256(code_verifier))` (RFC-7636 Code Challenge)
- **Использование**: Передаётся в запросе авторизации вместе с `code_challenge_method`

### code_challenge_method

- **Значение**: Всегда `S256`
- **Описание**: Метод преобразования `code_verifier` в `code_challenge`

## Генерация параметров

### Алгоритм генерации code_verifier

```javascript
function generateCodeVerifier() {
  const length = Math.floor(Math.random() * (128 - 43 + 1)) + 43; // от 43 до 128
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return result;
}
```

### Алгоритм генерации code_challenge

```javascript
async function generateCodeChallenge(verifier) {
  const encoder = new TextEncoder();
  const data = encoder.encode(verifier);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}
```

### Пример использования

```javascript
// Генерация на фронтенде
const codeVerifier = generateCodeVerifier();
const codeChallenge = await generateCodeChallenge(codeVerifier);

// Сохранение code_verifier для последующего использования
sessionStorage.setItem('code_verifier', codeVerifier);

// Использование code_challenge в запросе авторизации
const authUrl = `https://id.vk.ru/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&code_challenge=${codeChallenge}&code_challenge_method=S256&state=${state}`;

// При обмене кода на токены используем сохранённый code_verifier
const codeVerifier = sessionStorage.getItem('code_verifier');
```

## Инструменты для тестирования

Для тестирования рекомендуем генерировать `code_verifier` и `code_challenge` с помощью сервиса [Online PKCE Generator Tool](https://example.com/pkce-generator).

## Безопасность

- PKCE защищает от атак перехвата кода авторизации
- Особенно важно для публичных клиентов (SPA, мобильные приложения)
- Обязателен при использовании VK ID API
- Не передавайте `code_verifier` в запросе авторизации — используйте только `code_challenge`

## Схема работы

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │
       │ 1. Генерирует code_verifier
       │    Генерирует code_challenge = SHA256(code_verifier)
       │
       │ 2. Отправляет запрос авторизации
       │    с code_challenge (НЕ code_verifier!)
       │
       ▼
┌──────────────────┐
│ Authorization    │
│ Server           │
└──────┬───────────┘
       │
       │ 3. Сохраняет code_challenge
       │    Возвращает authorization_code
       │
       ▼
┌─────────────┐
│   Client    │
└──────┬──────┘
       │
       │ 4. Отправляет запрос обмена кода
       │    с code_verifier и authorization_code
       │
       ▼
┌──────────────────┐
│ Token Server     │
└──────┬───────────┘
       │
       │ 5. Вычисляет SHA256(code_verifier)
       │    Сравнивает с сохранённым code_challenge
       │
       │ 6. Если совпадают → возвращает токены
       │    Если не совпадают → ошибка
       │
       ▼
```

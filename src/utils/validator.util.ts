import { VK_ID_CONSTANTS } from '../core/config';

/**
 * Утилиты для валидации параметров VK ID
 */

/**
 * Валидация code_verifier
 *
 * @param verifier - code_verifier строка
 * @returns true если валиден
 */
export function validateCodeVerifier(verifier: string): boolean {
  if (!verifier || typeof verifier !== 'string') {
    return false;
  }

  const { CODE_VERIFIER_MIN_LENGTH, CODE_VERIFIER_MAX_LENGTH, CODE_VERIFIER_PATTERN } =
    VK_ID_CONSTANTS.VALIDATION;

  if (verifier.length < CODE_VERIFIER_MIN_LENGTH || verifier.length > CODE_VERIFIER_MAX_LENGTH) {
    return false;
  }

  return CODE_VERIFIER_PATTERN.test(verifier);
}

/**
 * Валидация state параметра
 *
 * @param state - state строка
 * @returns true если валиден
 */
export function validateState(state: string): boolean {
  if (!state || typeof state !== 'string') {
    return false;
  }

  const { STATE_MIN_LENGTH, STATE_PATTERN } = VK_ID_CONSTANTS.VALIDATION;

  if (state.length < STATE_MIN_LENGTH) {
    return false;
  }

  return STATE_PATTERN.test(state);
}

/**
 * Валидация redirect_uri
 * Проверяет, что URI находится в списке разрешенных
 *
 * @param uri - redirect_uri для проверки
 * @param allowedUris - Массив разрешенных URI
 * @returns true если валиден
 */
export function validateRedirectUri(uri: string, allowedUris: string[]): boolean {
  if (!uri || typeof uri !== 'string' || !Array.isArray(allowedUris)) {
    return false;
  }

  try {
    const url = new URL(uri);
    return allowedUris.some((allowedUri) => {
      try {
        const allowedUrl = new URL(allowedUri);
        return (
          url.protocol === allowedUrl.protocol &&
          url.hostname === allowedUrl.hostname &&
          url.port === allowedUrl.port &&
          url.pathname === allowedUrl.pathname
        );
      } catch {
        return false;
      }
    });
  } catch {
    return false;
  }
}

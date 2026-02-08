import { createHash } from 'crypto';
import { VK_ID_CONSTANTS } from '../core/config';
import { PkceParams } from '../types';

/**
 * Утилиты для генерации PKCE параметров
 */

/**
 * Генерирует случайный code_verifier
 *
 * @param length - Длина строки (по умолчанию случайная от 43 до 128)
 * @returns code_verifier строка
 */
export function generateCodeVerifier(length?: number): string {
  const minLength = VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_MIN_LENGTH;
  const maxLength = VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_MAX_LENGTH;

  const verifierLength =
    length && length >= minLength && length <= maxLength
      ? length
      : Math.floor(Math.random() * (maxLength - minLength + 1)) + minLength;

  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
  let result = '';

  for (let i = 0; i < verifierLength; i++) {
    result += charset.charAt(Math.floor(Math.random() * charset.length));
  }

  return result;
}

/**
 * Генерирует code_challenge из code_verifier
 * Использует SHA256 + base64url encoding (RFC-7636)
 *
 * @param verifier - code_verifier строка
 * @returns code_challenge строка
 */
export function generateCodeChallenge(verifier: string): string {
  const hash = createHash('sha256').update(verifier).digest('base64');
  // Преобразуем base64 в base64url (RFC-7636)
  return hash.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

/**
 * Генерирует полный набор PKCE параметров
 *
 * @param verifierLength - Опциональная длина code_verifier
 * @returns Объект с code_verifier, code_challenge и code_challenge_method
 */
export function generatePkceParams(verifierLength?: number): PkceParams {
  const codeVerifier = generateCodeVerifier(verifierLength);
  const codeChallenge = generateCodeChallenge(codeVerifier);

  return {
    codeVerifier,
    codeChallenge,
    codeChallengeMethod: 'S256',
  };
}

/**
 * Генерирует state параметр
 *
 * @param length - Длина строки (по умолчанию 32)
 * @returns state строка
 */
export function generateState(length: number = VK_ID_CONSTANTS.VALIDATION.STATE_MIN_LENGTH): string {
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
  let result = '';

  for (let i = 0; i < length; i++) {
    result += charset.charAt(Math.floor(Math.random() * charset.length));
  }

  return result;
}

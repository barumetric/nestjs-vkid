import { IsString, IsNotEmpty, MinLength, Matches, MaxLength } from 'class-validator';
import { VK_ID_CONSTANTS } from '../core/config';

/**
 * DTO для обмена кода авторизации на токены
 */
export class ExchangeCodeDto {
  @IsString()
  @IsNotEmpty()
  code: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_MIN_LENGTH, {
    message: `code_verifier must be at least ${VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_MIN_LENGTH} characters long`,
  })
  @MaxLength(VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_MAX_LENGTH, {
    message: `code_verifier must be at most ${VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_MAX_LENGTH} characters long`,
  })
  @Matches(VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_PATTERN, {
    message: 'code_verifier must contain only a-z, A-Z, 0-9, _, -',
  })
  codeVerifier: string;

  @IsString()
  @IsNotEmpty()
  deviceId: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(VK_ID_CONSTANTS.VALIDATION.STATE_MIN_LENGTH, {
    message: `state must be at least ${VK_ID_CONSTANTS.VALIDATION.STATE_MIN_LENGTH} characters long`,
  })
  @Matches(VK_ID_CONSTANTS.VALIDATION.STATE_PATTERN, {
    message: 'state must contain only a-z, A-Z, 0-9, _, -',
  })
  state: string;
}

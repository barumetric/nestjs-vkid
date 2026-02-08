import { IsString, IsNotEmpty, MinLength, IsOptional } from 'class-validator';
import { VK_ID_CONSTANTS } from '../core/config';

/**
 * DTO для обновления Access token через Refresh token
 */
export class RefreshTokenDto {
  @IsString()
  @IsNotEmpty()
  refreshToken: string;

  @IsString()
  @IsNotEmpty()
  deviceId: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(VK_ID_CONSTANTS.VALIDATION.STATE_MIN_LENGTH, {
    message: `state must be at least ${VK_ID_CONSTANTS.VALIDATION.STATE_MIN_LENGTH} characters long`,
  })
  state: string;

  @IsString()
  @IsOptional()
  scope?: string;
}

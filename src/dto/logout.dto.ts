import { IsString, IsNotEmpty } from 'class-validator';

/**
 * DTO для выхода из аккаунта
 */
export class LogoutDto {
  @IsString()
  @IsNotEmpty()
  accessToken: string;
}

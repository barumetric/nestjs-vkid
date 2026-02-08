import { IsString, IsNotEmpty } from 'class-validator';

/**
 * DTO для отзыва разрешений доступа
 */
export class RevokeDto {
  @IsString()
  @IsNotEmpty()
  accessToken: string;
}

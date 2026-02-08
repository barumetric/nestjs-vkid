import { IsString, IsNotEmpty } from 'class-validator';

/**
 * DTO для получения данных пользователя
 */
export class GetUserInfoDto {
  @IsString()
  @IsNotEmpty()
  accessToken: string;
}

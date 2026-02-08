import { IsString, IsNotEmpty } from 'class-validator';

/**
 * DTO для получения публичных (маскированных) данных пользователя
 */
export class GetPublicUserInfoDto {
  @IsString()
  @IsNotEmpty()
  idToken: string;
}

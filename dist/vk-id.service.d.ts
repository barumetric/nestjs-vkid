import { HttpService } from '@nestjs/axios';
import { VkIdTokens, VkIdRefreshTokens, VkIdUserInfo, VkIdPublicUserInfo } from './types';
import { VkIdModuleOptions } from './interfaces';
export declare class VkIdService {
    private readonly httpService;
    private readonly options;
    private readonly baseUrl;
    private readonly clientId;
    private readonly redirectUri;
    constructor(httpService: HttpService, options: VkIdModuleOptions);
    exchangeCodeForTokens(code: string, codeVerifier: string, deviceId: string, state: string): Promise<VkIdTokens>;
    refreshAccessToken(refreshToken: string, deviceId: string, state: string, scope?: string): Promise<VkIdRefreshTokens>;
    getUserInfo(accessToken: string): Promise<VkIdUserInfo>;
    getPublicUserInfo(idToken: string): Promise<VkIdPublicUserInfo>;
    logout(accessToken: string): Promise<boolean>;
    revokePermissions(accessToken: string): Promise<boolean>;
    private handleError;
}

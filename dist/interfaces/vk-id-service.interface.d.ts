import { VkIdTokens, VkIdRefreshTokens, VkIdUserInfo, VkIdPublicUserInfo } from '../types';
export interface IVkIdService {
    exchangeCodeForTokens(code: string, codeVerifier: string, deviceId: string, state: string): Promise<VkIdTokens>;
    refreshAccessToken(refreshToken: string, deviceId: string, state: string, scope?: string): Promise<VkIdRefreshTokens>;
    getUserInfo(accessToken: string): Promise<VkIdUserInfo>;
    getPublicUserInfo(idToken: string): Promise<VkIdPublicUserInfo>;
    logout(accessToken: string): Promise<boolean>;
    revokePermissions(accessToken: string): Promise<boolean>;
}

export interface VkIdTokens {
    access_token: string;
    refresh_token: string;
    id_token: string;
    token_type: string;
    expires_in: number;
    user_id: number;
    state: string;
    scope: string;
}
export interface VkIdRefreshTokens {
    access_token: string;
    refresh_token: string;
    token_type: string;
    expires_in: number;
    user_id: number;
    state: string;
    scope: string;
}
export interface VkIdAuthorizationParams {
    response_type: 'code';
    client_id: string;
    redirect_uri: string;
    state: string;
    code_challenge: string;
    code_challenge_method: 'S256';
    scope?: string;
    prompt?: VkIdPrompt;
    provider?: VkIdProvider;
    lang_id?: number;
    scheme?: VkIdScheme;
}
export interface VkIdExchangeCodeParams {
    grant_type: 'authorization_code';
    code_verifier: string;
    redirect_uri: string;
    code: string;
    client_id: string;
    device_id: string;
    state: string;
}
export interface VkIdRefreshTokenParams {
    grant_type: 'refresh_token';
    refresh_token: string;
    client_id: string;
    device_id: string;
    state: string;
    scope?: string;
}
export interface VkIdUserInfo {
    user_id: string;
    first_name: string;
    last_name: string;
    phone?: string;
    email?: string;
    avatar: string;
    sex: 0 | 1 | 2;
    verified: boolean;
    birthday: string;
}
export interface VkIdPublicUserInfo {
    user_id: string;
    first_name: string;
    last_name: string;
    phone?: string;
    email?: string;
    avatar: string;
}
export interface VkIdUserInfoResponse {
    user: VkIdUserInfo;
}
export interface VkIdPublicUserInfoResponse {
    user: VkIdPublicUserInfo;
}
export interface VkIdError {
    error: string;
    error_description: string;
    state?: string;
}
export type VkIdErrorCode = 'access_denied' | 'invalid_token' | 'server_error' | 'slow_down' | 'temporarily_unavailable' | 'invalid_client' | 'login_required' | 'interaction_required';
export declare enum VkIdLanguage {
    RUS = 0,
    UKR = 1,
    ENG = 3,
    SPA = 4,
    GERMAN = 6,
    POL = 15,
    FRA = 16,
    TURKEY = 82
}
export type VkIdProvider = 'vkid' | 'ok_ru' | 'mail_ru';
export type VkIdScheme = 'light' | 'dark';
export type VkIdPrompt = 'none' | 'login' | 'consent' | '';
export type VkIdScope = 'vkid.personal_info' | 'email' | 'phone' | string;
export interface VkIdRevokeResponse {
    response: 0 | 1;
}
export interface PkceParams {
    codeVerifier: string;
    codeChallenge: string;
    codeChallengeMethod: 'S256';
}

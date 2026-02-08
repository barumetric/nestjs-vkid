export declare const VK_ID_CONSTANTS: {
    readonly BASE_URL: "https://id.vk.ru";
    readonly ENDPOINTS: {
        readonly AUTHORIZE: "https://id.vk.ru/authorize";
        readonly TOKEN: "https://id.vk.ru/oauth2/auth";
        readonly REVOKE: "https://id.vk.ru/oauth2/revoke";
        readonly LOGOUT: "https://id.vk.ru/oauth2/logout";
        readonly USER_INFO: "https://id.vk.ru/oauth2/user_info";
        readonly PUBLIC_INFO: "https://id.vk.ru/oauth2/public_info";
    };
    readonly VALIDATION: {
        readonly CODE_VERIFIER_MIN_LENGTH: 43;
        readonly CODE_VERIFIER_MAX_LENGTH: 128;
        readonly STATE_MIN_LENGTH: 32;
        readonly CODE_VERIFIER_PATTERN: RegExp;
        readonly STATE_PATTERN: RegExp;
    };
    readonly DEFAULTS: {
        readonly SCOPE: "vkid.personal_info";
        readonly CODE_CHALLENGE_METHOD: "S256";
        readonly TOKEN_TYPE: "Bearer";
        readonly ACCESS_TOKEN_EXPIRES_IN: 3600;
        readonly AUTHORIZATION_CODE_EXPIRES_IN: 600;
    };
    readonly LANGUAGES: {
        readonly RUS: 0;
        readonly UKR: 1;
        readonly ENG: 3;
        readonly SPA: 4;
        readonly GERMAN: 6;
        readonly POL: 15;
        readonly FRA: 16;
        readonly TURKEY: 82;
    };
};

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VK_ID_CONSTANTS = void 0;
exports.VK_ID_CONSTANTS = {
    BASE_URL: 'https://id.vk.ru',
    ENDPOINTS: {
        AUTHORIZE: 'https://id.vk.ru/authorize',
        TOKEN: 'https://id.vk.ru/oauth2/auth',
        REVOKE: 'https://id.vk.ru/oauth2/revoke',
        LOGOUT: 'https://id.vk.ru/oauth2/logout',
        USER_INFO: 'https://id.vk.ru/oauth2/user_info',
        PUBLIC_INFO: 'https://id.vk.ru/oauth2/public_info',
    },
    VALIDATION: {
        CODE_VERIFIER_MIN_LENGTH: 43,
        CODE_VERIFIER_MAX_LENGTH: 128,
        STATE_MIN_LENGTH: 32,
        CODE_VERIFIER_PATTERN: /^[a-zA-Z0-9_-]+$/,
        STATE_PATTERN: /^[a-zA-Z0-9_-]+$/,
    },
    DEFAULTS: {
        SCOPE: 'vkid.personal_info',
        CODE_CHALLENGE_METHOD: 'S256',
        TOKEN_TYPE: 'Bearer',
        ACCESS_TOKEN_EXPIRES_IN: 3600,
        AUTHORIZATION_CODE_EXPIRES_IN: 600,
    },
    LANGUAGES: {
        RUS: 0,
        UKR: 1,
        ENG: 3,
        SPA: 4,
        GERMAN: 6,
        POL: 15,
        FRA: 16,
        TURKEY: 82,
    },
};
//# sourceMappingURL=vk-id.constants.js.map
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VkIdService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
const axios_2 = require("axios");
const constants_1 = require("./constants");
const exceptions_1 = require("./exceptions");
let VkIdService = class VkIdService {
    constructor(httpService, options) {
        this.httpService = httpService;
        this.options = options;
        this.baseUrl = options.baseUrl || constants_1.VK_ID_CONSTANTS.BASE_URL;
        this.clientId = options.clientId;
        this.redirectUri = options.redirectUri;
    }
    async exchangeCodeForTokens(code, codeVerifier, deviceId, state) {
        const params = new URLSearchParams({
            grant_type: 'authorization_code',
            code_verifier: codeVerifier,
            redirect_uri: this.redirectUri,
            code: code,
            client_id: this.clientId,
            device_id: deviceId,
            state: state,
        });
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.baseUrl}/oauth2/auth`, params.toString(), {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            }));
            return response.data;
        }
        catch (error) {
            this.handleError(error);
        }
    }
    async refreshAccessToken(refreshToken, deviceId, state, scope) {
        const params = new URLSearchParams({
            grant_type: 'refresh_token',
            refresh_token: refreshToken,
            client_id: this.clientId,
            device_id: deviceId,
            state: state,
        });
        if (scope) {
            params.append('scope', scope);
        }
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.baseUrl}/oauth2/auth`, params.toString(), {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            }));
            return response.data;
        }
        catch (error) {
            this.handleError(error);
        }
    }
    async getUserInfo(accessToken) {
        const params = new URLSearchParams({
            client_id: this.clientId,
            access_token: accessToken,
        });
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.baseUrl}/oauth2/user_info`, params.toString(), {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            }));
            return response.data.user;
        }
        catch (error) {
            this.handleError(error);
        }
    }
    async getPublicUserInfo(idToken) {
        const params = new URLSearchParams({
            client_id: this.clientId,
            id_token: idToken,
        });
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.baseUrl}/oauth2/public_info`, params.toString(), {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            }));
            return response.data.user;
        }
        catch (error) {
            this.handleError(error);
        }
    }
    async logout(accessToken) {
        const params = new URLSearchParams({
            client_id: this.clientId,
            access_token: accessToken,
        });
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.baseUrl}/oauth2/logout`, params.toString(), {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            }));
            return response.data.response === 1;
        }
        catch (error) {
            this.handleError(error);
        }
    }
    async revokePermissions(accessToken) {
        const params = new URLSearchParams({
            client_id: this.clientId,
            access_token: accessToken,
        });
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.baseUrl}/oauth2/revoke`, params.toString(), {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            }));
            return response.data.response === 1;
        }
        catch (error) {
            this.handleError(error);
        }
    }
    handleError(error) {
        if (error instanceof axios_2.AxiosError && error.response?.data) {
            const apiError = error.response.data;
            if (apiError.error && apiError.error_description) {
                throw exceptions_1.VkIdException.fromApiError(apiError);
            }
        }
        throw error;
    }
};
exports.VkIdService = VkIdService;
exports.VkIdService = VkIdService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)('VK_ID_MODULE_OPTIONS')),
    __metadata("design:paramtypes", [axios_1.HttpService, Object])
], VkIdService);
//# sourceMappingURL=vk-id.service.js.map
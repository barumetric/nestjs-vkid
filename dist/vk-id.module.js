"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var VkIdModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.VkIdModule = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const vk_id_service_1 = require("./vk-id.service");
let VkIdModule = VkIdModule_1 = class VkIdModule {
    static forRoot(options) {
        const optionsProvider = {
            provide: 'VK_ID_MODULE_OPTIONS',
            useValue: options,
        };
        return {
            module: VkIdModule_1,
            imports: [axios_1.HttpModule],
            providers: [optionsProvider, vk_id_service_1.VkIdService],
            exports: [vk_id_service_1.VkIdService],
            global: false,
        };
    }
    static forRootAsync(options) {
        const providers = [];
        if (options.useFactory) {
            providers.push({
                provide: 'VK_ID_MODULE_OPTIONS',
                useFactory: options.useFactory,
                inject: options.inject || [],
            });
        }
        else if (options.useClass) {
            providers.push({
                provide: 'VK_ID_MODULE_OPTIONS',
                useFactory: async (optionsFactory) => await optionsFactory.createVkIdOptions(),
                inject: [options.useClass],
            });
            providers.push({
                provide: options.useClass,
                useClass: options.useClass,
            });
        }
        else if (options.useExisting) {
            providers.push({
                provide: 'VK_ID_MODULE_OPTIONS',
                useFactory: async (optionsFactory) => await optionsFactory.createVkIdOptions(),
                inject: [options.useExisting],
            });
        }
        return {
            module: VkIdModule_1,
            imports: [axios_1.HttpModule, ...(options.imports || [])],
            providers: [...providers, vk_id_service_1.VkIdService],
            exports: [vk_id_service_1.VkIdService],
            global: false,
        };
    }
};
exports.VkIdModule = VkIdModule;
exports.VkIdModule = VkIdModule = VkIdModule_1 = __decorate([
    (0, common_1.Module)({})
], VkIdModule);
//# sourceMappingURL=vk-id.module.js.map
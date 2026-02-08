"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VkIdService = exports.VkIdModule = void 0;
var vk_id_module_1 = require("./vk-id.module");
Object.defineProperty(exports, "VkIdModule", { enumerable: true, get: function () { return vk_id_module_1.VkIdModule; } });
var vk_id_service_1 = require("./vk-id.service");
Object.defineProperty(exports, "VkIdService", { enumerable: true, get: function () { return vk_id_service_1.VkIdService; } });
__exportStar(require("./interfaces"), exports);
__exportStar(require("./types"), exports);
__exportStar(require("./dto"), exports);
__exportStar(require("./utils"), exports);
__exportStar(require("./exceptions"), exports);
__exportStar(require("./constants"), exports);
//# sourceMappingURL=index.js.map
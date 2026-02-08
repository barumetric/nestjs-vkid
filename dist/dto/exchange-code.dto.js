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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExchangeCodeDto = void 0;
const class_validator_1 = require("class-validator");
const constants_1 = require("../constants");
class ExchangeCodeDto {
}
exports.ExchangeCodeDto = ExchangeCodeDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], ExchangeCodeDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(constants_1.VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_MIN_LENGTH, {
        message: `code_verifier must be at least ${constants_1.VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_MIN_LENGTH} characters long`,
    }),
    (0, class_validator_1.MaxLength)(constants_1.VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_MAX_LENGTH, {
        message: `code_verifier must be at most ${constants_1.VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_MAX_LENGTH} characters long`,
    }),
    (0, class_validator_1.Matches)(constants_1.VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_PATTERN, {
        message: 'code_verifier must contain only a-z, A-Z, 0-9, _, -',
    }),
    __metadata("design:type", String)
], ExchangeCodeDto.prototype, "codeVerifier", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], ExchangeCodeDto.prototype, "deviceId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(constants_1.VK_ID_CONSTANTS.VALIDATION.STATE_MIN_LENGTH, {
        message: `state must be at least ${constants_1.VK_ID_CONSTANTS.VALIDATION.STATE_MIN_LENGTH} characters long`,
    }),
    (0, class_validator_1.Matches)(constants_1.VK_ID_CONSTANTS.VALIDATION.STATE_PATTERN, {
        message: 'state must contain only a-z, A-Z, 0-9, _, -',
    }),
    __metadata("design:type", String)
], ExchangeCodeDto.prototype, "state", void 0);
//# sourceMappingURL=exchange-code.dto.js.map
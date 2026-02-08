"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCodeVerifier = generateCodeVerifier;
exports.generateCodeChallenge = generateCodeChallenge;
exports.generatePkceParams = generatePkceParams;
exports.generateState = generateState;
const crypto_1 = require("crypto");
const constants_1 = require("../constants");
function generateCodeVerifier(length) {
    const minLength = constants_1.VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_MIN_LENGTH;
    const maxLength = constants_1.VK_ID_CONSTANTS.VALIDATION.CODE_VERIFIER_MAX_LENGTH;
    const verifierLength = length && length >= minLength && length <= maxLength
        ? length
        : Math.floor(Math.random() * (maxLength - minLength + 1)) + minLength;
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
    let result = '';
    for (let i = 0; i < verifierLength; i++) {
        result += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return result;
}
function generateCodeChallenge(verifier) {
    const hash = (0, crypto_1.createHash)('sha256').update(verifier).digest('base64');
    return hash.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}
function generatePkceParams(verifierLength) {
    const codeVerifier = generateCodeVerifier(verifierLength);
    const codeChallenge = generateCodeChallenge(codeVerifier);
    return {
        codeVerifier,
        codeChallenge,
        codeChallengeMethod: 'S256',
    };
}
function generateState(length = constants_1.VK_ID_CONSTANTS.VALIDATION.STATE_MIN_LENGTH) {
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return result;
}
//# sourceMappingURL=pkce.util.js.map
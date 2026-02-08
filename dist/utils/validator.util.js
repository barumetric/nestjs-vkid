"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCodeVerifier = validateCodeVerifier;
exports.validateState = validateState;
exports.validateRedirectUri = validateRedirectUri;
const constants_1 = require("../constants");
function validateCodeVerifier(verifier) {
    if (!verifier || typeof verifier !== 'string') {
        return false;
    }
    const { CODE_VERIFIER_MIN_LENGTH, CODE_VERIFIER_MAX_LENGTH, CODE_VERIFIER_PATTERN } = constants_1.VK_ID_CONSTANTS.VALIDATION;
    if (verifier.length < CODE_VERIFIER_MIN_LENGTH || verifier.length > CODE_VERIFIER_MAX_LENGTH) {
        return false;
    }
    return CODE_VERIFIER_PATTERN.test(verifier);
}
function validateState(state) {
    if (!state || typeof state !== 'string') {
        return false;
    }
    const { STATE_MIN_LENGTH, STATE_PATTERN } = constants_1.VK_ID_CONSTANTS.VALIDATION;
    if (state.length < STATE_MIN_LENGTH) {
        return false;
    }
    return STATE_PATTERN.test(state);
}
function validateRedirectUri(uri, allowedUris) {
    if (!uri || typeof uri !== 'string' || !Array.isArray(allowedUris)) {
        return false;
    }
    try {
        const url = new URL(uri);
        return allowedUris.some((allowedUri) => {
            try {
                const allowedUrl = new URL(allowedUri);
                return (url.protocol === allowedUrl.protocol &&
                    url.hostname === allowedUrl.hostname &&
                    url.port === allowedUrl.port &&
                    url.pathname === allowedUrl.pathname);
            }
            catch {
                return false;
            }
        });
    }
    catch {
        return false;
    }
}
//# sourceMappingURL=validator.util.js.map
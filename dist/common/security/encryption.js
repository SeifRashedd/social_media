"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.decryption = exports.encryption = void 0;
const crypto_1 = __importDefault(require("crypto"));
const config_service_1 = require("../../config/config.service");
const exceptions_1 = require("../exceptions");
let key = Buffer.from(config_service_1.encKey, 'hex');
const encryption = async (plainText) => {
    const iv = crypto_1.default.randomBytes(config_service_1.encIvLength);
    let cipherIv = crypto_1.default.createCipheriv(config_service_1.encAlgo, key, iv);
    let result = cipherIv.update(plainText, 'utf-8', 'hex');
    result += cipherIv.final('hex');
    return `${iv.toString('hex')}::${result}`;
};
exports.encryption = encryption;
const decryption = (cypherText) => {
    let [hexIv, encrypted] = cypherText.split('::');
    if (!hexIv)
        throw new exceptions_1.internalException("invalid hexIv missing");
    const iv = Buffer.from(hexIv, 'hex');
    let decipher = crypto_1.default.createDecipheriv(config_service_1.encAlgo, key, iv);
    if (!encrypted)
        throw new exceptions_1.internalException("invalid encrypted missing");
    let result = decipher.update(encrypted, 'hex', 'utf-8');
    result += decipher.final('utf-8');
    return result;
};
exports.decryption = decryption;
//# sourceMappingURL=encryption.js.map
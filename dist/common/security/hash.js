"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.myCompare = exports.myHash = void 0;
const bcrypt_1 = require("bcrypt");
const config_service_js_1 = require("../../config/config.service.js");
const myHash = async (plainText) => {
    return await (0, bcrypt_1.hash)(plainText, config_service_js_1.salt);
};
exports.myHash = myHash;
const myCompare = async (plainText, encrypted) => {
    return await (0, bcrypt_1.compare)(plainText, encrypted);
};
exports.myCompare = myCompare;
//# sourceMappingURL=hash.js.map
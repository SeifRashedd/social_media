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
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const zod_1 = require("zod");
const get_error_message_1 = __importStar(require("./get_error_message"));
const mongoose_1 = require("mongoose");
exports.default = {
    email: (lang) => zod_1.z.email({ error: (0, get_error_message_1.default)(get_error_message_1.keys.invalidEmail, lang) }),
    password: (lang) => zod_1.z.string()
        .min(5, { error: (0, get_error_message_1.default)(get_error_message_1.keys.shortPassword, lang) })
        .max(20, { error: (0, get_error_message_1.default)(get_error_message_1.keys.longPassword, lang) }),
    id: (lang) => zod_1.z.string().regex(/^[0-9a-fA-F]{24}$/, { error: (0, get_error_message_1.default)(get_error_message_1.keys.invalidId, lang), abort: true }).refine((data) => mongoose_1.Types.ObjectId.isValid(data)),
    file: (lang) => zod_1.z.strictObject({
        fieldname: zod_1.z.string(),
        originalname: zod_1.z.string(),
        encoding: zod_1.z.string(),
        mimetype: zod_1.z.string(),
        size: zod_1.z.number(),
        buffer: zod_1.z.instanceof(Buffer).optional(),
        path: zod_1.z.string(),
        destination: zod_1.z.string().optional(),
        filename: zod_1.z.string().optional(),
    }),
    page: (lang) => zod_1.z.coerce.number().default(1),
    limit: (lang) => zod_1.z.coerce.number().default(10),
};
//# sourceMappingURL=general_filed.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmEmailSchema = exports.signupSchema = exports.loginSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("../../common");
const loginBody = (lang) => zod_1.z.strictObject({
    email: common_1.gf.email(lang),
    password: common_1.gf.password(lang)
});
const loginSchema = (lang) => zod_1.z.object({
    body: loginBody(lang)
});
exports.loginSchema = loginSchema;
const signupSchema = (lang) => zod_1.z.object({
    body: loginBody(lang).extend({
        userName: zod_1.z.string()
            .min(5, { error: (0, common_1.getErrorMessage)(common_1.keys.shortUserName, lang) })
            .includes(" ", { error: (0, common_1.getErrorMessage)(common_1.keys.fullUserName, lang) }),
        phone: zod_1.z.e164({ error: (0, common_1.getErrorMessage)(common_1.keys.invalidPhone, lang) }),
        gender: zod_1.z.enum(common_1.genderEnum, { error: (0, common_1.getErrorMessage)(common_1.keys.invalidGender, lang) })
    })
});
exports.signupSchema = signupSchema;
const confirmEmailSchema = (lang) => zod_1.z.object({
    body: zod_1.z.strictObject({
        email: common_1.gf.email(lang),
        otp: zod_1.z.string().regex(/^[0-9]{6}$/, { error: (0, common_1.getErrorMessage)(common_1.keys.invalidOtp, lang) })
    })
});
exports.confirmEmailSchema = confirmEmailSchema;
//# sourceMappingURL=auth.schema.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const auth_service_1 = require("./auth.service");
const common_1 = require("../../common");
const auth_schema_1 = require("./auth.schema");
exports.authRouter = (0, express_1.Router)();
exports.authRouter.post('/signUp', (0, common_1.validation)(auth_schema_1.signupSchema), (0, common_1.responseFormater)(async (req, res, next) => {
    let data = await auth_service_1.authService.signup(req.validate.body);
    return {
        message: "user craeted",
        status: 201,
        data
    };
}));
exports.authRouter.post('/confirm-email', (0, common_1.validation)(auth_schema_1.confirmEmailSchema), (0, common_1.responseFormater)(async (req, res, next) => {
    let data = await auth_service_1.authService.confirmEmail(req.validate.body);
    return {
        message: "email confirmed",
        status: 200,
        data
    };
}));
exports.authRouter.post('/login', (0, common_1.validation)(auth_schema_1.loginSchema), (0, common_1.responseFormater)(async (req, res, next) => {
    let data = await auth_service_1.authService.login(req.validate.body);
    return {
        message: "login success",
        status: 200,
        data
    };
}));
//# sourceMappingURL=auth.controller.js.map
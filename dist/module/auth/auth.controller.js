"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const auth_service_1 = require("./auth.service");
const common_1 = require("../../common");
const auth_schema_1 = require("./auth.schema");
exports.authRouter = (0, express_1.Router)();
exports.authRouter.post('/signUp', (0, common_1.validation)(auth_schema_1.signupSchema), (0, common_1.responseFormater)(async (req, res, next) => {
    let data = auth_service_1.authService.signUp(req.body);
    return {
        message: "done from controller",
        status: 201,
        data: { name: 'ali' }
    };
}));
//# sourceMappingURL=auth.controller.js.map
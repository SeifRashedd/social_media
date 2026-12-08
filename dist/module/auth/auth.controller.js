"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const auth_service_1 = require("./auth.service");
exports.authRouter = (0, express_1.Router)();
exports.authRouter.post('/signUp', (req, res, next) => {
    let data = auth_service_1.authService.signUp();
    res.status(200).json({
        data
    });
});
//# sourceMappingURL=auth.controller.js.map
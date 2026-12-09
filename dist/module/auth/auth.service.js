"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const database_1 = require("../../database");
class AuthService {
    usermodel;
    constructor() {
        this.usermodel = database_1.userModel;
    }
    async signUp(data) {
        let user = await this.usermodel.create(data);
        return user.toObject();
    }
}
exports.AuthService = AuthService;
exports.authService = new AuthService();
//# sourceMappingURL=auth.service.js.map
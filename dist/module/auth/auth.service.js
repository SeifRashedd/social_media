"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const common_1 = require("../../common");
const mongoose_1 = require("mongoose");
class AuthService {
    userRepo;
    constructor() {
        this.userRepo = common_1.userRepo;
    }
    async signUp(data) {
        let user = await this.userRepo.create({ data });
        return user.toObject();
    }
    async profile(id) {
        let user = await this.userRepo.findOne({
            filter: { _id: mongoose_1.Types.ObjectId.createFromHexString(id) },
            // options : {lean : true}
        });
        user?.id;
    }
}
exports.AuthService = AuthService;
exports.authService = new AuthService();
//# sourceMappingURL=auth.service.js.map
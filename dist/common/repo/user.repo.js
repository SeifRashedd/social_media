"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRepo = exports.UserRepo = void 0;
const database_1 = require("../../database");
const base_repo_1 = require("./base.repo");
class UserRepo extends base_repo_1.BaseRepo {
    constructor() {
        super(database_1.userModel);
    }
}
exports.UserRepo = UserRepo;
exports.userRepo = new UserRepo();
//# sourceMappingURL=user.repo.js.map
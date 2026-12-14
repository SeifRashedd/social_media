"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const crypto_1 = require("crypto");
const common_1 = require("../../common");
class AuthService {
    userRepo;
    cacheService;
    constructor() {
        this.userRepo = common_1.userRepo;
        this.cacheService = common_1.cacheService;
    }
    createAndSendOtp = async ({ user, subject, maxTrials = 5, blockTtl = 900 }) => {
        let userId = user._id.toString();
        let blockKey = this.cacheService.userBlockOtpKey({ userId, subject });
        let trialsKey = this.cacheService.userTrialsOtpKey({ userId, subject });
        let remainingBlock = await this.cacheService.ttl({ key: blockKey });
        if (remainingBlock > 0)
            throw new common_1.tooManyRequestsException(`You cant request otp again, try after ${Math.ceil(remainingBlock / 60)} minutes`);
        let trials = await this.cacheService.get({ key: trialsKey });
        if (trials && Number(trials) >= maxTrials) {
            await this.cacheService.set({
                key: blockKey,
                value: true,
                ttl: blockTtl
            });
            await this.cacheService.del({ keys: trialsKey });
            throw new common_1.tooManyRequestsException(`You cant request otp again, try after ${Math.ceil(blockTtl / 60)} minutes`);
        }
        let otp = (0, crypto_1.randomInt)(100000, 1000000).toString();
        await this.cacheService.set({
            key: this.cacheService.userSubjectedOtpKey({ userId, subject }),
            value: otp,
            ttl: 300
        });
        common_1.emailEvent.emit(subject, {
            email: user.email,
            userName: `${user.firstName} ${user.lastName}`,
            otp,
            otpExpiresIn: 5
        });
        await this.cacheService.incr({ key: trialsKey });
    };
    signup = async (data) => {
        let exists = await this.userRepo.findOne({
            filter: { email: data.email },
            projection: { email: 1 }
        });
        if (exists)
            throw new common_1.conflictException("email already exists");
        data.password = await (0, common_1.myHash)(data.password);
        if (data.phone)
            data.phone = await (0, common_1.encryption)(data.phone);
        let user = await this.userRepo.create({ data });
        await this.createAndSendOtp({ user, subject: common_1.emailEventsEnum.SIGNUP });
        return user;
    };
}
exports.AuthService = AuthService;
exports.authService = new AuthService();
//# sourceMappingURL=auth.service.js.map
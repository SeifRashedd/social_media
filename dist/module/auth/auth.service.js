"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const crypto_1 = require("crypto");
const common_1 = require("../../common");
class AuthService {
    userRepo;
    cacheService;
    tokenService;
    constructor() {
        this.userRepo = common_1.userRepo;
        this.cacheService = common_1.cacheService;
        this.tokenService = common_1.tokenService;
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
    confirmEmail = async ({ email, otp }) => {
        try {
            let user = await this.userRepo.findOne({ filter: { email } });
            if (!user) {
                throw new common_1.notFoundException("user not found");
            }
            if (user.confirmEmail) {
                throw new common_1.badRequestException("user already confirmed");
            }
            let userId = user._id.toString();
            let subject = common_1.emailEventsEnum.SIGNUP;
            await this.verifyOtp({ userId, subject, otp });
            user.confirmEmail = new Date();
            await user.save();
            await this.cacheService.delByPrefix({ prefix: this.cacheService.userSubjectedOtpKey({ userId, subject }) });
            return user.toObject();
        }
        catch (e) {
            throw e;
        }
    };
    login = async ({ email, password }) => {
        let user = await this.userRepo.findOne({ filter: { email, provider: common_1.ProviderEnum.system } });
        if (!user || !(await (0, common_1.myCompare)(password, user.password))) {
            throw new common_1.unAuthorizedException("invalid email or password");
        }
        if (!user.confirmEmail) {
            throw new common_1.forbiddenException("please confirm your email first");
        }
        return this.tokenService.createTokens({ payload: { sub: user._id.toString() } });
    };
    verifyOtp = async ({ userId, subject, otp }) => {
        let otpKey = this.cacheService.userSubjectedOtpKey({ userId, subject });
        let wrongTrialsKey = this.cacheService.userWrongOtpTrialsKey({ userId, subject });
        let wrongBlockKey = this.cacheService.userWrongOtpBlockKey({ userId, subject });
        let maxWrongTrials = 5;
        let blockTtl = 900;
        let remainingBlock = await this.cacheService.ttl({ key: wrongBlockKey });
        if (remainingBlock > 0)
            throw new common_1.tooManyRequestsException(`Too many wrong otp, try after ${Math.ceil(remainingBlock / 60)} minutes`);
        let stored = await this.cacheService.get({ key: otpKey });
        if (!stored)
            throw new common_1.badRequestException("otp expired");
        if (String(stored) !== otp) {
            let wrongTrials = await this.cacheService.incr({ key: wrongTrialsKey });
            if (wrongTrials === 1)
                await this.cacheService.expire({ key: wrongTrialsKey, ttl: blockTtl });
            if (wrongTrials >= maxWrongTrials) {
                await this.cacheService.set({
                    key: wrongBlockKey,
                    value: true,
                    ttl: blockTtl
                });
                await this.cacheService.del({ keys: [wrongTrialsKey, otpKey] });
                throw new common_1.tooManyRequestsException(`Too many wrong otp, try after ${Math.ceil(blockTtl / 60)} minutes`);
            }
            throw new common_1.unAuthorizedException(`invalid otp, ${maxWrongTrials - wrongTrials} trials left`);
        }
        await this.cacheService.del({ keys: [otpKey, wrongTrialsKey, this.cacheService.userTrialsOtpKey({ userId, subject })] });
    };
}
exports.AuthService = AuthService;
exports.authService = new AuthService();
//# sourceMappingURL=auth.service.js.map
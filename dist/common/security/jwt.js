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
exports.tokenService = exports.TokenService = void 0;
const jsonwebtoken_1 = __importStar(require("jsonwebtoken"));
const crypto_1 = require("crypto");
const mongoose_1 = require("mongoose");
const config_service_1 = require("../../config/config.service");
const enums_1 = require("../enums");
const exceptions_1 = require("../exceptions");
const repo_1 = require("../repo");
const services_1 = require("../services");
class TokenService {
    userRepo;
    cacheService;
    constructor() {
        this.userRepo = repo_1.userRepo;
        this.cacheService = services_1.cacheService;
    }
    getSecret = ({ tokenType }) => {
        return tokenType === enums_1.tokenTypeEnum.REFRESH ? config_service_1.jwt_refresh_secret : config_service_1.jwt_access_secret;
    };
    createToken = ({ payload, secret = config_service_1.jwt_access_secret, options = {} }) => {
        return jsonwebtoken_1.default.sign(payload, secret, options);
    };
    createTokens = ({ payload, options = {} }) => {
        const jti = (0, crypto_1.randomUUID)();
        const accessToken = this.createToken({
            payload,
            secret: config_service_1.jwt_access_secret,
            options: { ...options, expiresIn: config_service_1.jwt_access_exp, jwtid: jti }
        });
        const refreshToken = this.createToken({
            payload,
            secret: config_service_1.jwt_refresh_secret,
            options: { ...options, expiresIn: config_service_1.jwt_refresh_exp, jwtid: jti }
        });
        return { accessToken, refreshToken };
    };
    verifyToken = async ({ token, tokenType = enums_1.tokenTypeEnum.ACCESS }) => {
        let decoded;
        try {
            decoded = jsonwebtoken_1.default.verify(token, this.getSecret({ tokenType }));
        }
        catch (e) {
            if (e instanceof jsonwebtoken_1.TokenExpiredError)
                throw new exceptions_1.unAuthorizedException("token expired");
            throw new exceptions_1.unAuthorizedException("invalid token");
        }
        if (typeof decoded === "string" || !decoded.sub || !decoded.jti || !decoded.iat || !/^[0-9a-fA-F]{24}$/.test(decoded.sub)) {
            throw new exceptions_1.unAuthorizedException("invalid token payload");
        }
        const isRevoked = await this.cacheService.exists({ key: this.cacheService.userRevokeKey({ userId: decoded.sub, jti: decoded.jti }) });
        if (isRevoked)
            throw new exceptions_1.unAuthorizedException("token is revoked");
        const user = await this.userRepo.findById({ id: mongoose_1.Types.ObjectId.createFromHexString(decoded.sub) });
        if (!user)
            throw new exceptions_1.unAuthorizedException("user not found");
        if (user.changeCredentialAt && Math.floor(user.changeCredentialAt.getTime() / 1000) > decoded.iat) {
            throw new exceptions_1.unAuthorizedException("token expired due to credential change");
        }
        return { decoded, user };
    };
}
exports.TokenService = TokenService;
exports.tokenService = new TokenService();
//# sourceMappingURL=jwt.js.map
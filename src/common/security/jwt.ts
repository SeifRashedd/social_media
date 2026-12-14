import jwt, { JwtPayload, SignOptions, TokenExpiredError } from "jsonwebtoken";
import { randomUUID } from "crypto";
import { Types } from "mongoose";
import { jwt_access_exp, jwt_access_secret, jwt_refresh_exp, jwt_refresh_secret } from "../../config/config.service";
import { tokenTypeEnum } from "../enums";
import { unAuthorizedException } from "../exceptions";
import { userRepo, UserRepo } from "../repo";
import { cacheService, CacheService } from "../services";
import type { HUser } from "../../database";

type ExpiresIn = NonNullable<SignOptions["expiresIn"]>

export class TokenService {
    private userRepo: UserRepo
    private cacheService: CacheService
    constructor() {
        this.userRepo = userRepo
        this.cacheService = cacheService
    }

    getSecret = ({ tokenType }: { tokenType: tokenTypeEnum }): string => {
        return tokenType === tokenTypeEnum.REFRESH ? jwt_refresh_secret : jwt_access_secret
    }

    createToken = ({ payload, secret = jwt_access_secret, options = {} }: { payload: object, secret?: string, options?: SignOptions }): string => {
        return jwt.sign(payload, secret, options)
    }

    createTokens = ({ payload, options = {} }: { payload: JwtPayload & { sub: string }, options?: SignOptions }): { accessToken: string, refreshToken: string } => {
        const jti = randomUUID()

        const accessToken = this.createToken({
            payload,
            secret: jwt_access_secret,
            options: { ...options, expiresIn: jwt_access_exp, jwtid: jti }
        })

        const refreshToken = this.createToken({
            payload,
            secret: jwt_refresh_secret,
            options: { ...options, expiresIn: jwt_refresh_exp as ExpiresIn, jwtid: jti }
        })

        return { accessToken, refreshToken }
    }

    verifyToken = async ({ token, tokenType = tokenTypeEnum.ACCESS }: { token: string, tokenType?: tokenTypeEnum }): Promise<{ decoded: JwtPayload, user: HUser }> => {
        let decoded: string | JwtPayload
        try {
            decoded = jwt.verify(token, this.getSecret({ tokenType }))
        } catch (e) {
            if (e instanceof TokenExpiredError) throw new unAuthorizedException("token expired")
            throw new unAuthorizedException("invalid token")
        }

        if (typeof decoded === "string" || !decoded.sub || !decoded.jti || !decoded.iat || !/^[0-9a-fA-F]{24}$/.test(decoded.sub)) {
            throw new unAuthorizedException("invalid token payload")
        }

        const isRevoked = await this.cacheService.exists({ key: this.cacheService.userRevokeKey({ userId: decoded.sub, jti: decoded.jti }) })
        if (isRevoked) throw new unAuthorizedException("token is revoked")

        const user = await this.userRepo.findById({ id: Types.ObjectId.createFromHexString(decoded.sub) })
        if (!user) throw new unAuthorizedException("user not found")

        if (user.changeCredentialAt && Math.floor(user.changeCredentialAt.getTime() / 1000) > decoded.iat) {
            throw new unAuthorizedException("token expired due to credential change")
        }

        return { decoded, user }
    }
}

export const tokenService = new TokenService()

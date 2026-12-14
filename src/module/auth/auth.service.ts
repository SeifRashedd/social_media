import { randomInt } from 'crypto';
import { signUpDTO } from './dto/signup.dto';
import { badRequestException, CacheService, cacheService, conflictException, emailEvent, emailEventsEnum, encryption, forbiddenException, IUser, myCompare, myHash, notFoundException, ProviderEnum, tokenService, TokenService, tooManyRequestsException, unAuthorizedException, userRepo, UserRepo } from '../../common';
import { HUser } from '../../database';
import { confirmEmailDTO } from './dto/confirm_email.dto';
import { loginDTO } from './dto/login.dto';




export class AuthService {
    private userRepo: UserRepo
    private cacheService: CacheService
    private tokenService: TokenService
    constructor() {
        this.userRepo = userRepo
        this.cacheService = cacheService
        this.tokenService = tokenService
    }


    private createAndSendOtp = async ({ user, subject, maxTrials = 5, blockTtl = 900 }: {
        user: HUser,
        subject: emailEventsEnum,
        maxTrials?: number,
        blockTtl?: number
    }) => {
        let userId = user._id.toString()
        let blockKey = this.cacheService.userBlockOtpKey({ userId, subject })
        let trialsKey = this.cacheService.userTrialsOtpKey({ userId, subject })

        let remainingBlock = await this.cacheService.ttl({ key: blockKey })
        if (remainingBlock > 0) throw new tooManyRequestsException(`You cant request otp again, try after ${Math.ceil(remainingBlock / 60)} minutes`)

        let trials: string | number | null = await this.cacheService.get({ key: trialsKey })
        if (trials && Number(trials) >= maxTrials) {
            await this.cacheService.set({
                key: blockKey,
                value: true,
                ttl: blockTtl
            })
            await this.cacheService.del({ keys: trialsKey })
            throw new tooManyRequestsException(`You cant request otp again, try after ${Math.ceil(blockTtl / 60)} minutes`)
        }

        let otp = randomInt(100000, 1000000).toString()

        await this.cacheService.set({
            key: this.cacheService.userSubjectedOtpKey({ userId, subject }),
            value: otp,
            ttl: 300
        })

        emailEvent.emit(subject, {
            email: user.email,
            userName: `${user.firstName} ${user.lastName}`,
            otp,
            otpExpiresIn: 5
        })

        await this.cacheService.incr({ key: trialsKey })
    }



    signup = async (data: signUpDTO) => {
        let exists = await this.userRepo.findOne({
            filter: { email: data.email },
            projection: { email: 1 }
        })

        if (exists) throw new conflictException("email already exists")
        data.password = await myHash(data.password);
        if (data.phone) data.phone = await encryption(data.phone);
        let user = await this.userRepo.create({ data });
        await this.createAndSendOtp({ user, subject: emailEventsEnum.SIGNUP })
        return user;
    }




    confirmEmail = async ({ email, otp }: confirmEmailDTO): Promise<IUser> => {
        try {
            let user = await this.userRepo.findOne({ filter: { email } })

            if (!user) {
                throw new notFoundException("user not found")
            }

            if (user.confirmEmail) {
                throw new badRequestException("user already confirmed")
            }

            let userId = user._id.toString()
            let subject = emailEventsEnum.SIGNUP

            await this.verifyOtp({ userId, subject, otp })

            user.confirmEmail = new Date()
            await user.save()
            await this.cacheService.delByPrefix({ prefix: this.cacheService.userSubjectedOtpKey({ userId, subject }) })
            return user.toObject()
        } catch (e) {
            throw e
        }
    }




    login = async ({ email, password }: loginDTO): Promise<{ accessToken: string, refreshToken: string }> => {
        let user = await this.userRepo.findOne({ filter: { email, provider: ProviderEnum.system } })

        if (!user || !(await myCompare(password, user.password))) {
            throw new unAuthorizedException("invalid email or password")
        }

        if (!user.confirmEmail) {
            throw new forbiddenException("please confirm your email first")
        }

        return this.tokenService.createTokens({ payload: { sub: user._id.toString() } })
    }




    private verifyOtp = async ({ userId, subject, otp }: {
        userId: string,
        subject: emailEventsEnum,
        otp: string
    }) => {

        let otpKey = this.cacheService.userSubjectedOtpKey({ userId, subject })
        let wrongTrialsKey = this.cacheService.userWrongOtpTrialsKey({ userId, subject })
        let wrongBlockKey = this.cacheService.userWrongOtpBlockKey({ userId, subject })
        let maxWrongTrials = 5
        let blockTtl = 900

        let remainingBlock = await this.cacheService.ttl({ key: wrongBlockKey })
        if (remainingBlock > 0) throw new tooManyRequestsException(`Too many wrong otp, try after ${Math.ceil(remainingBlock / 60)} minutes`)

        let stored = await this.cacheService.get({ key: otpKey })
        if (!stored) throw new badRequestException("otp expired")

        if (String(stored) !== otp) {
            let wrongTrials = await this.cacheService.incr({ key: wrongTrialsKey })
            if (wrongTrials === 1) await this.cacheService.expire({ key: wrongTrialsKey, ttl: blockTtl })
            if (wrongTrials >= maxWrongTrials) {
                await this.cacheService.set({
                    key: wrongBlockKey,
                    value: true,
                    ttl: blockTtl
                })
                await this.cacheService.del({ keys: [wrongTrialsKey, otpKey] })
                throw new tooManyRequestsException(`Too many wrong otp, try after ${Math.ceil(blockTtl / 60)} minutes`)
            }
            throw new unAuthorizedException(`invalid otp, ${maxWrongTrials - wrongTrials} trials left`)
        }

        await this.cacheService.del({ keys: [otpKey, wrongTrialsKey, this.cacheService.userTrialsOtpKey({ userId, subject })] })
    }
}




export const authService = new AuthService()
import { randomInt } from 'crypto';
import { signUpDTO } from './dto/signup.dto';
import { CacheService, cacheService, conflictException, emailEvent, emailEventsEnum, encryption, myHash, tooManyRequestsException, userRepo, UserRepo } from '../../common';
import { HUser } from '../../database';




export class AuthService {
    userRepo: UserRepo
    cacheService: CacheService
    constructor() {
        this.userRepo = userRepo
        this.cacheService = cacheService
    }


    createAndSendOtp = async ({ user, subject, maxTrials = 5, blockTtl = 900 }: {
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

}




export const authService = new AuthService()
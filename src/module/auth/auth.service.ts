import { signUpDTO } from './dto/signup.dto';
import { CacheService, cacheService, IUser, userRepo, UserRepo } from '../../common';
import { Types } from 'mongoose';
import { HUser } from '../../database';


export class AuthService {
    userRepo: UserRepo
    cacheService: CacheService
    constructor() {
        this.userRepo = userRepo
        this.cacheService = cacheService
    }


    async signUp(data: signUpDTO): Promise<IUser> {
        let user: HUser = await this.userRepo.create({ data })
        return user.toObject();
    }


    async profile(id: string) {
        let user = await this.userRepo.findOne({
            filter: { _id: Types.ObjectId.createFromHexString(id) },
            // options : {lean : true}
        })

        user?.id

    }
}




export const authService = new AuthService()
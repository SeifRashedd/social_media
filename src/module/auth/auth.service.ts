import { signUpDTO } from './dto/signup.dto';
import { IUser, userRepo, UserRepo } from '../../common';
import { Model, Types } from 'mongoose';
import { HUser, userModel } from '../../database';


export class AuthService {
    userRepo: UserRepo
    constructor() {
        this.userRepo = userRepo
    }


    async signUp(data: signUpDTO): Promise<IUser> {
        let user: HUser = await this.userRepo.create(data)
        return user.toObject();
    }


    async profile(id: string) {
        let user = await this.userRepo.findOne({
            filter : {_id : Types.ObjectId.createFromHexString(id)},
            // options : {lean : true}
        })

        user?.id

    }
}




export const authService = new AuthService()
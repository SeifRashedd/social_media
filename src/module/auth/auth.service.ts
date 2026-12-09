import { signUpDTO } from './dto/signup.dto';
import { IUser } from '../../common';
import { Model } from 'mongoose';
import { HUser, userModel } from '../../database';


export class AuthService {
    usermodel: Model<IUser>
    constructor() {
        this.usermodel = userModel
    }


    async signUp(data: signUpDTO): Promise<IUser> {
        let user: HUser = await this.usermodel.create(data)
        return user.toObject();
    }
}




export const authService = new AuthService()
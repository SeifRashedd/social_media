import { userModel } from "../../database";
import { IUser } from "../interface";
import { BaseRepo } from "./base.repo";


export class UserRepo extends BaseRepo<IUser> {
    constructor() {
        super(userModel)
    }
}





export const userRepo = new UserRepo();
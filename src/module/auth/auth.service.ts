import type { Request, Response, NextFunction } from 'express';
import { signUpDTO } from './dto/signup.dto';


export class AuthService {

    constructor() { }


    async signUp(data:signUpDTO) {
      
    }
}




export const authService = new AuthService()
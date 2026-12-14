import { Router } from "express";
import type { Request, Response, NextFunction } from 'express';

import { authService } from "./auth.service";
import { IResponse, IUser, responseFormater, validation } from "../../common";
import { confirmEmailSchema, loginSchema, signupSchema } from "./auth.schema";


export const authRouter = Router()



authRouter.post('/signUp', validation(signupSchema), responseFormater(async (req: Request, res: Response, next: NextFunction): Promise<IResponse<IUser>> => {
    let data = await authService.signup(req.validate.body)
    return {
        message: "user craeted",
        status: 201,
        data
    }
}))


authRouter.post('/confirm-email', validation(confirmEmailSchema),
    responseFormater(async (req: Request, res: Response, next: NextFunction): Promise<IResponse<IUser>> => {
        let data: IUser = await authService.confirmEmail(req.validate.body)

        return {
            message: "email confirmed",
            status: 200,
            data
        }
    }))

authRouter.post('/login', validation(loginSchema),
    responseFormater(async (req: Request, res: Response, next: NextFunction): Promise<IResponse<{ accessToken: string, refreshToken: string }>> => {
        let data = await authService.login(req.validate.body)

        return {
            message: "login success",
            status: 200,
            data
        }
    }))

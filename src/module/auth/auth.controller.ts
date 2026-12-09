import { Router } from "express";
import type { Request, Response, NextFunction } from 'express';

import { authService } from "./auth.service";
import { IResponse, IUser, responseFormater, validation } from "../../common";
import { signupSchema } from "./auth.schema";


export const authRouter = Router()



authRouter.post('/signUp', validation(signupSchema), responseFormater(async (req: Request, res: Response, next: NextFunction): Promise<IResponse<IUser>> => {
    let data = await authService.signUp(req.validate.body)
    return {
        message: "user craeted",
        status: 201,
        data
    }
}))
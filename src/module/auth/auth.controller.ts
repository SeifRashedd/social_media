import { Router } from "express";
import type { Request, Response, NextFunction } from 'express';

import { authService } from "./auth.service";
import { responseFormater, validation } from "../../common";
import { signupSchema } from "./auth.schema";


export const authRouter = Router()



authRouter.post('/signUp', validation(signupSchema), responseFormater(async (req: Request, res: Response, next: NextFunction) => {
    let data = authService.signUp(req.body)
    return {
        message: "done from controller",
        status: 201,
        data: { name: 'ali' }
    }
}))
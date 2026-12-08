import { Router } from "express";
import { authService } from "./auth.service";


export const authRouter = Router()



authRouter.post('/signUp', (req, res, next) => {
    let data = authService.signUp()
    res.status(200).json({
        data
    })
})
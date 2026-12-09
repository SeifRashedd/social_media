import type { Request, Response, NextFunction } from 'express';


export const responseFormater = (handler: any) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        let data = await handler(req, res, next)
        if (res.headersSent) return;
        res.status(data?.status || 200).json({
            message: data?.message ?? 'done',
            data: data?.data ?? {}
        })
    }
}
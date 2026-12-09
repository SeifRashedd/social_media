import type { Request, Response, NextFunction } from 'express'
import { langEnum } from '../enums'
import { ZodType } from 'zod'


type validationSchema = (lang: langEnum) => ZodType

export const validation = (schema: validationSchema) => {
    return (req: Request, res: Response, next: NextFunction) => {

        const lang: number = Number(req.headers['accept-language']) || 1
        const zodSchema = typeof schema === 'function' ? schema(lang) : schema
        let { success, error, data } = zodSchema.safeParse({
            params: req.params,
            body: req.body,
            query: req.query,
            headers: req.headers,

        })
        if (!success) {
            throw error
        }
        req.validate = data
        next()
    }
}

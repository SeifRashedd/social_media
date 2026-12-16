import { z } from 'zod'
import { langEnum, genderEnum, gf, getErrorMessage, keys } from '../../common'



const loginBody = (lang: langEnum) => z.strictObject({
    email: gf.email(lang),
    password: gf.password(lang)
})

export const loginSchema = (lang: langEnum) => z.object({
    body: loginBody(lang)
})

export const loginWithGoogleSchema = (lang: langEnum) => z.object({
    idToken: z.string()
})

export const signupSchema = (lang: langEnum) => z.object({
    body: loginBody(lang).extend({
        userName: z.string()
            .min(5, { error: getErrorMessage(keys.shortUserName, lang) })
            .includes(" ", { error: getErrorMessage(keys.fullUserName, lang) }),
        phone: z.e164({ error: getErrorMessage(keys.invalidPhone, lang) }),
        gender: z.enum(genderEnum, { error: getErrorMessage(keys.invalidGender, lang) })
    })
})

export const confirmEmailSchema = (lang: langEnum) => z.object({
    body: z.strictObject({
        email: gf.email(lang),
        otp: z.string().regex(/^[0-9]{6}$/, { error: getErrorMessage(keys.invalidOtp, lang) })
    })
})
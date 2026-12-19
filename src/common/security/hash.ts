import { hash, compare } from "bcrypt"
import { salt } from "../../config/config.service.js"

export const myHash = async ({ plainText }: { plainText: string }) => {
    return await hash(plainText, salt)
}


export const myCompare = async (plainText: string, encrypted: string) => {
    return await compare(plainText, encrypted)
}
import crypto from "crypto";
import { encKey, encIvLength, encAlgo } from "../../config/config.service";
import { internalException } from "../exceptions";


let key = Buffer.from(encKey, 'hex');

export const encryption = (plainText: string): string => {
    if (plainText == undefined) return plainText
    const iv = crypto.randomBytes(encIvLength);
    let cipherIv = crypto.createCipheriv(encAlgo, key, iv);
    let result = cipherIv.update(plainText, 'utf-8', 'hex');
    result += cipherIv.final('hex');
    return `${iv.toString('hex')}::${result}`
}


export const decryption = (cypherText: string) => {
    let [hexIv, encrypted] = cypherText.split('::');
    if (!hexIv) throw new internalException("invalid hexIv missing")
    const iv = Buffer.from(hexIv, 'hex');
    let decipher = crypto.createDecipheriv(encAlgo, key, iv);
    if (!encrypted) throw new internalException("invalid encrypted missing")
    let result = decipher.update(encrypted, 'hex', 'utf-8');
    result += decipher.final('utf-8');
    return result;
}
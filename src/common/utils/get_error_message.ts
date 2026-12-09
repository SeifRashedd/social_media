import { langEnum } from "../enums/index.js"

const messages = {
    invalidEmail: {
        ar: 'البريد الالكتروني غير صحيح',
        en: 'invalid email'
    },
    shortPassword: {
        ar: 'كلمه السر قصيره جدا',
        en: 'password is too short'
    },
    longPassword: {
        ar: 'كلمه السر طويله جدا',
        en: 'password is too long'
    },
    invalidId: {
        ar: 'id غير صحيح',
        en: 'invalid id'
    },
    shortUserName: {
        ar: 'اسم المستخدم قصير جدا',
        en: 'user name is too short'
    },
    fullUserName: {
        ar: 'اسم المستخدم لازم يكون الاسم الاول والاخير بينهم مسافه',
        en: 'user name must be first and last name separated by a space'
    },
    invalidPhone: {
        ar: 'رقم الهاتف غير صحيح، لازم يبدأ بـ +',
        en: 'invalid phone number, must start with +'
    },
    invalidGender: {
        ar: 'النوع غير صحيح، لازم يكون 0 (ذكر) او 1 (انثى)',
        en: 'invalid gender, must be 0 (male) or 1 (female)'
    },
    invalidOtp: {
        ar: 'الكود لازم يكون من 4 لـ 6 أرقام',
        en: 'otp must be 4 to 6 digits'
    },
} as const;

export type MessageKey = keyof typeof messages;

export const keys = Object.fromEntries(
    Object.keys(messages).map((k) => [k, k])
) as Record<MessageKey, MessageKey>;

export default (key: MessageKey, lang: langEnum): string => {
    const langString = lang === langEnum.ar ? 'ar' : 'en';
    return messages[key][langString];
};

import { genderEnum, ProviderEnum } from "../enums";

export interface IUser {
    firstName: string,
    lastName: string,
    email: string,
    gender: genderEnum,
    password: string,
    phone: string,
    provider: ProviderEnum,
    image?: string,
    confirmEmail?: Date,
    changeCredentialAt?: Date,
}
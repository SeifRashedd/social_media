export interface IResponse<T> {
    status: number
    message: string
    data: T | any
}   

export interface ILoginResponse {
    accessToken: string
    refreshToken: string
}

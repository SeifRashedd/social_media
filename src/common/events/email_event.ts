import EventEmitter from "events";
import { emailEventsEnum } from "../enums";
import { sendMail } from "../services/mail.service";
import { emailTemp } from "../template";


type OtpEmailPayload = {
    email: string,
    userName: string,
    otp: string,
    otpExpiresIn: number
}

export const emailEvent = new EventEmitter();

emailEvent.on(emailEventsEnum.SIGNUP, async ({ email, userName, otp, otpExpiresIn }: OtpEmailPayload) => {
    try {
        await sendMail({
            receivers: { to: [email] },
            subject: "Welcome to Saraha - confirm your email",
            html: emailTemp({
                title: "Welcome to Saraha",
                userName,
                message: "Your account was created successfully. Use the code below to confirm your email.",
                otp,
                otpExpiresIn
            })
        })
    } catch (error) {
        console.log("signup email error:", error)
    }
})

emailEvent.on(emailEventsEnum.FORGET, async ({ email, userName, otp, otpExpiresIn }: OtpEmailPayload) => {
    try {
        await sendMail({
            receivers: { to: [email] },
            subject: "Forget Password",
            html: emailTemp({
                title: "Forget Password",
                userName,
                message: "Reset your password using the code below.",
                otp,
                otpExpiresIn
            })
        })
    } catch (error) {
        console.log("forget password email error:", error)
    }
})

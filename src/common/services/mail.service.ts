import nodemailer from "nodemailer";
import type { SMTPSentMessageInfo } from "nodemailer/lib/smtp-transport";
import { email_user, pass_user } from "../../config/config.service";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: email_user,
        pass: pass_user
    }
})


transporter.verify()
    .then(() => console.log("connected to email"))
    .catch((error) => console.log("email connection error:", error.message))


export const sendMail = async ({
    receivers,
    subject,
    html
}: {
    receivers: {
        to: string[],
        cc?: string[],
        bcc?: string[]
    },
    subject: string,
    html: string
}) => {
    try {
        let info: SMTPSentMessageInfo = await transporter.sendMail({
            from: `"Social Media" <${email_user}>`,
            ...receivers,
            subject,
            html
        })
        console.log(info)
        return info
    } catch (e) {
        console.error(e)
    }
}

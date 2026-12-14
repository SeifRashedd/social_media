"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailEvent = void 0;
const events_1 = __importDefault(require("events"));
const enums_1 = require("../enums");
const mail_service_1 = require("../services/mail.service");
const template_1 = require("../template");
exports.emailEvent = new events_1.default();
exports.emailEvent.on(enums_1.emailEventsEnum.SIGNUP, async ({ email, userName, otp, otpExpiresIn }) => {
    try {
        await (0, mail_service_1.sendMail)({
            receivers: { to: [email] },
            subject: "Welcome to Saraha - confirm your email",
            html: (0, template_1.emailTemp)({
                title: "Welcome to Saraha",
                userName,
                message: "Your account was created successfully. Use the code below to confirm your email.",
                otp,
                otpExpiresIn
            })
        });
    }
    catch (error) {
        console.log("signup email error:", error);
    }
});
exports.emailEvent.on(enums_1.emailEventsEnum.FORGET, async ({ email, userName, otp, otpExpiresIn }) => {
    try {
        await (0, mail_service_1.sendMail)({
            receivers: { to: [email] },
            subject: "Forget Password",
            html: (0, template_1.emailTemp)({
                title: "Forget Password",
                userName,
                message: "Reset your password using the code below.",
                otp,
                otpExpiresIn
            })
        });
    }
    catch (error) {
        console.log("forget password email error:", error);
    }
});
//# sourceMappingURL=email_event.js.map
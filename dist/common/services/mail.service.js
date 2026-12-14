"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendMail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_service_1 = require("../../config/config.service");
const transporter = nodemailer_1.default.createTransport({
    service: "gmail",
    auth: {
        user: config_service_1.email_user,
        pass: config_service_1.pass_user
    }
});
transporter.verify()
    .then(() => console.log("connected to email"))
    .catch((error) => console.log("email connection error:", error.message));
const sendMail = async ({ receivers, subject, html }) => {
    try {
        let info = await transporter.sendMail({
            from: `"Social Media" <${config_service_1.email_user}>`,
            ...receivers,
            subject,
            html
        });
        console.log(info);
        return info;
    }
    catch (e) {
        console.error(e);
    }
};
exports.sendMail = sendMail;
//# sourceMappingURL=mail.service.js.map
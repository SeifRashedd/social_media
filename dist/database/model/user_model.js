"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const common_1 = require("../../common");
const userSchema = new mongoose_1.default.Schema({
    firstName: {
        type: String,
        maxLength: 50,
        minLength: 2,
        required: true,
    },
    lastName: {
        type: String,
        maxLength: 50,
        minLength: 2,
        required: true,
    },
    email: {
        type: String,
        maxLength: 50,
        minLength: 2,
        unique: true,
        required: true,
    },
    gender: {
        type: Number,
        enum: common_1.genderEnum,
        default: common_1.genderEnum.male,
    },
    password: {
        type: String,
        required: function () {
            return this.provider == common_1.ProviderEnum.system;
        },
    },
    phone: {
        type: String,
    },
    provider: {
        type: Number,
        enum: common_1.ProviderEnum,
        default: common_1.ProviderEnum.system,
    },
    image: String,
    changeCredentialAt: Date,
    confirmEmail: Date
}, {
    timestamps: true,
    strict: true,
    strictQuery: true,
    toJSON: {
        virtuals: true,
        transform: (_doc, ret) => {
            const { password, ...rest } = ret;
            return rest;
        },
    },
    toObject: {
        virtuals: true,
        transform: (_doc, ret) => {
            const { password, ...rest } = ret;
            return rest;
        },
    },
    autoIndex: true,
});
userSchema.virtual("userName").set(function (value) {
    const [firstName, lastName] = value.split(" ");
    this.firstName = firstName;
    this.lastName = lastName;
}).get(function () {
    return `${this.firstName} ${this.lastName}`;
});
exports.userModel = mongoose_1.default.model("User", userSchema);
//# sourceMappingURL=user_model.js.map
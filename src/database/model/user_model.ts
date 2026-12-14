import mongoose, { HydratedDocument } from "mongoose";
import { genderEnum, ProviderEnum, IUser } from "../../common";

const userSchema = new mongoose.Schema<IUser>({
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
        enum: genderEnum,
        default: genderEnum.male,
    },
    password: {
        type: String,
        required: function (this: IUser): boolean {
            return this.provider == ProviderEnum.system
        },
    },
    phone: {
        type: String,
    },
    provider: {
        type: Number,
        enum: ProviderEnum,
        default: ProviderEnum.system,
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
            const { password, ...rest } = ret
            return rest
        },
    },
    toObject: {
        virtuals: true,
        transform: (_doc, ret) => {
            const { password, ...rest } = ret
            return rest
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


export type HUser = HydratedDocument<IUser>
export const userModel = mongoose.model<IUser>("User", userSchema);

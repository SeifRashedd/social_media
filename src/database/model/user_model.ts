import mongoose, { HydratedDocument } from "mongoose";
import { genderEnum, ProviderEnum, IUser, myHash, encryption, internalException } from "../../common";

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
    confirmEmail: Date,
    deletedAt: Date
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

userSchema.post("validate", function () {
    console.log({
        from: "post validate",
        doc: this
    })
})

userSchema.pre("save", async function (this: HUser & { wasNew: boolean }) {
    console.log({
        from: "pre save",
        doc: this
    })

    this.wasNew = this.isNew
    if (this.isModified("password")) {
        this.password = await myHash({
            plainText: this.password
        })
    }

    if (this.isModified("phone")) {
        this.phone = encryption(this.phone ?? undefined)
    }


    console.log(this.isNew)

})

userSchema.post("save", function (this: HUser & { wasNew: boolean }) {

    console.log(this.wasNew)
    console.log({
        from: "post save",
        doc: this
    })
})


userSchema.pre("deleteOne", function () {
    console.log({ from: "query" })
    console.log({
        query: this.getQuery(),
        options: this.getOptions(),
    })

    this.setQuery({ ...this.getQuery(), deletedAt: { $exists: true, $ne: null } })
    console.log(this.getQuery())
    // throw new internalException()
})

userSchema.pre("updateOne", function () {
    let query = this.getQuery()
    let update: any = this.getUpdate()
    if (!update) throw new internalException()
    console.log(update["$unset"]?.deletedAt)
    console.log(this.getUpdate())

    if (update["$unset"] && update["$unset"].deletedAt) {
        this.setQuery({ ...query, deletedAt: { $exists: true } })
    } else {
        this.setQuery({ ...query, deletedAt: { $exists: false } })
    }
    console.log(this.getQuery())
})

userSchema.pre(["findOne", "findOneAndUpdate", "findOneAndDelete"], function () {
    let options = this.getOptions()
    console.log(options)
    if (options["paranoid"] !== false)
        this.setQuery({ ...this.getQuery(), deletedAt: { $exists: false } })


    console.log(this.getQuery())
})




userSchema.virtual("userName").set(function (value) {
    const [firstName, lastName] = value.split(" ");
    this.firstName = firstName;
    this.lastName = lastName;
}).get(function () {
    return `${this.firstName} ${this.lastName}`;
});




export type HUser = HydratedDocument<IUser>
export const userModel = mongoose.model<IUser>("User", userSchema);

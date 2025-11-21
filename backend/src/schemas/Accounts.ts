import mongoose from "mongoose";

const accountSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
    },
    {
        toObject: {
            virtuals: true,
            transform: (doc, ret) => {
                delete (ret as any)._id;
                delete (ret as any).__v;
                return ret;
            },
        },
        toJSON: {
            virtuals: true,
            transform: (doc, ret) => {
                delete (ret as any)._id;
                delete (ret as any).__v;
                return ret;
            },
        },
    }
);

export const Accounts = mongoose.model("Accounts", accountSchema);

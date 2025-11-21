import { Lucia } from "lucia";
import { MongodbAdapter } from "@lucia-auth/adapter-mongodb";
import MongooseInstance from "./mongoose.js"; // Import your Mongoose class
import { Types } from "mongoose";

let luciaInstance: Lucia | null = null;

export async function initializeLucia() {
    if (luciaInstance) {
        return luciaInstance;
    }

    const mongooseInstance = await MongooseInstance.connect();

    const adapter = new MongodbAdapter(
        mongooseInstance.connection.collection("sessions"),
        mongooseInstance.connection.collection("accounts")
    );

    luciaInstance = new Lucia(adapter, {
        sessionCookie: {
            attributes: {
                secure: process.env.NODE_ENV === "production",
            },
        },
        getUserAttributes: (attributes) => ({ email: attributes.email }),
    });

    return luciaInstance;
}

declare module "lucia" {
    interface Register {
        Lucia: Awaited<ReturnType<typeof initializeLucia>>;
        UserId: Types.ObjectId;
        DatabaseUserAttributes: { email: string };
    }
}

import mongoose, { Mongoose } from "mongoose";

declare global {
    var mongoose: any;
}

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { connection: null, promise: null };
}

class MongooseInstance {
    uri: string;
    constructor() {
        this.uri = `mongodb://${process.env.MONGO_INITDB_ROOT_USERNAME}:${process.env.MONGO_INITDB_ROOT_PASSWORD}@${process.env.MONGO_CONTAINER_NAME}:${process.env.MONGO_PORT}/${process.env.MONGO_DB_NAME}?authSource=admin`;
    }
    async connect(): Promise<Mongoose> {
        // 1. CHECK: If state is 1 (Connected), return immediately.
        if (mongoose.connection.readyState === 1) {
            console.log("MongoDB already connected.");
            return cached.connection;
        }

        if (!cached.promise) {
            const opts = {
                bufferCommands: false,
            };

            console.log("Creating new MongoDB connection...");
            cached.promise = mongoose.connect(this.uri, opts).then((mongooseInstance) => {
                return mongooseInstance;
            });
        }

        try {
            cached.connection = await cached.promise;
            console.log("MongoDB connected successfully.");
            return cached.connection;
        } catch (e) {
            // If error, clear the promise so we can try again next time
            cached.promise = null;
            throw e;
        }
    }
}

// Export a single instance of the class (Singleton)
export default new MongooseInstance();

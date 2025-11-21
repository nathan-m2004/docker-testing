import express from "express";
import Routes from "./src/routes/main.js";
import { errorMiddleware } from "./src/middleware/errorMiddleware.js";
import MongooseInstance from "./src/utils/mongoose.js";

import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = express();
const port = process.env.BACKEND_PORT;

MongooseInstance.connect();

app.use(express.json());
app.use("/", Routes);
app.use(errorMiddleware);
app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});

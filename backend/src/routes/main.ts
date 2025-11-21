import express from "express";
import { GetAccounts, PostAccount, Login, GetUser, Logout, DeleteUser } from "../controllers/accounts.js";
const router = express.Router();

router.get("/accounts", GetAccounts);

router.post("/register", PostAccount);

router.post("/login", Login);

router.get("/user", GetUser);

router.get("/logout", Logout);

router.get("/delete", DeleteUser);

export default router;

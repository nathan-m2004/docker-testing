import { Request, Response, NextFunction } from "express";
import { AccountValidator } from "../schemas/valibot.js";
import { AppError } from "../utils/error.js";
import { hash } from "argon2";
import { Accounts } from "../schemas/Accounts.js";
import { verify } from "argon2";
import { initializeLucia } from "../utils/lucia.js";

export async function DeleteUser(req: Request, res: Response, next: NextFunction): Promise<any> {
    try {
        const lucia = await initializeLucia();
        const sessionId = lucia.readSessionCookie(req.headers.cookie ?? "");

        if (!sessionId) {
            throw new AppError("No session found", 401);
        }

        const { session, user } = await lucia.validateSession(sessionId);

        if (!session) {
            const sessionCookie = lucia.createBlankSessionCookie();
            res.append("Set-Cookie", sessionCookie.serialize());
            throw new AppError("Invalid session", 401);
        }

        const deletedUser = await Accounts.findByIdAndDelete(user.id);

        const sessionCookie = lucia.createBlankSessionCookie();

        return res
            .status(200)
            .append("Set-Cookie", sessionCookie.serialize())
            .json({ user: deletedUser, message: "Deleted user successfully" });
    } catch (error) {
        next(error);
    }
}

export async function Logout(req: Request, res: Response, next: NextFunction): Promise<any> {
    try {
        const lucia = await initializeLucia();
        const sessionId = lucia.readSessionCookie(req.headers.cookie ?? "");

        if (!sessionId) {
            return res.status(200).send();
        }

        await lucia.invalidateSession(sessionId);
        const sessionCookie = lucia.createBlankSessionCookie();

        return res
            .status(200)
            .append("Set-Cookie", sessionCookie.serialize())
            .json({ message: "Logged out successfully" });
    } catch (error) {
        next(error);
    }
}

export async function GetUser(req: Request, res: Response, next: NextFunction): Promise<any> {
    try {
        const lucia = await initializeLucia();
        const sessionId = lucia.readSessionCookie(req.headers.cookie ?? "");

        if (!sessionId) {
            throw new AppError("No session found", 401);
        }

        const { session, user } = await lucia.validateSession(sessionId);

        if (!session) {
            const sessionCookie = lucia.createBlankSessionCookie();
            res.append("Set-Cookie", sessionCookie.serialize());
            throw new AppError("Invalid session", 401);
        }

        if (session.fresh) {
            // Create a new cookie with the extended expiry
            const sessionCookie = lucia.createSessionCookie(session.id);
            res.append("Set-Cookie", sessionCookie.serialize());
        }

        return res.json({ user });
    } catch (error) {
        next(error);
    }
}

export async function Login(req: Request, res: Response, next: NextFunction): Promise<any> {
    try {
        const { email, password } = req.body;

        const user = await Accounts.findOne({ email: email });
        if (!user) {
            throw new AppError("Invalid Email", 400);
        }

        const validPassword = await verify(user.password, password);
        if (!validPassword) {
            throw new AppError("Invalid password", 400);
        }

        const lucia = await initializeLucia();
        const session = await lucia.createSession(user._id, {});
        const sessionCookie = lucia.createSessionCookie(session.id);

        const userResponse = {
            id: user._id.toString(),
            email: user.email,
        };

        return res.status(200).append("Set-Cookie", sessionCookie.serialize()).json({
            user: userResponse,
            message: "Logged in successfully!",
        });
    } catch (error) {
        next(error);
    }
}

export async function GetAccounts(req: Request, res: Response, next: NextFunction): Promise<any> {
    try {
        const accounts = await Accounts.find().select("-password");
        return res.status(200).json(accounts);
    } catch (error) {
        next(error);
    }
}

export async function PostAccount(req: Request, res: Response, next: NextFunction): Promise<any> {
    try {
        const { email, password }: AccountValidator = req.body;

        const hashedPassword = await hash(password);

        const newAccount = new Accounts({
            email,
            password: hashedPassword,
        });

        await newAccount.save();

        const lucia = await initializeLucia();
        const session = await lucia.createSession(newAccount._id, {});
        const sessionCookie = lucia.createSessionCookie(session.id);

        const responseAccount = newAccount.toObject();
        // @ts-ignore
        delete responseAccount.password;

        return res.status(201).append("Set-Cookie", sessionCookie.serialize()).json({
            message: "Registered successfully",
            user: responseAccount,
        });
    } catch (error: any) {
        next(error);
    }
}

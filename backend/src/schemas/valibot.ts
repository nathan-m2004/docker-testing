import * as valibot from "valibot";

const schema = valibot.object({
    email: valibot.pipe(valibot.string(), valibot.email("Invalid Email")),
    password: valibot.pipe(
        valibot.string(),
        valibot.minLength(8, "Must be at least 8 characters long"),
        valibot.regex(/[0-9]/, "Must contain a number."),
        valibot.regex(/[A-Z]/, "Must contain an uppercase letter."),
        valibot.regex(/[a-z]/, "Must contain a lowercase letter."),
        valibot.regex(/[^a-zA-Z0-9]/, "Password must contain a special character.")
    ),
});

export type AccountValidator = valibot.InferOutput<typeof schema>;

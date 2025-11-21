import { FetchError } from "ofetch";

export function ErrorHandling(error: unknown) {
    const default_msg = "An unexpected error occurred";

    if (error instanceof FetchError) {
        console.log(error);
        return error.data?.message || error.statusMessage || default_msg;
    }

    if (error instanceof Error) {
        return error.message;
    }

    if (typeof error === "string") {
        return error;
    }

    return default_msg;
}

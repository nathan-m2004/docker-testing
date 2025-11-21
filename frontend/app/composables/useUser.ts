import type { User } from "~/utils/types";

export const useUser = () => {
    return useState<User | null>("user", () => null);
};

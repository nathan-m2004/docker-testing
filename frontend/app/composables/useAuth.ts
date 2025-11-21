import { type User } from "#imports";

export const useAuth = () => {
    const user = useState<User | null>("user", () => null);

    // Function to fetch the user profile
    const fetchUser = async () => {
        try {
            const { data, error } = await useFetch<{ user: User }>("/api/user", {
                method: "GET",
                // CRITICAL: Pass cookies from the client request to the API call during SSR
                headers: useRequestHeaders(["cookie"]),
                ignoreResponseError: true,
            });

            if (data.value) {
                user.value = data.value.user;
            }

            if (error.value?.statusCode === 401) {
                return null;
            }

            if (error.value) {
                user.value = null;
                console.error(error.value);
            }
        } catch (e) {
            user.value = null;
        }
    };

    const logout = async () => {
        await $fetch("/api/logout", { method: "GET", headers: useRequestHeaders(["cookie"]) });
        user.value = null;
        navigateTo("/", { replace: true });
    };

    const deleteUser = async () => {
        await $fetch("/api/delete", { method: "GET", headers: useRequestHeaders(["cookie"]) });
        user.value = null;
        navigateTo("/", { replace: true });
    };

    return {
        user,
        fetchUser,
        logout,
        deleteUser,
    };
};

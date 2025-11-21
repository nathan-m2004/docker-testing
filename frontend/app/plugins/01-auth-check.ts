import { useAuth } from "#imports";

export default defineNuxtPlugin(async (nuxtApp) => {
    const { fetchUser, user } = useAuth();

    await useAsyncData("initial-auth-load", async () => {
        try {
            await fetchUser();
        } catch (error) {}

        return user.value || null;
    });
});

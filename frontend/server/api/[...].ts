// server/api/[...].ts
import { joinURL } from "ufo";

export default defineEventHandler(async (event) => {
    const { apiBase } = useRuntimeConfig();

    const path = event.path.replace(/^\/api/, "");

    const target = joinURL(apiBase, path);

    return proxyRequest(event, target);
});

import { createAuthClient } from "better-auth/svelte"; // make sure to import from better-auth/svelte
import { organizationClient } from "better-auth/client/plugins"
import { ac, member, admin, owner, organizationAdmin } from "$lib/constants/permissions";


export const authClient = createAuthClient({
    // you can pass client configuration here
    baseURL: 'http://localhost:5173',
    plugins: [
        organizationClient({
            accessControl: ac,
            roles: {
                member,
                admin,
                owner,
                organizationAdmin,
            },
        }),
    ],
});
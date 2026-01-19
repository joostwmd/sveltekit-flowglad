import { betterAuth, type BetterAuthPlugin } from 'better-auth';
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { organization } from "better-auth/plugins"
import { db } from '../db/index';
import { ac, member, admin, owner, organizationAdmin } from '../../../clients/auth/permissions';

// // this import breaks the app
//import { flowgladPlugin } from '@flowglad/server/better-auth';


/**
 * Better Auth server instance with Flowglad plugin.
 *
 * The flowgladPlugin integrates Flowglad billing with Better Auth.
 * customerType: 'user' for B2C apps (billing per user)
 * customerType: 'organization' for B2B apps (billing per organization)
 */
export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
    }),
    emailAndPassword: {
        enabled: true
    },
    plugins: [
        // commented out because it breaks the app
        // flowgladPlugin({
        // 	// 'user' for B2C apps, 'organization' for B2B apps
        // 	customerType: 'organization'
        // }) as unknown as BetterAuthPlugin,

        organization({
            accessControl: ac,
            roles: {
                member,
                admin,
                owner,
                organizationAdmin,
            },
        }),
        sveltekitCookies(getRequestEvent),
    ]
});

// Export the auth type for client inference
export type Auth = typeof auth;

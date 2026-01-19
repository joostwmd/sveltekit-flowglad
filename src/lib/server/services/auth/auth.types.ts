import { auth } from "$lib/server/clients/auth";

export type SignUpParams = {
    name: string;
    email: string;
    password: string;
    image?: string;
    callbackURL?: string;
}

export type SignUpResponse = Awaited<ReturnType<typeof auth.api.signUpEmail>>;


export type SignInParams = {
    email: string;
    password: string;
}

export type SignInResponse = Awaited<ReturnType<typeof auth.api.signInEmail>>;


export type SignOutResponse = Awaited<ReturnType<typeof auth.api.signOut>>;
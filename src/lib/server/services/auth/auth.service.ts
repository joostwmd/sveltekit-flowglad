import type { SignInParams, SignInResponse, SignOutResponse, SignUpParams, SignUpResponse } from "./auth.types";
import { auth } from "$lib/server/clients/auth/index";
import { getHeaders } from "$lib/utils/getHeaders";

export const signUpService = async (params: SignUpParams): Promise<SignUpResponse> => {
    const data = await auth.api.signUpEmail({
        body: {
            name: params.name,
            email: params.email,
            password: params.password,
            image: params.image,
            callbackURL: params.callbackURL,
        },
    });

    return data;
}

export const signInService = async (params: SignInParams): Promise<SignInResponse> => {
    const data = await auth.api.signInEmail({
        body: {
            email: params.email,
            password: params.password,
        },
        headers: getHeaders(),
    });

    return data;
}


export const signOutService = async (): Promise<SignOutResponse> => {
    const data = await auth.api.signOut({
        headers: getHeaders(),
    });
    return data;
}




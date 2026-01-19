import { form } from '$app/server';
import { signUpService, signInService, signOutService } from '$lib/server/services/auth/auth.service';
import { signInSchema, signUpSchema } from './auth.schema';
import { redirect, isRedirect, error } from '@sveltejs/kit';
import { createOrganizationService } from '$lib/server/services/organization/organization.service';

export const signUp = form(signUpSchema, async ({ name, email, password }) => {
    try {
        const data = await signUpService({ name, email, password });
        console.log('signup data', data);
    } catch (err) {
        throw error(500, 'An unexpected error occurred. Please try again.');
    }

    redirect(302, '/onboarding');
});



export const signIn = form(signInSchema, async ({ email, password }) => {
    try {
        console.log('signin', email, password);
        const data = await signInService({
            email,
            password
        });

        console.log('signin data', data);
    } catch (err) {
        console.error('signin error', err);
        throw error(500, 'An unexpected error occurred. Please try again.');
    }
    redirect(302, '/onboarding');
});

export const signOut = form(async () => {
    try {
        await signOutService();
    } catch (err) {
        console.error('signout error', err);
        throw error(500, 'An unexpected error occurred. Please try again.');
    }
    redirect(302, '/');
});
import { redirect } from "@sveltejs/kit";

export const load = async ({ locals }) => {
    console.log('locals', locals);
    if (!locals.user) {
        redirect(302, '/signin');
    }
    return {
        user: locals.user,
    };
}
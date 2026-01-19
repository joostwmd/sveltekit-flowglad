import { form } from '$app/server';
import { auth } from '$lib/server/clients/auth';
import { createOrganizationService } from '$lib/server/services/organization/organization.service';
import type { CreateOrganizationResponse } from '$lib/server/services/organization/organization.types';
import { createOrganizationSchema } from './organization.schema';
import { error, redirect } from '@sveltejs/kit';

export const createOrganization = form(createOrganizationSchema, async ({ name }) => {
    let data: CreateOrganizationResponse;
    try {

        const response = await createOrganizationService({ name, slug: name.toLowerCase().replace(/ /g, '-') });

        if (!response) {
            throw error(500, 'Failed to create organization');
        }

        data = response;
    } catch (err) {
        throw error(500, 'An unexpected error occurred. Please try again.');
    }

    redirect(302, `/org/${data.slug}`);
});
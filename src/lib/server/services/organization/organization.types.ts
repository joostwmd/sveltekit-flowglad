import type { auth } from "$lib/server/clients/auth";

export type CreateOrganizationParams = {
    name: string;
    slug: string;
}

export type CreateOrganizationResponse = Awaited<ReturnType<typeof auth.api.createOrganization>>;
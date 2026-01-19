import { auth } from "$lib/server/clients/auth";
import { getHeaders } from "$lib/utils/getHeaders";
import type { CreateOrganizationParams, CreateOrganizationResponse } from "./organization.types";

export const createOrganizationService = async (params: CreateOrganizationParams): Promise<CreateOrganizationResponse> => {
    const data = await auth.api.createOrganization({
        body: {
            name: params.name,
            slug: params.slug,
        },
        headers: getHeaders(),
    });

    return data;
}
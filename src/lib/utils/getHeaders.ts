import { getRequestEvent } from '$app/server';

export const getHeaders = (): Headers => {
    return getRequestEvent().request.headers;
};

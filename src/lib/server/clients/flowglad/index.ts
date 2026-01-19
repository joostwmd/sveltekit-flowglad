import { FlowgladServer } from "@flowglad/server";
import { auth } from "../auth/index";

export const flowglad = (customerExternalId: string) => {
    return new FlowgladServer({
        customerExternalId,
        getCustomerDetails: async (customerExternalId: string) => {
            const session = await auth.api.getSession();

            if (!session) {
                throw new Error('Unauthorized');
            }

            return {
                name: session.user?.name,
                email: session.user?.email
            };
        }
    });
};
import { authClient } from "./index";

export const hasPermission = (ressource: string, action: string, role: "member" | "admin" | "owner" | "organizationAdmin"): boolean => {
    const hasPermission = authClient.organization.checkRolePermission({
        permission: {
            [ressource]: [action as "update" | "delete"],
        },
        role,
    });

    return hasPermission;
}
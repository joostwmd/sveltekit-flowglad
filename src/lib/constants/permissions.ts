import { createAccessControl } from "better-auth/plugins/access";

/**
 * make sure to use `as const` so typescript can infer the type correctly
 */
const statement = {
    project: ["create", "share", "update", "delete"],
    organization: ["update"],
} as const;

export const ac = createAccessControl(statement);

export const member = ac.newRole({
    project: ["create"],
});

export const admin = ac.newRole({
    project: ["create", "update"],
});


export const owner = ac.newRole({
    project: ["create", "update", "delete"],
});


export const organizationAdmin = ac.newRole({
    project: ["create", "update", "delete"],
    organization: ["update"],
}); 
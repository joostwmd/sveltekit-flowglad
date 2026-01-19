<script lang="ts">
	import { page } from '$app/state';
	import { hasPermission } from '$lib/clients/auth/checkPermissions';
	const { slug } = page.params;
</script>

<h1>Welcome to the organization: {slug}</h1>

<p>
	You are {hasPermission('project', 'delete', 'owner') ? 'owner' : 'not the owner'} of this organization
</p>

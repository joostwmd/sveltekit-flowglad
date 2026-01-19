<script lang="ts">
	import { createOrganization } from '$lib/actions/organization/organization.remote';
</script>

<h1>Onboarding</h1>
<form {...createOrganization}>
	<input type="text" name="name" placeholder="Name" />
	<input type="text" name="slug" placeholder="Slug" />
	<button type="submit">Create Organization</button>
</form>

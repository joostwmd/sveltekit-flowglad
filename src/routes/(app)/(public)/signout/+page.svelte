<script lang="ts">
	import { signOut } from '$lib/actions/auth/auth.remote';
</script>

<h1>Sign Out</h1>
<form {...signOut}>
	<button type="submit">Sign Out</button>
</form>

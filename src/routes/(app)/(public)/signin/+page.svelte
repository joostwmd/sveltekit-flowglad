<script lang="ts">
	import { signIn } from '$lib/actions/auth/auth.remote';
</script>

<h1>Sign In</h1>
<form {...signIn}>
	<input type="email" name="email" placeholder="Email" />
	<input type="password" name="password" placeholder="Password" />
	<button type="submit">Sign In</button>
</form>

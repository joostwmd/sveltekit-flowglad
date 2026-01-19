<script lang="ts">
	import { signUp } from '$lib/actions/auth/auth.remote';
</script>

<h1>Sign Up</h1>
<form {...signUp}>
	<input type="text" name="name" placeholder="Name" />
	<input type="email" name="email" placeholder="Email" />
	<input type="password" name="password" placeholder="Password" />
	<button type="submit">Sign Up</button>
</form>

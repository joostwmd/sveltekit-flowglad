<script lang="ts">
	import { goto } from '$app/navigation';

	const handleNavigate = (path: string) => {
		goto(path);
	};
</script>

<h1>Welcome to the app</h1>

<button onclick={() => handleNavigate('/signup')}>Sign Up</button>
<button onclick={() => handleNavigate('/signin')}>Sign In</button>
<button onclick={() => handleNavigate('/signout')}>Sign Out</button>

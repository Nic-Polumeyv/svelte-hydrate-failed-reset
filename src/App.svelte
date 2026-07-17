<script>
	import ServerFail from './ServerFail.svelte';
</script>

<svelte:boundary onerror={(error, reset) => console.log('onerror called')}>
	<ServerFail />
	{#snippet failed(error, reset)}
		<p id="failed">boundary failed</p>
		<button id="reset" onclick={() => reset()}>reset</button>
	{/snippet}
</svelte:boundary>

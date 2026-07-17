import { render } from 'svelte/server';
import App from './App.svelte';

export function ssr() {
	return render(App, {
		transformError: (error) => ({ message: /** @type {Error} */ (error).message })
	});
}

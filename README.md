# svelte-hydrate-failed-reset

A `<svelte:boundary>` that failed during SSR hydrates into the failed state, but can never leave it. `onerror` is not called during hydration, and the `reset` passed to the `failed` snippet is a no-op.

```
pnpm install
node server.js
```

Open http://localhost:5178. The child component only throws during SSR, so a client render would succeed. Click reset. Nothing happens, and the console never logs `onerror called`.

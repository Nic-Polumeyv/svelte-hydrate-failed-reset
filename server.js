import http from 'node:http';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });

http.createServer((req, res) => {
	vite.middlewares(req, res, async () => {
		try {
			const { ssr } = await vite.ssrLoadModule('/src/entry-server.js');
			const { head, body } = ssr();
			const html = `<!doctype html>
<html>
	<head>${head}</head>
	<body>
		<div id="app">${body}</div>
		<script type="module" src="/src/entry-client.js"></script>
	</body>
</html>`;
			res.setHeader('content-type', 'text/html');
			res.end(await vite.transformIndexHtml(req.url, html));
		} catch (e) {
			res.statusCode = 500;
			res.end(e.stack);
		}
	});
}).listen(5178, () => console.log('http://localhost:5178'));

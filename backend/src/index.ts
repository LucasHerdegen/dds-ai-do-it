import express from 'express';
import type { Express, Request, Response } from 'express';

const app: Express = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req: Request, res: Response) =>
{
	res.json({ message: 'Backend is running!' });
});

app.get('/health', (req: Request, res: Response) =>
{
	res.json({ status: 'ok' });
});

app.listen(PORT, () =>
{
	console.log(`Server running on http://localhost:${PORT}`);
});

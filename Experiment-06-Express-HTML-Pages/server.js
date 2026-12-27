import express from 'express';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = Number(process.env.PORT || 3000);
const projectDir = path.dirname(fileURLToPath(import.meta.url));

async function servePage(fileName, res) {
  try {
    const filePath = path.join(projectDir, 'public', fileName);
    const html = await readFile(filePath, 'utf8');
    res.status(200).type('html').send(html);
  } catch (error) {
    console.error('Unable to read HTML file:', error.message);
    res.status(500).type('text').send('Internal server error');
  }
}

app.get('/', (req, res) => servePage('index.html', res));
app.get('/about', (req, res) => servePage('about.html', res));
app.get('/contact', (req, res) => servePage('contact.html', res));

app.use((req, res) => res.status(404).type('text').send('Page not found'));

app.listen(port, () => console.log(`Open http://localhost:${port}`));

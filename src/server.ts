import 'dotenv/config';
import express, { Request, Response } from 'express';
import { pool, testDBConnection } from './db/index.js';

import adminRouter from './admin.js';

import bcrypt from "bcrypt";
import path from 'path/win32';
import { fileURLToPath } from 'url';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

// express static is a pain in the ass. all this just to serve static files...
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, '../public')));

app.use('/admin', adminRouter);

// VVV remove this if you dont want it to be accessible VVV
app.get(`/servnfo`, async (_req: Request, res: Response) => {
  res.render('servnfo', {
    serverStatus: 'Running.',
    databaseStatus: await testDBConnection() ? 'Connected.' : 'Not Connected.',
    nodeVersion: process.version,
    uptime: process.uptime(),});
});
//

app.get('/', (req: Request, res: Response) => {
  res.render('redirect', { dest: process.env.BASE_URL || 'http://google.com/' });
});

app.get('/:dest', async (req: Request, res: Response) => {
  const { dest } = req.params;
  const { password: queryPassword } = req.query;

  try {
    const result = await pool.query('SELECT * FROM urls WHERE "shortUrl" = $1 LIMIT 1', [dest]);

    if (result.rows.length === 0) {
      return res.render('redirect', { error: 'Short URL not found.' });
    }

    const link = result.rows[0];
    
    const targetUrl = link.longUrl;
    const dbPassword = link.password; 
    const requiresPassword = dbPassword !== null && dbPassword !== undefined;

    if (!targetUrl) {
        return res.render('redirect', { error: 'The destination URL is missing in the database.' });
    }

    // handle Password Protected Links
    if (requiresPassword) {
      if (!queryPassword) {
        return res.render('redirect', { 
          error: 'This URL is password protected.', 
          requiresPassword: true 
        });
      }

      const isValid = await bcrypt.compare(queryPassword as string, dbPassword);
      
      if (isValid) {
        return res.render('redirect', { dest: targetUrl });
      } else {
        return res.render('redirect', { 
          error: 'Incorrect password. Please try again.', 
          requiresPassword: true 
        });
      }
    }

    return res.render('redirect', { dest: targetUrl });

  } catch (err) {
    console.error('Database Error:', err);
    return res.status(500).send('Internal Server Error');
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`from.xarisd listening on http://localhost:${process.env.PORT || 3000}`);
});
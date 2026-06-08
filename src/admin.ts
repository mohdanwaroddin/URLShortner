import express from 'express';
import basicAuth from 'express-basic-auth';
import { pool } from './db/index.js';

import bcrypt from "bcrypt";

const adminRouter = express.Router();

// gatekeeper for the entire admin panel.
adminRouter.use(basicAuth({
    users: { [process.env.ADMINPANEL_USERNAME!]: process.env.ADMINPANEL_PASSWORD! },
    challenge: true
}));


adminRouter.get('/', async (req, res) => {
    const result = await pool.query('SELECT * FROM urls ORDER BY id DESC');
    res.render('admin', { links: result.rows });
});

adminRouter.post('/create', async (req, res) => {
    const { shortUrl, originalUrl, password } = req.body;

    try {
        let hashedPassword = null;

        // only hash if a password was actually provided
        if (password && password.trim() !== "") {
            hashedPassword = await bcrypt.hash(password, 10);
        }

        await pool.query(
            'INSERT INTO urls ("shortUrl", "longUrl", password) VALUES ($1, $2, $3)', 
            [shortUrl, originalUrl, hashedPassword]
        );

        res.redirect('/admin');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error creating link');
    }
});

adminRouter.post('/delete/:id', async (req, res) => {
    const { id } = req.params;
    await pool.query('DELETE FROM urls WHERE id = $1', [id]);
    res.redirect('/admin');
});

export default adminRouter;
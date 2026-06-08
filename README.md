<p align="center">
  <img src="./assets/logo-square.png" alt="from.xarisd" width="200" />
</p>

<h1 align="center">URLShortner</h1>
<p align="center">A dead simple URL shortener built with Express, TypeScript, and Drizzle ORM.</p>



## Features
- **Lightweight:** Minimal dependencies, fast execution.
- **Admin Panel:** Simple UI to manage and monitor your links.
- **Postgres Powered:** Reliable data storage using Drizzle ORM.

## Screenshot

<p align="center">
  <img src="./assets/screenshot.png" alt="App Screenshot" width="800"/>
</p>

## Setup & Installation
1. Clone & Install
```bash
git clone https://github.com/mohdanwaroddin/URLShortner.git
cd URLShortner
npm install
```

2. Configure ENV
```bash
cp .env.example .env
```
Edit ``.env``:
```bash
NODE_ENV=development
PORT=3000
BASE_URL=http://localhost:3000/

ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin

DATABASE_URL=postgresql://user:password@localhost:5432/shortener_db
```

3. Database Migration
```bash
npx drizzle-kit push
```

4. Run App
```bash
# Development mode
npm run dev

# Build and Start
npm run build
npm start
```

## Security Note!
By default, the admin panel uses default credentials that are easy to guess. For production use, ensure you change the ADMIN_PASSWORD and use HTTPS to protect your credentials.

## License
This project is MIT-Licensed. Do whatever you want with it.

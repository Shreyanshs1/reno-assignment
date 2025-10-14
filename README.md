# Reno Assignment

A small Next.js project that demonstrates a simple school listing app with an API route for creating schools, an image upload flow (server-side handled with `formidable`), and a MySQL connection pool using `mysql2`.

This README documents how to run the project locally, the project structure, required environment variables, and developer notes.

## Quick start

Install dependencies and start the dev server:

```powershell
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Project structure

Key files and folders:

- `app/` - Next.js app directory (routes and React server/client components). Entry points: `app/page.js`, `app/layout.js`.
- `app/add-school/page.jsx` - Page with a form to add a school (uses `react-hook-form`).
- `app/show-schools/page.jsx` - Page that lists schools and uses `app/SchoolImage.jsx` to render images.
- `app/api/schools/route.js` - API route that accepts form submissions (uses `formidable` to parse multipart uploads).
- `lib/db.js` - MySQL connection pool using `mysql2` (reads connection details from environment variables).
- `public/schoolImages/` - Static folder where uploaded school images are stored and served from.

## Dependencies

This project uses the following (from `package.json`):

- next 15.x
- react 19.x
- react-dom 19.x
- react-hook-form
- formidable (for parsing file uploads in the API route)
- mysql2 (for connecting to MySQL using a connection pool)
- tailwindcss (dev dependency for styling)

Exact versions are listed in `package.json`.

## Scripts

- `npm run dev` - Run Next.js in development mode (uses turbopack as configured).
- `npm run build` - Build the app for production.
- `npm run start` - Start the production server after build.

## Environment variables

Create a `.env.local` file in the project root (not committed) with the following variables for the MySQL connection:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name
```

The server uses these values in `lib/db.js` to create a connection pool.

## API and upload notes

- The API route at `app/api/schools/route.js` expects a multipart/form-data POST (the add-school form).
- File uploads are parsed with `formidable` on the server and saved under `public/schoolImages/`. Those images are then accessible as static assets.

Security note: storing uploaded files in `public/` is convenient for demos but not recommended for production. For production, use a dedicated object storage (S3, Azure Blob, etc.) or place uploads outside of the webroot and serve them through a secure endpoint.

## Database

This project uses a MySQL database. `lib/db.js` creates a pool with `mysql2/promise` and reads connection details from environment variables. Ensure your database has the required table(s) before adding records. The project does not include migrations—create tables manually or add a migration workflow.

Example SQL to create a simple `schools` table (adjust columns as needed):

```sql
CREATE TABLE schools (
	id INT AUTO_INCREMENT PRIMARY KEY,
	name VARCHAR(255) NOT NULL,
	address TEXT,
	image_path VARCHAR(512),
	created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Notes for development

- The add-school form uses `react-hook-form` for validation and submission.
- Uploaded images are stored in `public/schoolImages/` so they can be rendered with `<img src="/schoolImages/yourfile.jpg" />`.
- The project uses Tailwind CSS (see `tailwind.config.js` if present) — install dev dependencies and configure as needed.

## Troubleshooting

- If the API fails to connect to the database, confirm the environment variables and that MySQL is reachable at the provided host/port.
- Check the terminal where `npm run dev` is running for server logs — `lib/db.js` logs when the pool is created.

## License

MIT


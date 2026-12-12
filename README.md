# TechFox

TechFox is a fictional tech hardware store built as a full-stack web application. It lists 15 products across monitors, laptops, audio, peripherals, storage, mobile, wearables and accessories, with full create, read, update and delete (CRUD) support backed by a MongoDB database.

Built solo for the Web Application Development module at the National College of Ireland.

## Features

- Product catalogue with individual product detail pages
- Search products by product code or category, with sorting
- Add, edit and delete products (full CRUD), with form validation and duplicate product-code protection
- Admin dashboard with totals and Chart.js data visualisations calculated from the live database
- Weather page
- Contact page with validation
- Responsive layout with Bootstrap and EJS partials (shared header/footer)

## Tech stack

- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Frontend:** EJS templates, Bootstrap, Chart.js
- **Configuration:** dotenv (`.env` file, not committed to Git)

## How to run locally

You need [Node.js](https://nodejs.org/) and [MongoDB Community Server](https://www.mongodb.com/try/download/community) installed, with MongoDB running.

1. Clone this repository and open a terminal in the project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project folder containing your local MongoDB connection:

   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/MyBlogApp
   ```

4. Seed the database with the 15 products:

   ```bash
   node seeds.js
   ```

5. Start the server:

   ```bash
   npm start
   ```

6. Open http://localhost:3000 in your browser.

Press `Ctrl+C` in the terminal to stop the server. An internet connection is needed for the Bootstrap and Chart.js CDNs.

## Notes

- The `.env` file and `node_modules/` folder are excluded via `.gitignore` and are not part of this repository.
- Product images are used for educational purposes; source URLs are recorded as comments in `seeds.js` and the view files.

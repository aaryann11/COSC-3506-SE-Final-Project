# Wanderlust – A Full-Stack Property Rental Platform

COSC 3506 (Software Engineering) final project.

Wanderlust is a property rental web app. Hosts list a property with a photo, location and nightly price. Guests browse the listings, see each one on an interactive map, and leave star-rated reviews.

**Live app:** https://major-project-lty1.onrender.com

> The app runs on Render's free tier. If nobody has used it for a while, the first page load can take up to a minute while the server wakes up.

## Team

| Member | Role | Responsibilities |
|--------|------|------------------|
| Aaryan Desai | Frontend | EJS templates, Bootstrap/CSS styling, responsive layout, client-side form validation, flash messages, overall look and feel |
| Siddharth Patel | Backend | Express routing, Mongoose models, Passport authentication, authorization middleware, sessions, Cloudinary uploads, Mapbox geocoding, deployment |

Both of us worked on integration, testing, debugging and documentation.

## Features

- **Accounts:** sign up, log in and log out (Passport local strategy, sessions stored in MongoDB)
- **Listings:** create, view, edit and delete property listings
- **Images:** photo upload to Cloudinary
- **Maps:** each listing's address is geocoded with Mapbox and shown on an interactive map
- **Reviews:** 1 to 5 star ratings with a comment
- **Authorization:** only a listing's owner can edit or delete it, and only a review's author can delete it
- **Validation:** Joi schemas on the server, Bootstrap validation in the browser
- **Feedback:** flash messages for success and error states
- **Responsive:** Bootstrap 5 layout that works on desktop and mobile

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | EJS with ejs-mate layouts, Bootstrap 5, CSS, Font Awesome |
| Backend | Node.js 22, Express 4 |
| Database | MongoDB Atlas with Mongoose |
| Authentication | Passport.js (passport-local, passport-local-mongoose), express-session, connect-mongo |
| Image hosting | Cloudinary (multer + multer-storage-cloudinary) |
| Maps | Mapbox GL JS and the Mapbox Geocoding API |
| Deployment | Render (app) and MongoDB Atlas (database) |

## Running Locally

### Prerequisites

- [Node.js](https://nodejs.org/) 22
- A MongoDB database: a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster or a local MongoDB server
- A free [Cloudinary](https://cloudinary.com/) account (image uploads)
- A free [Mapbox](https://www.mapbox.com/) account and public access token (geocoding and maps)

### Setup

```bash
git clone https://github.com/aaryann11/COSC-3506-SE-Final-Project.git
cd COSC-3506-SE-Final-Project
npm install
```

Create a file named `.env` in the project root with these variables:

| Variable | What it is |
|----------|------------|
| `ATLASDB_URL` | MongoDB connection string, e.g. `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/wanderlust` (or `mongodb://127.0.0.1:27017/wanderlust` for a local server) |
| `SECRET` | Any long random string, used to sign session cookies |
| `CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_KEY` | Cloudinary API key |
| `CLOUDINARY_SECRET` | Cloudinary API secret |
| `Mapbox_Token` | Mapbox public access token (starts with `pk.`) |
| `PORT` | Optional. Defaults to `8080` |

`.env` is listed in `.gitignore`. Never commit real keys.

### Start the app

```bash
node app.js
```

Then open <http://localhost:8080>. The home page redirects to `/listings`.

### Try it out

1. **Sign up** from the navbar to create an account (you are logged in right away).
2. Use the navbar link to **add a listing**: title, description, photo, price, country and location.
3. Open the listing to see the photo, details and the map pin for its location.
4. As the owner you can **edit** or **delete** the listing.
5. Log in as a different user and **leave a review** with a star rating.

## Project Structure

```
app.js            Express setup: sessions, Passport, routers, error handler
cloudConfig.js    Cloudinary + Multer storage
middleware.js     Login, ownership and validation checks
schema.js         Joi validation schemas
controllers/      Route handlers for listings, reviews and users
models/           Mongoose models: Listing, Review, User
routes/           Express routers
views/            EJS templates (layouts, includes, listings, users)
public/           Static CSS and browser JavaScript
utils/            ExpressError and wrapAsync helpers
docs/             Course deliverables: report, requirements, design, Gantt chart, user guide
```

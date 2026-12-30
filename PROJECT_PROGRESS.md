# Wanderlust Project Progress

## Completed Phases

### Phase 1: Backend Foundation and Listing CRUD (Completed)
- Express server setup on port `8080` and local MongoDB connection (`mongodb://127.0.0.1:27017/wanderlust`).
- `Listing` Mongoose model (`models/listing.js`) and database seed script (`init/index.js`, `init/data.js`).
- RESTful listing CRUD routes (`GET /listings`, `GET /listings/new`, `POST /listings`, `GET /listings/:id`, `GET /listings/:id/edit`, `PUT /listings/:id`, `DELETE /listings/:id`) with `method-override`.
- EJS templates (`views/listings/index.ejs`, `new.ejs`, `show.ejs`, `edit.ejs`), reusable partials (`views/includes/header.ejs`, `navbar.ejs`, `footer.ejs`), Bootstrap styling (`public/css/style.css`), and client-side form validation & delete confirmation (`public/js/script.js`).

### Phase 2: Validation and Error Handling (Completed)
- Installed `joi` in `package.json`.
- Created `utils/ExpressError.js` for custom HTTP status codes and messages.
- Created `utils/wrapAsync.js` to forward async route errors to Express error-handling middleware.
- Created `schema.js` with Joi `listingSchema` validation (required strings, `price >= 0`, optional/valid `image.url`).
- Created `views/error.ejs` using existing header/footer partials and Bootstrap alert styling.
- Updated `app.js` with `validateListing` middleware on `POST /listings` and `PUT /listings/:id`, `wrapAsync` around all async listing routes, a 404 catch-all handler, and global error-handling middleware (including `CastError` and `ValidationError` handling).

## Files Created / Modified in Phase 2
- **Created**: `utils/ExpressError.js`, `utils/wrapAsync.js`, `schema.js`, `views/error.ejs`, `PROJECT_PROGRESS.md`
- **Modified**: `app.js`, `package.json`, `package-lock.json`

### Phase 3: Reviews and Database Relationships (Completed)
- Created `models/review.js` with `comment`, `rating` (1–5), and `createdAt`.
- Updated `models/listing.js` to reference `reviews` (`ObjectId` array ref `"Review"`) and added Mongoose `post("findOneAndDelete")` middleware to delete associated reviews when a listing is deleted.
- Updated `schema.js` with Joi `reviewSchema` validation.
- Updated `app.js` with `validateReview` middleware, `.populate("reviews")` in `GET /listings/:id`, `POST /listings/:id/reviews`, and `DELETE /listings/:id/reviews/:reviewId`.
- Updated `views/listings/show.ejs` and `public/css/style.css` with the Leave a Review form, validation feedback, and styled All Reviews cards with per-review Delete buttons.

## Files Created / Modified in Phase 3
- **Created**: `models/review.js`
- **Modified**: `models/listing.js`, `schema.js`, `app.js`, `views/listings/show.ejs`, `public/css/style.css`, `PROJECT_PROGRESS.md`

### Phase 4: Routing and Project Restructuring (Completed)
- Extracted validation middleware (`validateListing`, `validateReview`) into `middleware.js`.
- Created MVC controllers in `controllers/listings.js`, `controllers/reviews.js`, and `controllers/users.js` (scaffolded for Phase 6).
- Created modular Express routers in `routes/listing.js`, `routes/review.js` (`mergeParams: true`), and `routes/user.js` (scaffolded for Phase 6).
- Updated `app.js` to mount `/listings`, `/listings/:id/reviews`, and `/` routers while preserving error handling and static/legal routes.

## Files Created / Modified in Phase 4
- **Created**: `middleware.js`, `controllers/listings.js`, `controllers/reviews.js`, `controllers/users.js`, `routes/listing.js`, `routes/review.js`, `routes/user.js`
- **Modified**: `app.js`, `PROJECT_PROGRESS.md`

### Phase 5: Cookies, Sessions, and Flash Messages (Completed)
- Installed `cookie-parser`, `express-session`, `connect-mongo`, and `connect-flash`.
- Configured `cookie-parser`, `express-session` with `MongoStore.create` (`connect-mongo` v6) and `httpOnly` 7-day cookie, and `connect-flash` in `app.js`.
- Set `res.locals.success` and `res.locals.error` globally before route handlers.
- Created `views/includes/flash.ejs` and included it in `views/includes/header.ejs`.
- Added success and error flash messages across `controllers/listings.js` and `controllers/reviews.js`.

## Files Created / Modified in Phase 5
- **Created**: `views/includes/flash.ejs`
- **Modified**: `app.js`, `views/includes/header.ejs`, `controllers/listings.js`, `controllers/reviews.js`, `package.json`, `package-lock.json`, `PROJECT_PROGRESS.md`

### Phase 6: Authentication and Authorization (Completed)
- Installed `passport`, `passport-local`, and `passport-local-mongoose`.
- Created `models/user.js` with `email` and `passport-local-mongoose` plugin (handling `.default` CommonJS export).
- Updated `models/listing.js` (`owner` ref `"User"`) and `models/review.js` (`author` ref `"User"`).
- Configured Passport (`initialize`, `session`, `LocalStrategy`, `serializeUser`, `deserializeUser`) and `res.locals.currUser` in `app.js`.
- Added `isLoggedIn`, `saveRedirectUrl`, `isOwner`, and `isReviewAuthor` to `middleware.js`.
- Implemented signup (with auto-login via `req.login`), login (with post-login `redirectUrl`), and logout in `controllers/users.js` and `routes/user.js`.
- Protected listing and review routes in `routes/listing.js` and `routes/review.js`, and set `owner` / `author` on creation in `controllers/listings.js` and `controllers/reviews.js`.
- Created `views/users/signup.ejs` and `views/users/login.ejs`, updated `views/includes/navbar.ejs` for auth links, and updated `views/listings/show.ejs` to display owner/author and conditionally render edit/delete controls.

## Files Created / Modified in Phase 6
- **Created**: `models/user.js`, `views/users/signup.ejs`, `views/users/login.ejs`
- **Modified**: `models/listing.js`, `models/review.js`, `middleware.js`, `controllers/users.js`, `controllers/listings.js`, `controllers/reviews.js`, `routes/user.js`, `routes/listing.js`, `routes/review.js`, `app.js`, `views/includes/navbar.ejs`, `views/listings/show.ejs`, `package.json`, `package-lock.json`, `PROJECT_PROGRESS.md`

### Phase 7: Advanced Listing Features (Completed)
- Installed `dotenv`, `multer`, and `cloudinary`.
- Created `cloudConfig.js` with `cloudinary.v2` configuration, `multer.memoryStorage()` upload middleware, and `uploadToCloudinary(file)` stream helper saving `{ url, filename }` to MongoDB.
- Created `.env.example` with placeholder keys (`CLOUD_NAME`, `CLOUD_API_KEY`, `CLOUD_API_SECRET`, `SECRET`).
- Loaded `dotenv` in `app.js` for non-production environments.
- Updated `routes/listing.js` with `upload.single("listing[image]")` on `POST /listings` and `PUT /listings/:id`.
- Updated `controllers/listings.js` to upload images on create/update and compute `originalImageUrl` (with `/upload/w_250` transformation for Cloudinary URLs) for `edit.ejs`.
- Updated `views/listings/new.ejs` and `views/listings/edit.ejs` to use `enctype="multipart/form-data"`, file inputs, and an **Original Listing Image** preview on `edit.ejs`.

## Files Created / Modified in Phase 7
- **Created**: `cloudConfig.js`, `.env.example`
- **Modified**: `app.js`, `routes/listing.js`, `controllers/listings.js`, `views/listings/new.ejs`, `views/listings/edit.ejs`, `package.json`, `package-lock.json`, `PROJECT_PROGRESS.md`

### Phase 8: Maps and Location (Completed)
- Added GeoJSON `geometry` (`type: "Point"`, `coordinates: [Number]`) to `models/listing.js`.
- Created `utils/geocode.js` using MapTiler's Geocoding API (`MAP_TOKEN`) with a safe fallback when `MAP_TOKEN` is not configured.
- Updated `controllers/listings.js` to geocode `location, country` on listing creation and update.
- Exposed `res.locals.mapToken` in `app.js` and added `MAP_TOKEN` to `.env.example`.
- Added MapTiler SDK CSS/JS to `views/includes/header.ejs`, created `public/js/map.js` (rendering interactive map, `#fe424d` marker, and popup, plus a placeholder when `MAP_TOKEN` is absent), styled `#map` in `public/css/style.css`, and added the **Where you'll be** map section to `views/listings/show.ejs`.

## Files Created / Modified in Phase 8
- **Created**: `utils/geocode.js`, `public/js/map.js`
- **Modified**: `models/listing.js`, `controllers/listings.js`, `app.js`, `.env.example`, `views/includes/header.ejs`, `views/listings/show.ejs`, `public/css/style.css`, `PROJECT_PROGRESS.md`

### Phase 9: Final Project Functionality (Completed)
- Added `category` enum field to `models/listing.js` and optional `category` validation to `schema.js`.
- Updated `app.js` to use `process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust"` for both Mongoose and `MongoStore` session storage, and exposed `res.locals.searchQuery`.
- Updated `.env.example` with `ATLASDB_URL`.
- Updated `controllers/listings.js` `index` to filter by `category` and search query `q` (matching `title`, `location`, or `country`).
- Updated `views/includes/navbar.ejs` with the Explore link and destination search bar.
- Updated `views/listings/index.ejs`, `public/css/style.css`, and `public/js/script.js` with category filters, the functional `#taxSwitch` GST toggle (`+18% GST`), and clear-filters handling.
- Added category `<select>` inputs to `views/listings/new.ejs` and `views/listings/edit.ejs`.

## Files Created / Modified in Phase 9
- **Modified**: `models/listing.js`, `schema.js`, `app.js`, `.env.example`, `controllers/listings.js`, `views/includes/navbar.ejs`, `views/listings/index.ejs`, `views/listings/new.ejs`, `views/listings/edit.ejs`, `public/js/script.js`, `public/css/style.css`, `PROJECT_PROGRESS.md`

## Implementation Decisions
- Reused existing `views/includes/header.ejs` and `views/includes/footer.ejs` partials in `views/error.ejs` rather than introducing a separate layout engine.
- Validated `req.body || {}` with `{ abortEarly: false }` in `validateListing` so missing or multi-field invalid payloads return clear `400` messages.
- Mapped Mongoose `CastError` to HTTP `400` (`"Invalid listing ID."`) in the global error handler so malformed `/listings/:id` requests render `error.ejs` cleanly.
- Kept `validateListing` in `app.js` for Phase 2; modular `routes/` and `middleware.js` will be introduced in Phases 4 and 6.

## Pending Phases
All planned phases (Phases 1–9) are complete.

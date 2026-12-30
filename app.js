if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const MONGO_URL = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";
const path=require("path");
const methodOverride=require("method-override");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const ExpressError = require("./utils/ExpressError.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended :true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

const SESSION_SECRET = process.env.SECRET || "wanderlust-dev-secret";

const store = MongoStore.create({
    mongoUrl: MONGO_URL,
    crypto: {
        secret: SESSION_SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", (err) => {
    console.log("ERROR in MONGO SESSION STORE", err);
});

const sessionOptions = {
    store,
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    },
};

app.use(cookieParser(SESSION_SECRET));
app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    res.locals.mapToken = process.env.MAP_TOKEN || "";
    res.locals.searchQuery = typeof req.query.q === "string" ? req.query.q : "";
    next();
});

app.get("/", (req, res) => {
    res.redirect("/listings");
});

app.get("/privacy", (req, res) => {
    res.render("privacy.ejs");
});

app.get("/terms", (req, res) => {
    res.render("terms.ejs");
});

const FALLBACK_IMAGE =
    "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=1200&q=60";

app.locals.listingImage = function (listing) {
    if (!listing || listing.image == null) return FALLBACK_IMAGE;
    if (typeof listing.image === "string") {
        const value = listing.image.trim();
        if (!value || value === "[object Object]") return FALLBACK_IMAGE;
        return value;
    }
    if (typeof listing.image.url === "string" && listing.image.url.trim()) {
        return listing.image.url.trim();
    }
    return FALLBACK_IMAGE;
};

app.locals.formatPrice = function (price) {
    const amount = Number(price);
    if (!Number.isFinite(amount)) return "₹ —";
    return "₹ " + amount.toLocaleString("en-IN");
};
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

//404 handler
app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
});

//error-handling middleware
app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid listing ID.";
    } else if (err.name === "ValidationError") {
        statusCode = 400;
    }
    res.status(statusCode).render("error.ejs", { statusCode, message });
});

// app.get("/testListing", async (req, res) => {
//     let sampleListing = new Listing({
//         title: "My New Villa",
//         description: "By the beach",
//         price: 1200,
//         location: "Calangute, Goa",
//         country: "India",
//     });

//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("successful testing");
// });

app.listen(8080,()=>{
    console.log("server is listening on port 8080");
});

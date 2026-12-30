const Listings = require("../models/listing.js");
const { uploadToCloudinary } = require("../cloudConfig.js");
const geocodeLocation = require("../utils/geocode.js");

module.exports.index = async (req, res) => {
    const { category, q } = req.query;
    const filter = {};

    if (category && category.trim()) {
        filter.category = category.trim();
    }

    if (q && q.trim()) {
        const escaped = q.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(escaped, "i");
        filter.$or = [{ title: regex }, { location: regex }, { country: regex }];
    }

    const allListings = await Listings.find(filter);
    res.render("listings/index.ejs", {
        allListings,
        activeCategory: category ? category.trim() : "",
        searchQuery: q ? q.trim() : "",
    });
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.createListing = async (req, res) => {
    const newListing = new Listings(req.body.listing);
    newListing.owner = req.user._id;
    if (req.file) {
        newListing.image = await uploadToCloudinary(req.file);
    }
    const query = [req.body.listing.location, req.body.listing.country].filter(Boolean).join(", ");
    newListing.geometry = await geocodeLocation(query);
    await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listings.findById(id);
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    let originalImageUrl = res.app.locals.listingImage(listing);
    if (originalImageUrl.includes("/upload")) {
        originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
    }
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.showListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listings.findById(id)
        .populate({
            path: "reviews",
            populate: { path: "author" },
        })
        .populate("owner");
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
};

module.exports.updateListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listings.findByIdAndUpdate(id, { ...req.body.listing }, { new: true });
    if (listing) {
        if (req.file) {
            listing.image = await uploadToCloudinary(req.file);
        }
        const query = [req.body.listing.location, req.body.listing.country].filter(Boolean).join(", ");
        listing.geometry = await geocodeLocation(query);
        await listing.save();
    }
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    const { id } = req.params;
    const deletedListing = await Listings.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};

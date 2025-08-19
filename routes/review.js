const express = require('express');
const router = express.Router({margeParams: true}); // This allows us to access params from parent routes
const wrapAsync=require("../utils/wrapAsync.js")
const ExpressError=require("../utils/ExpressError.js")
const {listingSchema , reviewSchema}=require("../schema.js");
const Review= require("../models/review.js");
const Listing = require('../models/listing.js');


// this is for validation function of review
const validationReview=(req,res,next)=>{
    let { error } = reviewSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {    
        next();
    }
};
// review routes
router.post("/",
    validationReview,
   async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

    listing.reviews.push(newReview);
    await newReview.save();    
    await listing.save();

    res.redirect(`/listing/${listing._id}`);
});

// delete reviews route
router.delete("/:reviewId", wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listing/${id}`);
}));


module.exports = router;
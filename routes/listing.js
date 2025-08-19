const express= require('express');
const router= express.Router();
const wrapAsync=require("../utils/wrapAsync.js")
const ExpressError=require("../utils/ExpressError.js")
const {listingSchema , reviewSchema}=require("../schema.js");
const Listing = require('../models/listing.js'); 

const {isLoggedIn} = require('../middleware.js'); // Import the isLoggedIn middleware to check if user is authenticated



// this is for validation of server side 
const validationListing=(req,res,next)=>{
    let{error}=listingSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    else{
        next();
    }
};



// index route  
router.get("/", 
    async (req, res) => {       //  when the user visits http://localhost:3000/listing (GET request), this function runs.   
   const allListing = await Listing.find({});       /*await Listing.find({})  :-> Listing is a Mongoose model connected to your MongoDB collection.

                                                                .find({}) means: fetch all documents in the listings collection.

                                                                await means: wait until MongoDB responds with all the data.*/ 
   res.render("listing/index", { allListing }); 
});


// new route   
router.get("/new",isLoggedIn ,(req, res) => {
   
    res.render("listing/new.ejs");
    
});

// show route
    router.get("/:id", async (req, res) => {
        let {id}=req.params;
    const listing= await Listing.findById(id).populate("reviews");
    res.render("listing/show.ejs",{listing});

    });



    
//create route
router.post("/",
    validationListing,
    isLoggedIn,
    async (req, res,next) => {
        let result=listingSchema.validate(req.body);
        console.log(result);
        if(result.error){
            throw new ExpressError(400, result.error);
        }
        if(!req.body.listing){
            throw new ExpressError(400,"send valid data for listing")
        }
   
     const { title, description, image, price, location, country } = req.body;
    const newListing = new Listing({   // newListing is an instance of the Listing model and it holds all your form data (title, description, etc.).
        title,
        description,
        image: image || '', // Default to empty string if no image provided
        price,
        location,
        country
    });

    await newListing.save();
    res.flash('success', 'New listing created successfully!'); // Flash message for success
    res.redirect("/listing");    
});
//edit route    
router.get("/:id/edit",isLoggedIn, async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listing/edit.ejs", {listing});
});
//update route
router.put("/:id",isLoggedIn, validationListing, async (req, res) => {
     if(!req.body.listing){
            throw new ExpressError(400,"send valid data for listing")
        }
   
    let { id } = req.params;
    const { title, description, image, price, location, country } = req.body;
    const updatedListing = await Listing.findByIdAndUpdate(id, {
        title,
        description,
        image,
        price,
        location,
        country
    });
    res.redirect(`/listing/${id}`);
}); 
//delete route
router.delete("/:id",isLoggedIn, async (req, res) => {
    let { id } = req.params;
    let deletedListing= await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listing");
});


module.exports = router;
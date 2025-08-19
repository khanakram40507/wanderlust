const mongoose= require('mongoose'); // here i conncet mongo db
const Schema= mongoose.Schema; // Schema is a predefined class inside the Mongoose library.It helps you define the structure, type, and rules for documents stored in a MongoDB collection.

const Review= require("./review.js"); // Import the Review model to use it in the listing schema
const listingSchema= new Schema({   //listingSchema is the schema object 
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        type: String,
        default: 'https://plus.unsplash.com/premium_photo-1749747537947-5f118ee03528?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        set: (v)=> v===""
        ?'https://plus.unsplash.com/premium_photo-1749747537947-5f118ee03528?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        :v,

    },
    price: {
        type: Number,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    country:{
        type: String,
        required: true
    },

    reviews:[
        {
            type : Schema.Types.ObjectId,
            ref : "Review",
        },
    ],
});

listingSchema.post('findOneAndDelete', async(listing)=>{
    if(listing){
        await Review.deleteMany({
            _id: {
                $in: listing.reviews // This will delete all reviews associated with the listing being deleted.
            }
        });
    }
});

const Listing= mongoose.model('Listing', listingSchema);  //line creates a Model named "Listing" based on the listingSchema.
module.exports= Listing; // listing is model
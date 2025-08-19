const mongoose= require('mongoose'); // Import mongoose to connect to MongoDB
const Schema= mongoose.Schema; // Import Schema from mongoose to define the structure of documents

const reviewSchema= new Schema({   // Define the schema for reviews
    comment: String,
    rating:{
        type: Number,
        min: 1,
        max: 5
    },
    CreatedAt: {
        type: Date,
        default: Date.now // Automatically set the date when the review is created
    },
});

module.exports= mongoose.mongoose.model('Review', reviewSchema); 
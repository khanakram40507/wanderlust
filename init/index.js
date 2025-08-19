const mongoose= require("mongoose");
const initdata=require("./data.js"); // here the data is which export from data.js is stored in initdata 
const Listing = require("../models/listing.js"); //  Listing model is stored in the Listing variable 


const mongoose_URL= 'mongodb://127.0.0.1:27017/wanderlust'

main()
.then(() => {
    console.log('Connected to MongoDB');
}).catch(err => {
    console.error('Error connecting to MongoDB:', err);
});
async function main() {
    await mongoose.connect(mongoose_URL);
    await initDB(); 
}

 



 
const initDB = async () => {    // initDB is an async arrow function.
    await Listing.deleteMany({});   // This deletes all existing listings from the MongoDB collection. It clears old data.
    await Listing.insertMany(initdata.data);  //
    console.log("data was initialize");
 }


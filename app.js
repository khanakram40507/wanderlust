const express= require('express');   // Express is a framework for building web applications using Node.js.
const app = express(); // here  app object is create and having express property and it is main server application
const mongoose = require('mongoose');  //here i import  Mongoose, a library that helps you connect to MongoDB and work with its data easily.
const path = require('path');
const methodOverride = require('method-override'); // Import method-override
const ejsMate = require('ejs-mate'); // Import ejs-mate for layout support

const { expression } = require('joi');
const session = require('express-session'); // Import express-session for session management
const flash = require('connect-flash'); // Import connect-flash for flash messages  

const passport = require('passport'); // Import passport for authentication
const LocalStrategy = require('passport-local'); // Import local strategy for username/password authentication
const User = require('./models/user.js'); // Import the User model for authentication


const listingRouter = require('./routes/listing.js'); // Import the listing routes
const reviewsRouter = require('./routes/review.js'); // Import the review routes
const userRouter = require('./routes/user.js'); // Import the user routes

const mongoose_URL= 'mongodb://127.0.0.1:27017/wanderlust';   // this is the connection string for MongoDB    //127.0.0.1 = my local machine (localhost) //27017 = default MongoDB port // wanderlust = name of your MongoDB database

main().then(() => {                                                   
    console.log('Connected to MongoDB');
}).catch(err => {
    console.error('Error connecting to MongoDB:', err);
});



/*This calls the main() function:

.then(...) runs if connection is successful

.catch(...) runs if connection fails
*/
async function main() {       // This function connects your app to MongoDB . This line waits for MongoDB to connect before continuing.                                            
  await mongoose.connect(mongoose_URL);
}





app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // Set the views directory
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded bodies
app.use(express.json()); // Middleware to parse JSON bodies
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files from the 'public' directory
app.use(methodOverride('_method')); // Use method-override to support PUT and DELETE methods in
app.engine('ejs', ejsMate); // Use ejs-mate for layout support



//it is the session option for express-session
const sessionOptions = {
    secret :"mysuperscret", 
    resave: false, 
    saveUninitialized: true, 
};


app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use(session(sessionOptions)); 
app.use(flash()); // Use flash middleware for flash messages

// this is for passport local strategy
app.use(passport.initialize()); // Initialize passport for authentication   
app.use(passport.session()); // Use passport session for persistent login sessions
passport.use(new LocalStrategy(User.authenticate())); // Use local strategy for authentication


passport.serializeUser(User.serializeUser()); // Serialize user for session
passport.deserializeUser(User.deserializeUser()); // Deserialize user from session



// // it is the middleware for flash messages
app.use((req, res, next) => {
    res.locals.success = req.flash('success'); // Make flash messages available in templates
    res.locals.error = req.flash('error'); // Make error messages available in templates
    res.locals.currUser = req.user; // Make the current user available in templates
    next(); // Proceed to the next middleware or route handler
}); 

app.use((err,req,res,next)=>{
 let{statusCode , message="something went wrong"}=err;
 res.status(statusCode).render("error.ejs",{message}); 
});


 app.use('/listing', listingRouter); // Use the listing routes
 app.use("/listing/:id/reviews", reviewsRouter)
 app.use('/', userRouter); // Use the user routes


app.listen(8080, () => { 
    console.log('Server is running on port 8080');
});

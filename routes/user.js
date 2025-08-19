const express= require('express');
const router= express.Router();
const User = require('../models/user.js'); // Import the User model for user-related operations
const passport = require('passport'); // Import passport for authentication


router.get('/signup', (req, res) => {
    res.render("./users/signup.ejs"); // Render the signup page
});


router.post('/signup', async (req, res, next) => {
    try {
        let { username ,email, password } = req.body; // Extract username  email and password from the request body
        const newUser = new User({ username, email }); // Create a new User instance with the provided username and email
        const registeredUser =await User.register(newUser ,password);   // Register the new user with the provided password using passport-local-mongoose
     
        req.login(registeredUser, (err) => { // Log in the user after registration
            if (err) {
                req.flash('error', 'Registration failed'); // Flash an error message if login fails
                return res.redirect('/signup'); // Redirect to the signup page if login fails
            }  
            req.flash('success', 'Welcome to Wanderlust!'); // Flash a success message on successful registration
            res.redirect('/listing'); // Redirect to the home page after successful registration
        });
    
    }
    catch (e) {
        console.log(e); // Log any errors that occur during registration
        req.flash('error', e.message); // Flash an error message if registration fails
        res.redirect('/signup'); // Redirect to the signup page if an error occurs
    }
    
});

router.get('/login', (req, res) => {
    res.render("./users/login.ejs"); // Render the login page
});

router.post('/login', passport.authenticate('local', { // Use passport's local strategy for authentication
    failureRedirect: '/login', // Redirect to login page on failure
    failureFlash: true, // Enable flash messages on failure
}), (req, res) => {
    req.flash('success', 'Welcome back! to wanderlust'); // Flash a success message on successful login
    res.redirect('/listing'); // Redirect to the home page after successful login
});

router.get('/logout', (req, res) => {
    req.logout((err) => { // Use passport's logout method to log the user out
        if (err) {
            return next(err); // Handle any errors during logout
        }
        req.flash('success', 'Goodbye!'); // Flash a success message on logout
        res.redirect('/listing'); // Redirect to the home page after logout
    });
});

module.exports= router; // Export the router to be used in app.js
    
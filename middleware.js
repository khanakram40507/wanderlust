module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) { // Check if the user is authenticated
        req.flash('error', 'You must be logged in to do that'); // Flash an error message if not authenticated
        return res.redirect('/signup'); // Redirect to login page
    }
    next(); // Proceed to the next middleware or route handler if authenticated
}
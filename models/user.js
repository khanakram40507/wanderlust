const mongoose = require('mongoose');
const Schema= mongoose.Schema;
const passportLocalMongoose = require('passport-local-mongoose'); // Import passport-local-mongoose for user authentication

const UserSchema = new Schema({ // Define the user schema
    email: {
        type: String,
        required: true,
    },
});

UserSchema.plugin(passportLocalMongoose); // Add passport-local-mongoose plugin to the schema for authentication methods

module.exports = mongoose.model('User', UserSchema); // Export the User model
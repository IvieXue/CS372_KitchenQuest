// create a new express routes
const express = require('express'),
    router = express.Router(),
    mainController = require('./controllers/main.controller');

// export reroutes
module.exports = router;

// define routes

// login routes
router.get(['/', '/login'], mainController.showLogIn);

// homepage routes
router.get('/homepage', mainController.showHome);

// calendar routes
router.get('/calendar', mainController.showCalendar);

// edit profile routes
router.get('/editProfile', mainController.showEditProfile);

// favorite routes
router.get('/favorites', mainController.showFavorites);

// finder routes
router.get('/finder', mainController.showFinder);

// add recipes routes
router.get('/add-recipes', mainController.showRecipes);

// sign up routes
router.get('/signUp', mainController.showSignUp);

//user profile routes
router.get('/user_profile', mainController.showUserProfile);


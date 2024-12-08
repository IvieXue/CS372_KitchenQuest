const { Calendar, Recipe } = require('../models/Database');

module.exports = {

    // show the home page
    showHome: (req, res) => {
        console.log("User is logged in:", req.user); // Check if the user object is available
        res.render('pages/homepage', { name: req.user.name, userProfileImage: req.user.userProfileImage, currentPath: req.path });
    },

    showLogIn: (req, res) => {
        res.render('pages/login', { layout: false });
    },

    showRecipes: (req, res) => {
        res.render('pages/add-recipes', { name: req.user.name, userProfileImage: req.user.userProfileImage,  userId: req.user._id, currentPath: req.path });
    },

    
    showCalendar: async (req, res) => {
        try {
            const userID = req.user._id;
    
            // Fetch calendar data where userId matches the logged-in user
            const calendarData = await Calendar.find({ userId: userID }).exec();
    
            // Log the fetched calendarData to check it
            console.log('Fetched Calendar Data:', calendarData);
    
            // Map the data into a format suitable for the front-end
            const placeholderMeals = calendarData.map(entry => {
                return {
                    date: entry.date, // The date string (e.g., '2024-12-05')
                    recipes: entry.recipe // Array of recipe IDs (e.g., ['6750a747ebb5369b403f1bc3'])
                };
            });
    
            // Log the placeholderMeals to check if the mapping is correct
            console.log('Placeholder Meals:', JSON.stringify(placeholderMeals));
    
            // Render the calendar page with the formatted meal dates
            res.render('pages/calendar', {
                name: req.user.name,
                userProfileImage: req.user.userProfileImage,
                userId: req.user._id,
                currentPath: req.path,
                mealDates: JSON.stringify(placeholderMeals), // Pass the formatted meal data
            });
        } catch (error) {
            console.error("Error fetching calendar data:", error);
            res.status(500).send("Error fetching calendar data.");
        }
    },
    
    showFavorites: (req, res) => {
        res.render('pages/favorites', { name: req.user.name, userProfileImage: req.user.userProfileImage, currentPath: req.path });
    },

    showFinder: (req, res) => {
        const searchQuery = req.query.search || ''; // Extract search query or use empty string
        res.render('pages/finder', { search: searchQuery, name: req.user.name, userProfileImage: req.user.userProfileImage, currentPath: req.path });
    },

    showSignUp: (req, res) => {
        res.render('pages/signUp', { layout: false })
    },

    showUserProfile: (req, res) => {
        console.log('User Profile route hit!');
        res.render('pages/user_profile', {
            name: req.user.name,
            email: req.user.email,
            userProfileImage: req.user.userProfileImage,
            userId: req.user._id, // Pass the user ID to the template
            currentPath: req.path
        });
    },

    showEditProfile: (req, res) => {
        console.log('Edit Profile route hit!');
        res.render('pages/editProfile', {
            name: req.user.name,
            email: req.user.email,
            userProfileImage: req.user.userProfileImage,
            userId: req.user._id, // Pass the user ID to the template
            currentPath: req.path
        });
    },
      
    showCooking101: (req, res) => {
        res.render('pages/cooking101', { name: req.user.name, userProfileImage: req.user.userProfileImage, currentPath: req.path });
    }
}

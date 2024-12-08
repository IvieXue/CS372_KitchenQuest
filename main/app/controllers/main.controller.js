const { Recipe } = require('../models/Database'); // Assuming User schema is defined in Database.js


module.exports = {

    // show the home page
    showHome: (req, res) => {
        console.log("User is logged in:", req.user); // Check if the user object is available
        res.render('pages/homepage', { name: req.user.name, userProfileImage: req.user.userProfileImage, currentPath: req.path });
    },

    showLogIn: (req, res) => {
        res.render('pages/login', { layout: false })
    },

    showRecipes: (req, res) => {
        res.render('pages/add-recipes', { name: req.user.name, userProfileImage: req.user.userProfileImage, currentPath: req.path });
    },

    showCalendar: (req, res) => {
        res.render('pages/calendar', { name: req.user.name, userProfileImage: req.user.userProfileImage, currentPath: req.path });
    },

    showFavorites: (req, res) => {
        res.render('pages/favorites', { name: req.user.name, userProfileImage: req.user.userProfileImage, currentPath: req.path });
    },

    showFinder: async (req, res) => {
        const searchQuery = req.query.search || '';  // Default to empty string if no search term
        const page = parseInt(req.query.page) || 1;  // Default to page 1 if not provided
        const limit = 25;  // Number of recipes per page
        const skip = (page - 1) * limit;
        
        console.log("showFinder is here");

      //  try {
            let query = {$text: { $search: "Ham" }};
    
            // // If search query is not empty, apply the text search
            // if (searchQuery) {
            //     query = { $text: { $search: searchQuery } };
            // }
            
            // console.log(query);
            // // Fetch recipes with pagination and search query if provided
            const recipes = await Recipe.find(query)  // Use query variable here
                 .skip(skip)
                 .limit(limit);
    
            // const totalRecipes = await Recipe.countDocuments(query);  // Count documents for pagination
            // const totalPages = Math.ceil(totalRecipes / limit);
    
            // console.log('Recipes being passed to the view:', recipes); // For debugging
    
            
            // Pass the data to the view
            // if (req.xhr || req.headers.accept.includes('application/json')) {
            //     // Respond with JSON if it's an AJAX request
            //     return res.json({
            //         recipes,
            //         totalPages,
            //         currentPage: page,
            //     });
            // } else {
                // Render the EJS page if it's a regular page request
                res.render('pages/finder', {
                    search: searchQuery,  // Include the search term (empty on initial load)
                    name: req.user.name,
                    userProfileImage: req.user.userProfileImage,
                    currentPath: req.path,
                    recipes // Pass all recipes (or filtered recipes if search term exists)
                    //totalPages,
                   // currentPage: page
                });
            // }
            console.log("finished rendering");
            // console.log('Sending Response:', { recipes, totalPages });  // Debugging line

        // } catch (error) {
        //     console.error('Error fetching recipes:', error);
        //     res.status(500).send('Error fetching recipes');
        // }
    },
    
    

    showSignUp: (req, res) => {
        res.render('pages/signUp', { layout: false })
    },

    showUserProfile: (req, res) => {
        console.log('User Profile route hit!');
        res.render('pages/user_profile', { name: req.user.name, userProfileImage: req.user.userProfileImage, currentPath: req.path });
    },

    showEditProfile: (req, res) => {
        res.render('pages/editProfile', { name: req.user.name, userProfileImage: req.user.userProfileImage, currentPath: req.path });
    },

    showCooking101: (req, res) => {
        res.render('pages/cooking101', { name: req.user.name, userProfileImage: req.user.userProfileImage, currentPath: req.path });
    }
}

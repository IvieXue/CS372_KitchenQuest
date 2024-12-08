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

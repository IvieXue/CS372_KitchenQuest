module.exports = {

    // show the home page
    showHome: (req, res) => {
        console.log("User is logged in:", req.user); // Check if the user object is available
        res.render('pages/homepage', { name: req.user.name, userProfileImage: req.user.userProfileImage });
    },

    showLogIn:(req,res) =>{
        res.render('pages/login', {layout: false})
    },

    showRecipes:(req,res) =>{
        res.render('pages/add-recipes', { name: req.user.name, userProfileImage: req.user.userProfileImage });
    },

    showCalendar:(req,res) =>{
        res.render('pages/calendar', { name: req.user.name, userProfileImage: req.user.userProfileImage });
    },

    showFavorites:(req,res) =>{
        res.render('pages/favorites', { name: req.user.name, userProfileImage: req.user.userProfileImage });
    },

    showFinder:(req,res) =>{
        res.render('pages/finder', { name: req.user.name, userProfileImage: req.user.userProfileImage });
    },

    showSignUp:(req,res) =>{
        res.render('pages/signUp', {layout: false})
    },

    showUserProfile:(req, res)=>{
        console.log('User Profile route hit!');
        res.render('pages/user_profile', { name: req.user.name, userProfileImage: req.user.userProfileImage });
    },

    showEditProfile:(req,res) =>{
        res.render('pages/editProfile', { name: req.user.name, userProfileImage: req.user.userProfileImage });
    }  
}
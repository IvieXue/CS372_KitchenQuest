module.exports = {

    // show the home page
    showHome: (req, res) => {
        res.render('pages/homepage')
    },

    showLogIn:(req,res) =>{
        res.render('pages/login', {layout: false})
    },

    showRecipes:(req,res) =>{
        res.render('pages/add-recipes')
    },

    showCalendar:(req,res) =>{
        res.render('pages/calendar')
    },

    showEditProfile:(req,res) =>{
        res.render('pages/editProfile')
    },

    showFavorites:(req,res) =>{
        res.render('pages/favorites')
    },

    showFinder:(req,res) =>{
        res.render('pages/finder')
    },

    showSignUp:(req,res) =>{
        res.render('pages/signUp', {layout: false})
    },

    showUserProfile:(req, res)=>{
        res.render('pages/user_profile')
    }
    
}
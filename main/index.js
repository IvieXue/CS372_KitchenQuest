const express = require('express'),
    app = express(),
    path = require('path'),
    session = require('express-session'),
    passport = require('passport'),
    LocalStrategy = require('passport-local').Strategy,
    expressLayouts = require('express-ejs-layouts'),
    mongoose = require('mongoose'),
    flash = require('connect-flash'),
    cookieParser = require('cookie-parser'),
    bodyParser = require('body-parser');

// configure application
require('dotenv').config();

const port = process.env.PORT || 8080;

app.use(cookieParser());
app.use(session({
    secret: process.env.SECRET,
    cookie: { maxAge: 60000 },
    resave: false,
    saveUninitialized: false,
}));
app.use(flash())

/*
    connect to mongoose db

    mongoose.connect(process.env.DB_URI)
    .then(() => console.log('DB connected!'))
    .catch(() => {
        console.log('Cannot connect to MongoDB!')
        process.exit(1)
    })
*/

// use body parser to grab info from a form
app.use(bodyParser.urlencoded({ extended: true }))

app.use(express.static(__dirname + '/public'))

app.set('views', 'views')
app.set('view engine', 'ejs');  // Use EJS for templating
app.use(expressLayouts);

app.use(require('./app/routes.js'));

app.listen(port, () => {
    console.log(`App listening on http://localhost: ${port}`);
})

/*

OLD CODE

//app.set('views', path.join(__dirname, 'views'));  // Set the views folder for EJS


//app.use(express.urlencoded({ extended: false }));

// Serve static files from the public directory
//app.use(express.static(path.join(__dirname, 'public')));


app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy((username, password, done) => {
    if (username !== "test@pfw.edu" || password !== "test") {
        return done(null, false);
    }
    return done(null, { id: 123, name: "Test User" });
}));
passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser((id, done) => done(null, { id, name: "Test User" }));

const checkAuthenticated = (req, res, next) => {
    if (req.isAuthenticated()) return next();
    res.redirect("/login");
};

// Routes
app.get("/", (req, res) => res.redirect("/login"));
app.get("/login", (req, res) => res.render("login"));
app.get("/signup", (req, res) => res.render("signUp"));  // Route for signup page

app.post("/login", passport.authenticate('local', {
    successRedirect: "/homepage",
    failureRedirect: "/login",
}));

// Authenticated routes for main pages
app.get("/homepage", checkAuthenticated, (req, res) => res.render("homepage", { name: req.user.name }));
app.get("/finder", checkAuthenticated, (req, res) => res.render("finder", { name: req.user.name }));
app.get("/favorites", checkAuthenticated, (req, res) => res.render("favorites", { name: req.user.name }));
app.get("/calendar", checkAuthenticated, (req, res) => res.render("calendar", { name: req.user.name }));
app.get("/add-recipes", checkAuthenticated, (req, res) => res.render("add-recipes", { name: req.user.name }));

// Logout route
app.get("/logout", (req, res) => {
    req.logout((err) => {
        if (err) return next(err);
        res.redirect("/login");
    });
});

// Start the server
app.listen(3001, () => console.log('Server started on http://localhost:3001'));

*/
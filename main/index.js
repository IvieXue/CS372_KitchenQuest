const express = require('express');
const app = express();
const path = require('path');
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;

app.set('views', path.join(__dirname, 'views'));  // Set the views folder for EJS
app.set('view engine', 'ejs');  // Use EJS for templating

app.use(express.urlencoded({ extended: false }));

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
    secret: "secret",
    resave: false,
    saveUninitialized: true,
}));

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

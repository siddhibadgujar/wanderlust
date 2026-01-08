const User = require("../models/user");


// SIGNUP FORM
const renderSignupForm = (req, res) => {
    res.locals.showSearch = false;
    res.render("users/signup.ejs",{currentPage : "signup" , currUser : req.user});
};

// SIGNUP LOGIC
const signup = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        const newUser = new User({ username, email });
        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {
            if (err) return next(err);
            req.flash("success", "Welcome to WanderLust!");
            res.redirect("/listings");
        });
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

// LOGIN FORM
const renderLoginForm = (req, res) => {
    res.locals.showSearch = false;
    res.render("users/login.ejs" ,{currentPage : "login" , currUser : req.user});
};

// LOGIN LOGIC
const login = (req, res) => {
    req.flash("success", "Welcome back!");
    const redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

// LOGOUT
const logout = (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        req.flash("success", "Logged out successfully!");
        res.redirect("/listings");
    });
};

module.exports = {
    renderSignupForm,
    signup,
    renderLoginForm,
    login,
    logout,
};

// ### Load Passport, both provider strategies, and the user model.
let passport = require('passport');
let GoogleStrategy = require('passport-google-oauth20').Strategy;
let GitHubStrategy = require('passport-github2').Strategy;
let User = require('../models/user');

// ### Find an existing provider account or create its first user record.
async function findOrCreateUser(provider, profile, done) {
  try {
    let user = await User.findOne({
      provider: provider,
      providerId: profile.id
    });

    if (!user) {
      user = new User({
        provider: provider,
        providerId: profile.id,
        displayName: profile.displayName || profile.username || profile.id
      });

      await user.save();
    }

    return done(null, user);
  } catch (error) {
    return done(error);
  }
}

// ### Configure Google login using credentials from the environment.
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_CALLBACK_URL,
  state: true
}, function(accessToken, refreshToken, profile, done) {
  findOrCreateUser('google', profile, done);
}));

// ### Configure GitHub login using credentials from the environment.
passport.use(new GitHubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  callbackURL: process.env.GITHUB_CALLBACK_URL,
  state: true
}, function(accessToken, refreshToken, profile, done) {
  findOrCreateUser('github', profile, done);
}));

// ### Store only the user's MongoDB ID in the login session.
passport.serializeUser(function(user, done) {
  done(null, user.id);
});

// ### Restore the user record when a signed-in visitor makes a request.
passport.deserializeUser(async function(id, done) {
  try {
    let user = await User.findById(id);
    done(null, user || false);
  } catch (error) {
    done(error);
  }
});

// ### Export the configured Passport instance.
module.exports = passport;